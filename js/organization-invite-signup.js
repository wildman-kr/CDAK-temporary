document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#organization-invite-signup-form');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const phoneInput = document.querySelector('#phone');
  const phoneError = document.querySelector('#phone-error');
  const message = document.querySelector('#invite-signup-message');
  const successView = document.querySelector('#invite-signup-success');
  const submitButton = form.querySelector('button[type="submit"]');
  const backToInvite = document.querySelector('#back-to-invite');
  const token = new URLSearchParams(window.location.search).get('token');
  const mobilePhonePattern = /^01[016789]\d{7,8}$/;

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function validatePasswordConfirmation() {
    const matches = passwordInput.value === passwordConfirmInput.value;
    passwordConfirmInput.setCustomValidity(matches ? '' : '비밀번호가 일치하지 않습니다.');
    return matches;
  }

  function validatePhone() {
    const isValid = mobilePhonePattern.test(phoneInput.value.trim());
    phoneInput.setCustomValidity(isValid ? '' : '올바른 한국 휴대폰번호를 입력해 주세요.');
    phoneError.classList.toggle('hidden', isValid || phoneInput.value.trim() === '');
    return isValid;
  }

  if (token) {
    backToInvite.href = `organization-invite.html?token=${encodeURIComponent(token)}`;
  } else {
    showError('유효한 초대 토큰을 확인할 수 없습니다. 초대 링크를 다시 확인해 주세요.');
    submitButton.disabled = true;
  }

  passwordInput.addEventListener('input', validatePasswordConfirmation);
  passwordConfirmInput.addEventListener('input', validatePasswordConfirmation);
  phoneInput.addEventListener('input', function() {
    phoneInput.value = phoneInput.value.replace(/\D/g, '');

    if (phoneInput.value === '') {
      phoneInput.setCustomValidity('');
      phoneError.classList.add('hidden');
      return;
    }

    validatePhone();
  });

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    const passwordsMatch = validatePasswordConfirmation();
    const phoneIsValid = validatePhone();
    if (!token || !passwordsMatch || !phoneIsValid || !form.checkValidity()) {
      if (token) {
        showError('입력 내용을 확인해 주세요.');
      }
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const redirectUrl = new URL('organization-invite.html', window.location.href);
    redirectUrl.searchParams.set('token', token);
    submitButton.disabled = true;
    submitButton.textContent = '가입 처리 중...';

    try {
      const { data, error } = await window.supabaseClient.auth.signUp({
        email: formData.get('email').trim(),
        password: formData.get('password'),
        options: {
          emailRedirectTo: redirectUrl.href,
          data: {
            signup_source: 'organization_invite',
            name: formData.get('name').trim(),
            phone: formData.get('phone').trim(),
            invite_token: token
          }
        }
      });

      if (error) {
        throw error;
      }

      if (!data.user) {
        throw new Error('가입 사용자 정보를 확인할 수 없습니다.');
      }

      if (Array.isArray(data.user.identities) && data.user.identities.length === 0) {
        showError('이미 가입된 이메일입니다. 로그인 후 초대를 수락해 주세요.');
        return;
      }

      form.reset();
      form.classList.add('hidden');
      successView.classList.remove('hidden');
    } catch (error) {
      showError('가입 처리 중 문제가 발생했습니다. 입력 내용을 확인한 후 다시 시도해 주세요.');
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '가입 신청';
    }
  });
});
