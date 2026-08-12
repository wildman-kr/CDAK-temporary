document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#forgot-password-form');
  const message = document.querySelector('#forgot-password-message');
  const submitButton = form.querySelector('button[type="submit"]');

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'error'
      ? 'rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
  }

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const email = new FormData(form).get('email').trim();
    submitButton.disabled = true;
    submitButton.textContent = '요청 중...';

    try {
      const { error } = await window.supabaseClient.auth.resetPasswordForEmail(email, {
        redirectTo: new URL('reset-password.html', window.location.href).href
      });

      if (error) {
        throw error;
      }

      form.reset();
      showMessage('비밀번호 재설정 메일을 보냈습니다. 입력한 이메일에서 재설정 링크를 확인해 주세요.', 'success');
    } catch (error) {
      showMessage('재설정 메일 요청 중 문제가 발생했습니다. 이메일 주소를 확인한 후 다시 시도해 주세요.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '재설정 메일 요청';
    }
  });
});
