document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#activate-existing-form');
  const message = document.querySelector('#activate-existing-message');
  const unavailable = document.querySelector('#activate-existing-unavailable');
  const complete = document.querySelector('#activate-existing-complete');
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

    try {
      const { data, error } = await window.supabaseClient.functions.invoke(
        'complete-existing-member-activation',
        {
          body: {
            token,
            password: passwordInput.value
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
      passwordInput.value = '';
      passwordConfirmInput.value = '';
    } catch {
      showMessage('계정 활성화 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      if (!completed) {
        submitButton.disabled = false;
        submitButton.textContent = '계정 활성화';
      }
    }
  });
});
