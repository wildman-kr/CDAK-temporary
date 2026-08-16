import nodemailer from "npm:nodemailer@9.0.3";
import { createClient } from "npm:@supabase/supabase-js@2";

const ACTIVATION_EXPIRES_IN_HOURS = 72;
const ACTIVATION_BASE_URL = "https://cdak.kr/activate-existing.html";
const ALLOWED_HEADERS = "authorization, x-client-info, apikey, content-type";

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

function getDefaultKey(jsonEnvironmentName: string): string | null {
  const value = Deno.env.get(jsonEnvironmentName);
  if (!value) return null;

  try {
    const parsed = JSON.parse(value) as Record<string, string>;
    return parsed.default || null;
  } catch {
    return null;
  }
}

function getPublishableKey(): string | null {
  return Deno.env.get("SUPABASE_ANON_KEY")
    || getDefaultKey("SUPABASE_PUBLISHABLE_KEYS");
}

function getSecretKey(): string | null {
  return Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")
    || getDefaultKey("SUPABASE_SECRET_KEYS");
}

function generateActivationToken(): string {
  const bytes = new Uint8Array(32);
  crypto.getRandomValues(bytes);
  const binary = Array.from(bytes, (byte) => String.fromCharCode(byte)).join("");
  return btoa(binary)
    .replaceAll("+", "-")
    .replaceAll("/", "_")
    .replaceAll("=", "");
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function extractExpiresAt(data: unknown): string {
  const result = Array.isArray(data) ? data[0] : data;
  if (typeof result === "string" && !Number.isNaN(Date.parse(result))) {
    return result;
  }
  if (result && typeof result === "object" && "expires_at" in result) {
    const expiresAt = (result as { expires_at?: unknown }).expires_at;
    if (typeof expiresAt === "string" && !Number.isNaN(Date.parse(expiresAt))) {
      return expiresAt;
    }
  }
  return new Date(Date.now() + ACTIVATION_EXPIRES_IN_HOURS * 60 * 60 * 1000).toISOString();
}

function isValidProfileId(value: unknown): value is number | string {
  if (typeof value === "number") return Number.isSafeInteger(value) && value > 0;
  return typeof value === "string" && /^[1-9]\d*$/.test(value);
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

  const authorization = request.headers.get("Authorization");
  if (!authorization?.startsWith("Bearer ")) {
    return jsonResponse(origin, 401, { message: "관리자 로그인이 필요합니다." });
  }

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const publishableKey = getPublishableKey();
  const secretKey = getSecretKey();
  if (!supabaseUrl || !publishableKey || !secretKey) {
    return jsonResponse(origin, 500, { message: "서버 인증 설정을 확인할 수 없습니다." });
  }

  let requestBody: { profile_id?: unknown };
  try {
    requestBody = await request.json();
  } catch {
    return jsonResponse(origin, 400, { message: "요청 정보를 확인해 주세요." });
  }

  if (!isValidProfileId(requestBody.profile_id)) {
    return jsonResponse(origin, 400, { message: "활성화할 회원정보를 확인해 주세요." });
  }

  const jwt = authorization.slice("Bearer ".length).trim();
  const callerClient = createClient(supabaseUrl, publishableKey, {
    global: { headers: { Authorization: `Bearer ${jwt}` } },
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const serverClient = createClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

  const { data: userData, error: userError } = await callerClient.auth.getUser(jwt);
  if (userError || !userData.user) {
    return jsonResponse(origin, 401, { message: "관리자 로그인 정보를 확인할 수 없습니다." });
  }

  const { data: isAdmin, error: adminError } = await callerClient.rpc("is_admin_user");
  if (adminError) {
    return jsonResponse(origin, 500, { message: "관리자 권한 확인 중 오류가 발생했습니다." });
  }
  if (isAdmin !== true) {
    return jsonResponse(origin, 403, { message: "관리자 권한이 없습니다." });
  }

  const { data: profile, error: profileError } = await serverClient
    .from("profiles")
    .select("id, name, email, legacy_imported, auth_user_id")
    .eq("id", requestBody.profile_id)
    .single();

  if (profileError || !profile) {
    return jsonResponse(origin, 404, { message: "대상 회원정보를 찾을 수 없습니다." });
  }
  if (profile.legacy_imported !== true) {
    return jsonResponse(origin, 400, { message: "기존회원 활성화 대상이 아닙니다." });
  }
  if (profile.auth_user_id != null) {
    return jsonResponse(origin, 409, { message: "이미 활성화된 회원입니다." });
  }

  const email = typeof profile.email === "string" ? profile.email.trim() : "";
  if (!email) {
    return jsonResponse(origin, 400, { message: "등록된 이메일이 없는 회원입니다." });
  }

  const smtpHost = Deno.env.get("SMTP_HOST");
  const smtpPort = Number(Deno.env.get("SMTP_PORT"));
  const smtpUser = Deno.env.get("SMTP_USER");
  const smtpPass = Deno.env.get("SMTP_PASS");
  const smtpFrom = Deno.env.get("SMTP_FROM");
  if (!smtpHost || !Number.isInteger(smtpPort) || smtpPort <= 0 || !smtpUser || !smtpPass || !smtpFrom) {
    return jsonResponse(origin, 500, { message: "메일 발송 설정을 확인할 수 없습니다." });
  }

  const rawToken = generateActivationToken();
  const { data: tokenData, error: tokenError } = await callerClient.rpc(
    "create_existing_member_activation_token",
    {
      p_profile_id: profile.id,
      p_token: rawToken,
      p_expires_in_hours: ACTIVATION_EXPIRES_IN_HOURS,
    },
  );

  if (tokenError) {
    return jsonResponse(origin, 500, { message: "활성화 링크 생성 중 오류가 발생했습니다." });
  }

  const activationUrl = `${ACTIVATION_BASE_URL}?token=${encodeURIComponent(rawToken)}`;
  const memberName = typeof profile.name === "string" && profile.name.trim()
    ? profile.name.trim()
    : "회원";
  const safeMemberName = escapeHtml(memberName);
  const safeActivationUrl = escapeHtml(activationUrl);

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: { user: smtpUser, pass: smtpPass },
    });

    await transporter.sendMail({
      from: smtpFrom,
      to: email,
      subject: "[CDAK] 기존회원 계정 활성화 안내",
      text: `${memberName} 회원님,\n\n한국커리어개발협회 기존회원 계정 활성화 안내입니다.\n아래 링크에서 계정을 활성화해 주세요.\n\n${activationUrl}\n\n이 링크는 72시간 동안 유효합니다.\n본인이 요청하지 않은 경우 한국커리어개발협회로 문의해 주세요.`,
      html: `
        <div style="margin:0 auto;max-width:600px;padding:32px;font-family:Arial,'Noto Sans KR',sans-serif;color:#1f2937;line-height:1.7">
          <h1 style="margin:0 0 24px;font-size:22px;color:#0066cc">CDAK 기존회원 계정 활성화</h1>
          <p>${safeMemberName} 회원님,</p>
          <p>한국커리어개발협회 기존회원 계정 활성화 안내입니다.</p>
          <p style="margin:28px 0">
            <a href="${safeActivationUrl}" style="display:inline-block;border-radius:8px;background:#0066cc;padding:13px 24px;color:#ffffff;text-decoration:none;font-weight:700">계정 활성화</a>
          </p>
          <p>활성화 링크는 72시간 동안 유효합니다.</p>
          <p style="margin-top:24px;color:#6b7280;font-size:14px">본인이 요청하지 않은 경우 한국커리어개발협회로 문의해 주세요.</p>
        </div>
      `,
    });
  } catch {
    return jsonResponse(origin, 502, { message: "활성화 메일 발송에 실패했습니다." });
  }

  return jsonResponse(origin, 200, {
    success: true,
    profile_id: profile.id,
    expires_at: extractExpiresAt(tokenData),
  });
});
