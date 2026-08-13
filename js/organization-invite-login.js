document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#invite-login-loading');
  const contentView = document.querySelector('#invite-login-content');
  const unavailableView = document.querySelector('#invite-login-unavailable');
  const completeView = document.querySelector('#invite-login-complete');
  const organizationName = document.querySelector('#invite-organization-name');
  const emailField = document.querySelector('#invite-email-field');
  const emailInput = document.querySelector('#invite-email');
  const passwordInput = document.querySelector('#invite-password');
  const form = document.querySelector('#organization-invite-login-form');
  const submitButton = document.querySelector('#invite-login-submit');
  const message = document.querySelector('#invite-login-message');
  const token = new URLSearchParams(window.location.search).get('token');
  let invitedEmail = '';

  function showUnavailable(text) {
    loadingView.classList.add('hidden');
    contentView.classList.add('hidden');
    completeView.classList.add('hidden');
    if (text) {
      unavailableView.querySelector('p').textContent = text;
    }
    unavailableView.classList.remove('hidden');
  }

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'error'
      ? 'rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
  }

  function logSupabaseError(source, error) {
    console.error(`${source} 실패:`, {
      message: error.message,
      code: error.code,
      details: error.details
    });
  }

  function getInviteRecord(data) {
    if (Array.isArray(data)) return data[0] || null;
    return data && typeof data === 'object' ? data : null;
  }

  function getLoginEmail(data) {
    if (typeof data === 'string') return data;
    const result = Array.isArray(data) ? data[0] : data;
    if (typeof result === 'string') return result;
    if (!result || typeof result !== 'object') return '';
    return result.invited_email || result.email || '';
  }

  function isInviteAvailable(invite) {
    const status = String(invite.status || '').toLowerCase();
    const unavailableStatuses = [
      'expired', 'cancelled', 'canceled', 'accepted',
      'completed', 'used', 'revoked'
    ];
    const expiresAt = invite.expires_at || invite.expired_at || invite.expiration_date;
    return !unavailableStatuses.includes(status)
      && !(expiresAt && new Date(expiresAt).getTime() <= Date.now());
  }

  function getLoginErrorMessage(error) {
    const text = String(error.message || '').toLowerCase();
    if (/email.*confirm|confirm.*email/.test(text)) {
      return '이메일 인증이 필요합니다. 인증을 완료한 후 다시 로그인해 주세요.';
    }
    if (/invalid login credentials|invalid.*credential/.test(text)) {
      return '비밀번호가 올바르지 않습니다.';
    }
    return '로그인에 실패했습니다. 비밀번호를 확인해 주세요.';
  }

  if (!token) {
    showUnavailable();
    return;
  }

  const { data: inviteData, error: inviteError } = await window.supabaseClient.rpc(
    'get_organization_invite',
    { p_token: token }
  );

  if (inviteError) {
    logSupabaseError('get_organization_invite RPC', inviteError);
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
    || '초대 기관';
  const { data: emailData, error: emailError } = await window.supabaseClient.rpc(
    'get_organization_invite_login_email',
    { p_token: token }
  );

  if (emailError) {
    logSupabaseError('get_organization_invite_login_email RPC', emailError);
    showUnavailable('유효하지 않거나 만료된 초대입니다.');
    return;
  }

  invitedEmail = String(getLoginEmail(emailData)).trim().toLowerCase();
  if (!invitedEmail) {
    console.error('get_organization_invite_login_email RPC 반환값에 이메일이 없습니다.');
    showUnavailable('유효하지 않거나 만료된 초대입니다.');
    return;
  }

  emailInput.value = invitedEmail;
  emailInput.readOnly = true;
  emailField.classList.remove('hidden');

  loadingView.classList.add('hidden');
  contentView.classList.remove('hidden');

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    if (!invitedEmail || !form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '로그인 중...';
    message.classList.add('hidden');

    const { error: loginError } = await window.supabaseClient.auth.signInWithPassword({
      email: invitedEmail,
      password: passwordInput.value
    });

    if (loginError) {
      logSupabaseError('signInWithPassword', loginError);
      showMessage(getLoginErrorMessage(loginError), 'error');
      submitButton.disabled = false;
      submitButton.textContent = '로그인하고 초대 수락';
      return;
    }

    submitButton.textContent = '초대 수락 중...';
    const { error: acceptError } = await window.supabaseClient.rpc(
      'accept_existing_organization_invite',
      { p_token: token }
    );

    if (acceptError) {
      logSupabaseError('accept_existing_organization_invite RPC', acceptError);
      showMessage(`로그인은 완료되었지만 초대 수락에 실패했습니다: ${acceptError.message}`, 'error');
      submitButton.disabled = false;
      submitButton.textContent = '로그인하고 초대 수락';
      return;
    }

    contentView.classList.add('hidden');
    unavailableView.classList.add('hidden');
    completeView.classList.remove('hidden');
  });
});
