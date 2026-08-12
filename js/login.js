document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#login-form');
  const message = document.querySelector('#login-message');
  const submitButton = form.querySelector('button[type="submit"]');

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function isEmailNotConfirmed(error) {
    return error.code === 'email_not_confirmed'
      || /email not confirmed/i.test(error.message);
  }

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

      window.location.href = 'index.html';
    } catch (error) {
      showError('로그인 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '로그인';
    }
  });
});
