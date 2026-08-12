document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#reset-password-form');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const message = document.querySelector('#reset-password-message');
  const submitButton = form.querySelector('button[type="submit"]');

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'error'
      ? 'rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
  }

  function validatePasswordConfirmation() {
    const matches = passwordInput.value === passwordConfirmInput.value;
    passwordConfirmInput.setCustomValidity(matches ? '' : '비밀번호가 일치하지 않습니다.');
    return matches;
  }

  passwordInput.addEventListener('input', validatePasswordConfirmation);
  passwordConfirmInput.addEventListener('input', validatePasswordConfirmation);

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    const passwordsMatch = validatePasswordConfirmation();
    if (!passwordsMatch || !form.checkValidity()) {
      showMessage('입력한 비밀번호를 확인해 주세요.', 'error');
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '변경 중...';

    try {
      const { error } = await window.supabaseClient.auth.updateUser({
        password: passwordInput.value
      });

      if (error) {
        throw error;
      }

      showMessage('비밀번호가 변경되었습니다. 로그인 화면으로 이동합니다.', 'success');
      setTimeout(function() {
        window.location.href = 'login.html';
      }, 1500);
    } catch (error) {
      const isInvalidRecoveryLink = error.code === 'session_not_found'
        || /session|expired|invalid/i.test(error.message);

      showMessage(
        isInvalidRecoveryLink
          ? '재설정 링크가 만료되었거나 유효하지 않습니다. 비밀번호 찾기에서 다시 요청해 주세요.'
          : '비밀번호 변경 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.',
        'error'
      );
      submitButton.disabled = false;
      submitButton.textContent = '비밀번호 변경';
    }
  });
});
