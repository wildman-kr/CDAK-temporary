document.addEventListener('DOMContentLoaded', function() {
  const form = document.querySelector('#signup-form');
  const phoneInput = document.querySelector('#phone');
  const phoneError = document.querySelector('#phone-error');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const divisionSelect = document.querySelector('#division');
  const divisionStatus = document.querySelector('#division-status');
  const divisionDescriptions = document.querySelector('#division-descriptions');
  const formMessage = document.querySelector('#form-message');
  const duplicateEmailActions = document.querySelector('#duplicate-email-actions');
  const signupSuccess = document.querySelector('#signup-success');
  const submitButton = form.querySelector('button[type="submit"]');
  const mobilePhonePattern = /^01[016789]\d{7,8}$/;

  function showFormMessage(message, type) {
    formMessage.textContent = message;
    duplicateEmailActions.classList.add('hidden');
    formMessage.className = type === 'error'
      ? 'rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
  }

  function showDuplicateEmailMessage() {
    showFormMessage('이미 가입된 이메일입니다. 로그인하거나 비밀번호 찾기를 이용해 주세요.', 'error');
    duplicateEmailActions.classList.remove('hidden');
  }

  function validatePhone() {
    const isValid = mobilePhonePattern.test(phoneInput.value.trim());
    phoneInput.setCustomValidity(isValid ? '' : '올바른 휴대폰 번호를 입력해 주세요.');
    phoneError.classList.toggle('hidden', isValid || phoneInput.value.trim() === '');
    return isValid;
  }

  function validatePasswordConfirmation() {
    const isValid = passwordInput.value === passwordConfirmInput.value;
    passwordConfirmInput.setCustomValidity(isValid ? '' : '비밀번호가 일치하지 않습니다.');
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

  phoneInput.addEventListener('input', function() {
    phoneInput.value = phoneInput.value.replace(/\D/g, '');

    if (phoneInput.value.trim() === '') {
      phoneInput.setCustomValidity('');
      phoneError.classList.add('hidden');
      return;
    }

    validatePhone();
  });

  passwordConfirmInput.addEventListener('input', validatePasswordConfirmation);
  passwordInput.addEventListener('input', validatePasswordConfirmation);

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

    const phoneIsValid = validatePhone();
    const passwordsMatch = validatePasswordConfirmation();

    if (!phoneIsValid || !passwordsMatch || !form.checkValidity()) {
      showFormMessage('입력 내용을 확인해 주세요.', 'error');
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const email = formData.get('email').trim();
    const password = formData.get('password');
    const divisionId = Number(formData.get('divisionId'));
    let authUserCreated = false;

    submitButton.disabled = true;
    submitButton.textContent = '가입 처리 중...';
    submitButton.classList.add('cursor-wait', 'opacity-70');

    try {
      const { data: authData, error: authError } = await window.supabaseClient.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: new URL('signup-complete.html', window.location.href).href,
          data: {
            name: formData.get('name').trim(),
            affiliation: formData.get('affiliation').trim(),
            position: formData.get('position').trim(),
            activity_field: formData.get('activityField').trim(),
            region: formData.get('activityRegion').trim(),
            phone: formData.get('phone').trim(),
            division_id: divisionId
          }
        }
      });

      if (authError) {
        const isDuplicateError = authError.code === 'user_already_exists'
          || authError.code === 'email_exists'
          || /already (registered|exists)|user already/i.test(authError.message);

        if (isDuplicateError) {
          showDuplicateEmailMessage();
          return;
        }

        throw authError;
      }

      if (!authData.user) {
        throw new Error('가입 사용자 정보를 확인할 수 없습니다.');
      }

      if (Array.isArray(authData.user.identities) && authData.user.identities.length === 0) {
        showDuplicateEmailMessage();
        return;
      }

      authUserCreated = true;

      form.reset();
      phoneError.classList.add('hidden');
      divisionDescriptions.querySelectorAll('[data-division-id]').forEach(function(card) {
        card.classList.remove('border-blue-500', 'bg-blue-50');
        card.classList.add('border-gray-200', 'bg-gray-50');
      });
      form.classList.add('hidden');
      signupSuccess.classList.remove('hidden');
    } catch (error) {
      showFormMessage(error.message || '가입 처리 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      if (authUserCreated) {
        await window.supabaseClient.auth.signOut({ scope: 'local' });
      }

      submitButton.disabled = false;
      submitButton.textContent = '개인회원 가입';
      submitButton.classList.remove('cursor-wait', 'opacity-70');
    }
  });

  loadDivisions();
});
