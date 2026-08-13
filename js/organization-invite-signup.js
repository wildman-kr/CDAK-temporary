document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#organization-invite-signup-form');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const emailInput = document.querySelector('#email');
  const phoneInput = document.querySelector('#phone');
  const phoneError = document.querySelector('#phone-error');
  const divisionSelect = document.querySelector('#division');
  const divisionStatus = document.querySelector('#division-status');
  const divisionDescriptions = document.querySelector('#division-descriptions');
  const message = document.querySelector('#invite-signup-message');
  const successView = document.querySelector('#invite-signup-success');
  const submitButton = form.querySelector('button[type="submit"]');
  const token = new URLSearchParams(window.location.search).get('token');
  const mobilePhonePattern = /^01[016789]\d{7,8}$/;
  let invitedEmail = null;

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function showUnavailableInvite() {
    form.classList.add('hidden');
    form.parentElement.insertBefore(message, successView);
    showError('유효하지 않거나 만료된 초대입니다.');
  }

  function getSignupEmail(data) {
    return typeof data === 'string' ? data : '';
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

  function renderDivisionDescriptions(divisions) {
    divisionDescriptions.replaceChildren();

    divisions.forEach(function(division) {
      const article = document.createElement('article');
      article.className = 'rounded-lg border border-gray-200 bg-gray-50 p-5';
      article.dataset.divisionId = String(division.id);

      const title = document.createElement('h3');
      title.className = 'font-semibold text-gray-900';
      title.textContent = division.name;

      const description = document.createElement('p');
      description.className = 'mt-2 text-sm leading-6 text-gray-600';
      description.textContent = division.description || '등록된 분과 설명이 없습니다.';

      article.append(title, description);
      divisionDescriptions.append(article);
    });
  }

  async function loadDivisions() {
    const { data, error } = await window.supabaseClient
      .from('divisions')
      .select('id, name, description')
      .eq('active', true)
      .order('id', { ascending: true });

    if (error) {
      divisionSelect.innerHTML = '<option value="">분과 목록을 불러오지 못했습니다</option>';
      divisionStatus.textContent = '분과 정보를 불러오는 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      divisionStatus.className = 'mt-2 text-sm text-red-600';
      return;
    }

    divisionSelect.innerHTML = '<option value="">분과를 선택해 주세요</option>';
    data.forEach(function(division) {
      const option = document.createElement('option');
      option.value = division.id;
      option.textContent = division.name;
      divisionSelect.append(option);
    });
    divisionSelect.disabled = false;
    divisionStatus.textContent = `${data.length}개 분과 중 하나를 선택해 주세요.`;
    renderDivisionDescriptions(data);
  }

  async function loadInviteEmail() {
    submitButton.disabled = true;

    const { data, error } = await window.supabaseClient.rpc(
      'get_organization_invite_signup_email',
      { p_token: token }
    );

    if (error) {
      console.error('get_organization_invite_signup_email RPC 실패:', {
        message: error.message,
        code: error.code,
        details: error.details
      });
      showUnavailableInvite();
      return;
    }

    invitedEmail = getSignupEmail(data).trim().toLowerCase();
    if (!invitedEmail) {
      console.error('get_organization_invite_signup_email RPC 반환값에 이메일이 없습니다.');
      showUnavailableInvite();
      return;
    }

    emailInput.value = invitedEmail;
    emailInput.readOnly = true;
    submitButton.disabled = false;
  }

  if (token) {
    loadInviteEmail();
  } else {
    showUnavailableInvite();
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

  divisionSelect.addEventListener('change', function() {
    divisionDescriptions.querySelectorAll('[data-division-id]').forEach(function(card) {
      const isSelected = card.dataset.divisionId === divisionSelect.value;
      card.classList.toggle('border-blue-500', isSelected);
      card.classList.toggle('bg-blue-50', isSelected);
      card.classList.toggle('border-gray-200', !isSelected);
      card.classList.toggle('bg-gray-50', !isSelected);
    });
  });

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    const passwordsMatch = validatePasswordConfirmation();
    const phoneIsValid = validatePhone();
    if (!token || !invitedEmail || !passwordsMatch || !phoneIsValid || !form.checkValidity()) {
      if (token) {
        showError('입력 내용을 확인해 주세요.');
      }
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const password = formData.get('password');
    const phone = formData.get('phone').trim();
    const divisionId = Number(formData.get('divisionId'));
    submitButton.disabled = true;
    submitButton.textContent = '가입 처리 중...';

    try {
      const { error: signupError } = await window.supabaseClient.functions.invoke(
        'signup-organization-invite',
        {
          body: {
            inviteToken: token,
            name,
            password,
            phone,
            divisionId
          }
        }
      );

      if (signupError) {
        console.error('signup-organization-invite Edge Function 실패:', signupError);
        showError(`계정 생성에 실패했습니다: ${signupError.message}`);
        return;
      }

      submitButton.textContent = '로그인 중...';
      const { error: loginError } = await window.supabaseClient.auth.signInWithPassword({
        email: invitedEmail,
        password
      });

      if (loginError) {
        console.error('기관초대 신규회원 로그인 실패:', loginError);
        showError(`계정은 생성되었지만 로그인에 실패했습니다: ${loginError.message}`);
        return;
      }

      submitButton.textContent = '기관소속 등록 중...';
      const { error: acceptError } = await window.supabaseClient.rpc(
        'accept_new_organization_invite',
        { p_token: token }
      );

      if (acceptError) {
        console.error('accept_new_organization_invite RPC 실패:', acceptError);
        showError(`로그인은 완료되었지만 기관소속 등록에 실패했습니다: ${acceptError.message}`);
        return;
      }

      form.classList.add('hidden');
      successView.classList.remove('hidden');
    } catch (error) {
      console.error('기관초대 신규회원 가입 처리 실패:', error);
      showError(`가입 처리 중 문제가 발생했습니다: ${error.message || '잠시 후 다시 시도해 주세요.'}`);
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '기관소속회원 가입';
    }
  });

  loadDivisions();
});
