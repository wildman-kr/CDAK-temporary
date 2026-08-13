document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#console-login-loading');
  const form = document.querySelector('#console-login-form');
  const emailInput = document.querySelector('#console-email');
  const passwordInput = document.querySelector('#console-password');
  const submitButton = document.querySelector('#console-login-submit');
  const message = document.querySelector('#console-login-message');

  function showMessage(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function showLoginForm() {
    loadingView.classList.add('hidden');
    form.classList.remove('hidden');
  }

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  async function checkAdminPermission() {
    const { data, error } = await window.supabaseClient.rpc('is_admin_user');
    if (error) {
      logError('is_admin_user RPC', error);
      throw error;
    }
    return data === true;
  }

  try {
    const { data, error } = await window.supabaseClient.auth.getSession();
    if (error) throw error;

    if (data.session) {
      if (await checkAdminPermission()) {
        window.location.replace('cdak-console-home.html');
        return;
      }
      showLoginForm();
      showMessage('관리자 권한이 없습니다.');
      return;
    }
  } catch (error) {
    logError('관리자 세션 확인', error);
    showLoginForm();
    showMessage('관리자 권한을 확인하지 못했습니다. 다시 시도해 주세요.');
    return;
  }

  showLoginForm();

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '권한 확인 중...';

    try {
      const { error: loginError } = await window.supabaseClient.auth.signInWithPassword({
        email: emailInput.value.trim(),
        password: passwordInput.value
      });

      if (loginError) {
        logError('관리자 로그인', loginError);
        showMessage('이메일 또는 비밀번호를 확인해 주세요.');
        return;
      }

      if (!(await checkAdminPermission())) {
        showMessage('관리자 권한이 없습니다.');
        return;
      }

      window.location.replace('cdak-console-home.html');
    } catch (error) {
      logError('관리자 로그인 처리', error);
      showMessage('관리자 로그인 처리 중 문제가 발생했습니다.');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '관리자 로그인';
    }
  });
});
