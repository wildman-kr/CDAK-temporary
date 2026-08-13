document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#login-form');
  const message = document.querySelector('#login-message');
  const submitButton = form.querySelector('button[type="submit"]');
  const logoutButton = document.querySelector('#logout-button');

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function isEmailNotConfirmed(error) {
    return error.code === 'email_not_confirmed'
      || /email not confirmed/i.test(error.message);
  }

  function getSafeReturnUrl() {
    const returnTo = new URLSearchParams(window.location.search).get('returnTo');
    if (!returnTo) {
      return 'member-dashboard.html';
    }

    try {
      const target = new URL(returnTo, window.location.href);
      const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(target.hostname);
      const isHttp = target.protocol === 'http:' || target.protocol === 'https:';
      return isLocalHost && isHttp && target.origin === window.location.origin
        ? target.href
        : 'member-dashboard.html';
    } catch (error) {
      return 'member-dashboard.html';
    }
  }

  function updateLogoutButton(session) {
    logoutButton.classList.toggle('hidden', !session);
  }

  window.supabaseClient.auth.getSession().then(function({ data }) {
    updateLogoutButton(data.session);
    if (data.session) {
      window.location.href = 'member-dashboard.html';
    }
  });

  window.supabaseClient.auth.onAuthStateChange(function(event, session) {
    updateLogoutButton(session);
  });

  logoutButton.addEventListener('click', async function() {
    logoutButton.disabled = true;

    const { error } = await window.supabaseClient.auth.signOut();
    if (error) {
      showError('로그아웃 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
      logoutButton.disabled = false;
      return;
    }

    window.location.href = 'index.html';
  });

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const email = formData.get('email').trim();
    const password = formData.get('password');

    submitButton.disabled = true;
    submitButton.textContent = '로그인 중...';

    try {
      const { error } = await window.supabaseClient.auth.signInWithPassword({
        email,
        password
      });

      if (error) {
        if (isEmailNotConfirmed(error)) {
          showError('이메일 인증이 필요합니다. 가입 시 입력한 이메일에서 인증 링크를 확인해 주세요.');
          return;
        }

        showError('이메일 또는 비밀번호가 올바르지 않습니다. 입력 내용을 확인해 주세요.');
        return;
      }

      const { error: claimError } = await window.supabaseClient.rpc('claim_existing_profile');
      if (claimError) {
        console.error('claim_existing_profile RPC 실패:', {
          message: claimError.message,
          code: claimError.code,
          details: claimError.details
        });
        showError('회원정보 연결 중 오류가 발생했습니다. 다시 로그인해 주세요.');
        return;
      }

      window.location.href = getSafeReturnUrl();
    } catch (error) {
      showError('로그인 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '로그인';
    }
  });
});
