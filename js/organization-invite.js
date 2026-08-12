document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#invite-loading');
  const validView = document.querySelector('#invite-valid');
  const acceptedView = document.querySelector('#invite-accepted');
  const unavailableView = document.querySelector('#invite-unavailable');
  const organizationName = document.querySelector('#organization-name');
  const inviteExpiresAt = document.querySelector('#invite-expires-at');
  const actionMessage = document.querySelector('#invite-action-message');
  const acceptButton = document.querySelector('#accept-invite-button');
  const signupLink = document.querySelector('#organization-invite-signup-link');
  const token = new URLSearchParams(window.location.search).get('token');

  function showUnavailable() {
    loadingView.classList.add('hidden');
    validView.classList.add('hidden');
    acceptedView.classList.add('hidden');
    unavailableView.classList.remove('hidden');
  }

  function showAccepted() {
    loadingView.classList.add('hidden');
    validView.classList.add('hidden');
    unavailableView.classList.add('hidden');
    acceptedView.classList.remove('hidden');
  }

  function showActionError(text) {
    actionMessage.textContent = text;
    actionMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function getAcceptErrorMessage(error) {
    const errorText = `${error.code || ''} ${error.message || ''} ${error.details || ''}`.toLowerCase();

    if (/different organization|another organization|other organization|다른.*기관/.test(errorText)) {
      return '이미 다른 기관에 소속되어 있어 초대를 수락할 수 없습니다.';
    }

    if (/capacity|quota|full|limit|정원|인원.*초과/.test(errorText)) {
      return '기관의 등록 가능 정원이 초과되어 초대를 수락할 수 없습니다.';
    }

    if (/(email|name|phone).*(mismatch|not match|different)|(mismatch|not match).*(email|name|phone)|이메일.*불일치|이름.*불일치|휴대폰.*불일치/.test(errorText)) {
      return '초대 정보와 회원의 이메일, 이름 또는 휴대폰번호가 일치하지 않습니다.';
    }

    if (/different.*(user|person)|not.*invitee|recipient|다른.*사람|초대.*대상/.test(errorText)) {
      return '현재 로그인한 계정의 초대가 아닙니다. 초대를 받은 계정으로 로그인해 주세요.';
    }

    if (/expired|cancelled|canceled|accepted|completed|used|revoked|만료|취소|처리/.test(errorText)) {
      return '만료 또는 취소되었거나 이미 처리된 초대입니다.';
    }

    return '초대 수락 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
  }

  function getErrorText(error) {
    return `${error.code || ''} ${error.message || ''} ${error.details || ''}`.toLowerCase();
  }

  function isAlreadyAcceptedError(error) {
    const errorText = getErrorText(error);
    if (/different organization|another organization|other organization|다른.*기관/.test(errorText)) {
      return false;
    }

    return /already.*(accepted|processed|used|registered|member)|duplicate key|이미.*(수락|처리|등록)|기등록/.test(errorText);
  }

  function isExistingInviteError(error) {
    return /existing[_ -]?(member|user).*invite|invite.*existing[_ -]?(member|user)|not.*new[_ -]?member|기존.*회원.*초대|신규회원.*초대.*아님/.test(getErrorText(error));
  }

  function isUnavailableInviteError(error) {
    return /expired|cancelled|canceled|revoked|만료|취소/.test(getErrorText(error));
  }

  async function acceptNewOrganizationInvite() {
    acceptButton.disabled = true;
    acceptButton.textContent = '가입 완료 처리 중...';

    const { error } = await window.supabaseClient.rpc('accept_new_organization_invite', {
      p_token: token
    });

    if (!error || isAlreadyAcceptedError(error)) {
      showAccepted();
      return;
    }

    if (isExistingInviteError(error)) {
      acceptButton.disabled = false;
      acceptButton.textContent = '초대 수락';
      return;
    }

    if (isUnavailableInviteError(error)) {
      showUnavailable();
      return;
    }

    showActionError(getAcceptErrorMessage(error));
    acceptButton.disabled = false;
    acceptButton.textContent = '초대 수락';
  }

  function getInviteRecord(data) {
    if (Array.isArray(data)) {
      return data[0] || null;
    }

    return data && typeof data === 'object' ? data : null;
  }

  function isInviteAvailable(invite) {
    const status = String(invite.status || '').toLowerCase();
    const unavailableStatuses = ['expired', 'cancelled', 'canceled', 'accepted', 'completed', 'used', 'revoked'];
    const expiresAt = invite.expires_at || invite.expired_at || invite.expiration_date;
    const isExpired = expiresAt && new Date(expiresAt).getTime() <= Date.now();

    return !unavailableStatuses.includes(status) && !isExpired;
  }

  function formatExpiration(value) {
    if (!value) {
      return '초대 정보에서 확인해 주세요.';
    }

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return String(value);
    }

    return new Intl.DateTimeFormat('ko-KR', {
      dateStyle: 'long',
      timeStyle: 'short'
    }).format(date);
  }

  if (!token) {
    showUnavailable();
    return;
  }

  try {
    const { data, error } = await window.supabaseClient.rpc('get_organization_invite', {
      p_token: token
    });

    if (error) {
      throw error;
    }

    const invite = getInviteRecord(data);
    if (!invite) {
      showUnavailable();
      return;
    }

    const inviteStatus = String(invite.status || '').toLowerCase();
    if (['accepted', 'completed', 'used'].includes(inviteStatus)) {
      showAccepted();
      return;
    }

    if (!isInviteAvailable(invite)) {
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

    const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
    if (!sessionError && sessionData.session) {
      await acceptNewOrganizationInvite();
    } else if (!sessionError) {
      signupLink.href = `organization-invite-signup.html?token=${encodeURIComponent(token)}`;
      signupLink.classList.remove('hidden');
      signupLink.classList.add('inline-flex');
    }
  } catch (error) {
    showUnavailable();
  }

  acceptButton.addEventListener('click', async function() {
    actionMessage.classList.add('hidden');

    const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
    if (sessionError || !sessionData.session) {
      const returnTo = encodeURIComponent(window.location.href);
      window.location.href = `login.html?returnTo=${returnTo}`;
      return;
    }

    acceptButton.disabled = true;
    acceptButton.textContent = '수락 처리 중...';

    try {
      const { error } = await window.supabaseClient.rpc('accept_existing_organization_invite', {
        p_token: token
      });

      if (error) {
        throw error;
      }

      validView.classList.add('hidden');
      acceptedView.classList.remove('hidden');
    } catch (error) {
      showActionError(getAcceptErrorMessage(error));
      acceptButton.disabled = false;
      acceptButton.textContent = '초대 수락';
    }
  });
});
