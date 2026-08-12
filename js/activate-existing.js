document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#activate-existing-form');
  const message = document.querySelector('#activate-existing-message');
  const submitButton = form.querySelector('button[type="submit"]');

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'success'
      ? 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900'
      : 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    submitButton.disabled = true;
    submitButton.textContent = '확인 중...';

    try {
      const { data, error } = await window.supabaseClient.rpc('check_existing_member', {
        p_name: formData.get('name').trim(),
        p_email: formData.get('email').trim()
      });

      if (error) {
        throw error;
      }

      if (data === true) {
        showMessage('기존 회원정보가 확인되었습니다. 등록 이메일로 계정 활성화 안내를 진행할 수 있습니다.', 'success');
      } else {
        showMessage('일치하는 기존 회원정보를 찾을 수 없습니다.', 'error');
      }
    } catch (error) {
      showMessage('기존 회원정보 확인 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '기존회원 확인';
    }
  });
});
