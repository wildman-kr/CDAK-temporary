document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#invite-loading');
  const validView = document.querySelector('#invite-valid');
  const unavailableView = document.querySelector('#invite-unavailable');
  const organizationName = document.querySelector('#organization-name');
  const inviteExpiresAt = document.querySelector('#invite-expires-at');
  const token = new URLSearchParams(window.location.search).get('token');

  function showUnavailable() {
    loadingView.classList.add('hidden');
    validView.classList.add('hidden');
    unavailableView.classList.remove('hidden');
  }

  function logRpcError(functionName, error) {
    console.error(`${functionName} RPC 실패:`, {
      functionName,
      message: error.message,
      code: error.code,
      details: error.details
    });
  }

  function getInviteRecord(data) {
    if (Array.isArray(data)) return data[0] || null;
    return data && typeof data === 'object' ? data : null;
  }

  function isInviteAvailable(invite) {
    const status = String(invite.status || '').toLowerCase();
    const unavailableStatuses = [
      'expired', 'cancelled', 'canceled', 'accepted',
      'completed', 'used', 'revoked'
    ];
    const expiresAt = invite.expires_at || invite.expired_at || invite.expiration_date;
    const isExpired = expiresAt && new Date(expiresAt).getTime() <= Date.now();
    return !unavailableStatuses.includes(status) && !isExpired;
  }

  function formatExpiration(value) {
    if (!value) return '초대 정보에서 확인해 주세요.';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat('ko-KR', {
      dateStyle: 'long',
      timeStyle: 'short'
    }).format(date);
  }

  function getResolution(data) {
    if (typeof data === 'string') return data.toLowerCase();
    const result = Array.isArray(data) ? data[0] : data;
    if (typeof result === 'string') return result.toLowerCase();
    if (!result || typeof result !== 'object') return '';
    return String(
      result.account_type || result.resolution || result.result || result.status || ''
    ).toLowerCase();
  }

  if (!token) {
    showUnavailable();
    return;
  }

  try {
    const { data: inviteData, error: inviteError } = await window.supabaseClient.rpc(
      'get_organization_invite',
      { p_token: token }
    );

    if (inviteError) {
      logRpcError('get_organization_invite', inviteError);
      showUnavailable();
      return;
    }

    const invite = getInviteRecord(inviteData);
    if (!invite || !isInviteAvailable(invite)) {
      showUnavailable();
      return;
    }

    organizationName.textContent = invite.organization_name
      || invite.org_name
      || invite.name
      || '기관명 확인 필요';
    inviteExpiresAt.textContent = formatExpiration(
      invite.expires_at || invite.expired_at || invite.expiration_date
    );
    loadingView.classList.add('hidden');
    validView.classList.remove('hidden');

    const { data: resolutionData, error: resolutionError } = await window.supabaseClient.rpc(
      'resolve_organization_invite_account',
      { p_token: token }
    );

    if (resolutionError) {
      logRpcError('resolve_organization_invite_account', resolutionError);
      showUnavailable();
      return;
    }

    const resolution = getResolution(resolutionData);
    if (resolution === 'existing') {
      window.location.replace(
        `organization-invite-login.html?token=${encodeURIComponent(token)}`
      );
      return;
    }

    if (resolution === 'new') {
      window.location.replace(
        `organization-invite-signup.html?token=${encodeURIComponent(token)}`
      );
      return;
    }

    console.error('resolve_organization_invite_account RPC 반환값 오류:', resolutionData);
    showUnavailable();
  } catch (error) {
    console.error('기관 초대 자동 분기 실패:', error);
    showUnavailable();
  }
});
