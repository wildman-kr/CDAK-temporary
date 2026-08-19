import { createClient } from "npm:@supabase/supabase-js@2";

const MINIMUM_PASSWORD_LENGTH = 8;
const ALLOWED_HEADERS = "authorization, x-client-info, apikey, content-type";
const INVALID_LINK_MESSAGE = "유효하지 않거나 만료된 활성화 링크입니다.";

function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return true;
  return origin === "https://cdak.kr"
    || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

function getCorsHeaders(origin: string | null): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin && isAllowedOrigin(origin) ? origin : "https://cdak.kr",
    "Access-Control-Allow-Headers": ALLOWED_HEADERS,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

function jsonResponse(
  origin: string | null,
  status: number,
  body: Record<string, unknown>,
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      ...getCorsHeaders(origin),
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}

function getDefaultSecretKey(): string | null {
  const value = Deno.env.get("SUPABASE_SECRET_KEYS");
  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as Record<string, string>;
    return parsed.default || null;
  } catch {
    return null;
  }
}

function getSecretKey(): string | null {
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") || getDefaultSecretKey();
}

function isValidToken(value: unknown): value is string {
  return typeof value === "string"
    && value.length >= 32
    && value.length <= 256
    && /^[A-Za-z0-9_-]+$/.test(value);
}

function isValidPassword(value: unknown): value is string {
  return typeof value === "string" && value.length >= MINIMUM_PASSWORD_LENGTH;
}

async function sha256Hex(value: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

Deno.serve(async (request: Request) => {
  const origin = request.headers.get("Origin");

  if (!isAllowedOrigin(origin)) {
    return jsonResponse(null, 403, { message: "허용되지 않은 요청 출처입니다." });
  }

  if (request.method === "OPTIONS") {
    return new Response("ok", { headers: getCorsHeaders(origin) });
  }

  if (request.method !== "POST") {
    return jsonResponse(origin, 405, { message: "허용되지 않은 요청 방식입니다." });
  }

  let body: { token?: unknown; password?: unknown };
  try {
    body = await request.json();
  } catch {
    return jsonResponse(origin, 400, { message: "요청 정보를 확인해 주세요." });
  }

  if (!isValidToken(body.token)) {
    return jsonResponse(origin, 400, { message: INVALID_LINK_MESSAGE });
  }
  if (!isValidPassword(body.password)) {
    return jsonResponse(origin, 400, { message: "비밀번호는 8자 이상 입력해 주세요." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const secretKey = getSecretKey();
  if (!supabaseUrl || !secretKey) {
    return jsonResponse(origin, 500, { message: "서버 인증 설정을 확인할 수 없습니다." });
  }

  const serverClient = createClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const tokenHash = await sha256Hex(body.token);
  const now = new Date().toISOString();

  const { data: activationToken, error: tokenLookupError } = await serverClient
    .from("existing_member_activation_tokens")
    .select("id, profile_id, used_at, expires_at")
    .eq("token_hash", tokenHash)
    .is("used_at", null)
    .gt("expires_at", now)
    .maybeSingle();

  if (tokenLookupError) {
    console.error("existing-member-activation: token lookup failed", {
      code: tokenLookupError.code,
      message: tokenLookupError.message,
      details: tokenLookupError.details,
      hint: tokenLookupError.hint,
    });
    return jsonResponse(origin, 500, { message: "계정 활성화 처리 중 오류가 발생했습니다." });
  }
  if (!activationToken) {
    return jsonResponse(origin, 400, { message: INVALID_LINK_MESSAGE });
  }

  const { data: profile, error: profileError } = await serverClient
    .from("profiles")
    .select("id, name, email, legacy_imported, auth_user_id, activated_at, activation_completed_at, updated_at")
    .eq("id", activationToken.profile_id)
    .single();

  const profileIsEligible = !profileError
    && profile
    && profile.legacy_imported === true
    && profile.auth_user_id == null
    && typeof profile.email === "string"
    && profile.email.trim().length > 0;

  if (!profileIsEligible) {
    return jsonResponse(origin, 400, { message: INVALID_LINK_MESSAGE });
  }

  const { data: authData, error: authError } = await serverClient.auth.admin.createUser({
    email: profile.email.trim(),
    password: body.password,
    email_confirm: true,
    user_metadata: {
      name: typeof profile.name === "string" ? profile.name : "",
    },
  });

  if (authError || !authData.user) {
    console.error("existing-member-activation: auth create failed", {
      status: authError?.status,
      code: authError?.code,
      message: authError?.message,
    });
    return jsonResponse(origin, 409, {
      message: "계정 활성화를 완료할 수 없습니다. 협회에 문의해 주세요.",
    });
  }

  const createdAuthUserId = authData.user.id;

  const rollbackAuthUser = async (): Promise<void> => {
    await serverClient.auth.admin.deleteUser(createdAuthUserId);
  };

  const { data: updatedProfile, error: profileUpdateError } = await serverClient
    .from("profiles")
    .update({
      auth_user_id: createdAuthUserId,
      activated_at: now,
      activation_completed_at: now,
      updated_at: now,
    })
    .eq("id", profile.id)
    .eq("legacy_imported", true)
    .is("auth_user_id", null)
    .select("id")
    .maybeSingle();

  if (profileUpdateError || !updatedProfile) {
    console.error("existing-member-activation: profile update failed", {
      code: profileUpdateError?.code,
      message: profileUpdateError?.message,
      details: profileUpdateError?.details,
      hint: profileUpdateError?.hint,
      updatedProfileFound: Boolean(updatedProfile),
    });
    await rollbackAuthUser();
    return jsonResponse(origin, 500, { message: "계정 활성화 처리 중 오류가 발생했습니다." });
  }

  const { data: usedToken, error: tokenUpdateError } = await serverClient
    .from("existing_member_activation_tokens")
    .update({ used_at: now })
    .eq("id", activationToken.id)
    .is("used_at", null)
    .gt("expires_at", now)
    .select("id")
    .maybeSingle();

  if (tokenUpdateError || !usedToken) {
    console.error("existing-member-activation: token update failed", {
      code: tokenUpdateError?.code,
      message: tokenUpdateError?.message,
      details: tokenUpdateError?.details,
      hint: tokenUpdateError?.hint,
      usedTokenFound: Boolean(usedToken),
    });
    await serverClient
      .from("profiles")
      .update({
        auth_user_id: null,
        activated_at: profile.activated_at,
        activation_completed_at: profile.activation_completed_at,
        updated_at: profile.updated_at,
      })
      .eq("id", profile.id)
      .eq("auth_user_id", createdAuthUserId);
    await rollbackAuthUser();
    return jsonResponse(origin, 500, { message: "계정 활성화 처리 중 오류가 발생했습니다." });
  }

  return jsonResponse(origin, 200, {
    success: true,
    message: "계정 활성화가 완료되었습니다.",
    email: profile.email,
  });
});
