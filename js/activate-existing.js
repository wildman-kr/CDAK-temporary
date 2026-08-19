document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#activate-existing-form');
  const message = document.querySelector('#activate-existing-message');
  const unavailable = document.querySelector('#activate-existing-unavailable');
  const complete = document.querySelector('#activate-existing-complete');
  const completeTitle = document.querySelector('#activate-existing-complete-title');
  const completeDescription = document.querySelector('#activate-existing-complete-description');
  const loginLink = document.querySelector('#activate-existing-login-link');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const submitButton = form.querySelector('button[type="submit"]');
  const token = new URLSearchParams(window.location.search).get('token')?.trim() || '';

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'success'
      ? 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900'
      : 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function validatePasswordConfirmation() {
    const matches = passwordInput.value === passwordConfirmInput.value;
    passwordConfirmInput.setCustomValidity(matches ? '' : '비밀번호가 일치하지 않습니다.');
    return matches;
  }

  async function getFunctionErrorMessage(error, data) {
    if (data && typeof data.message === 'string') return data.message;

    const response = error && error.context;
    if (response instanceof Response) {
      try {
        const body = await response.clone().json();
        if (body && typeof body.message === 'string') return body.message;
      } catch {
        return '계정 활성화 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      }
    }

    return '계정 활성화 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
  }

  if (!token) {
    unavailable.classList.remove('hidden');
    return;
  }

  form.classList.remove('hidden');
  passwordInput.addEventListener('input', validatePasswordConfirmation);
  passwordConfirmInput.addEventListener('input', validatePasswordConfirmation);

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!validatePasswordConfirmation()) {
      showMessage('비밀번호가 일치하지 않습니다.', 'error');
      passwordConfirmInput.reportValidity();
      return;
    }

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '활성화 중...';
    let completed = false;
    let password = passwordInput.value;

    try {
      const { data, error } = await window.supabaseClient.functions.invoke(
        'complete-existing-member-activation',
        {
          body: {
            token,
            password
          }
        }
      );

      if (error || data?.success !== true) {
        const errorMessage = await getFunctionErrorMessage(error, data);
        if (errorMessage.includes('유효하지 않거나 만료된 활성화 링크')) {
          showMessage(
            '유효하지 않거나 만료된 활성화 링크입니다. 협회 관리자에게 활성화 메일 재발송을 요청해 주세요.',
            'error'
          );
        } else {
          showMessage(errorMessage, 'error');
        }
        return;
      }

      completed = true;
      form.classList.add('hidden');
      complete.classList.remove('hidden');
      completeTitle.textContent = '계정 활성화가 완료되었습니다.';
      completeDescription.textContent = '계정 활성화가 완료되었습니다. 로그인 중입니다...';
      loginLink.classList.add('hidden');
      loginLink.hidden = true;

      const email = typeof data.email === 'string' ? data.email.trim() : '';
      if (!email) {
        console.error('existing-member activation auto-login failed', {
          message: 'Activation response email is missing.',
          status: undefined,
          code: 'missing_email'
        });
        throw new Error('자동 로그인에 필요한 이메일을 확인할 수 없습니다.');
      }

      const { data: signInData, error: signInError } =
        await window.supabaseClient.auth.signInWithPassword({
          email,
          password
        });

      if (signInError) {
        console.error('existing-member activation auto-login failed', {
          message: signInError.message,
          status: signInError.status,
          code: signInError.code
        });
        throw signInError;
      }

      if (!signInData?.session) {
        console.error('existing-member activation auto-login failed', {
          message: 'Authentication session was not created.',
          status: undefined,
          code: 'session_missing'
        });
        throw new Error('자동 로그인 세션을 확인할 수 없습니다.');
      }

      const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
      if (sessionError || !sessionData.session) {
        console.error('existing-member activation auto-login failed', {
          message: sessionError?.message || 'Persisted authentication session was not found.',
          status: sessionError?.status,
          code: sessionError?.code || 'persisted_session_missing'
        });
        throw sessionError || new Error('자동 로그인 세션을 저장하지 못했습니다.');
      }

      password = '';
      passwordInput.value = '';
      passwordConfirmInput.value = '';
      window.location.href = 'member-dashboard.html';
    } catch {
      if (completed) {
        completeTitle.textContent = '계정 활성화는 완료되었습니다.';
        completeDescription.textContent = '자동 로그인에 실패했습니다. 로그인 페이지에서 로그인해 주세요.';
        loginLink.classList.remove('hidden');
        loginLink.hidden = false;
      } else {
        showMessage('계정 활성화 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      }
    } finally {
      password = '';
      if (completed) {
        passwordInput.value = '';
        passwordConfirmInput.value = '';
      }
      if (!completed) {
        submitButton.disabled = false;
        submitButton.textContent = '계정 활성화';
      }
    }
  });
});
