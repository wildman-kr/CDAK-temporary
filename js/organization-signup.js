document.addEventListener('DOMContentLoaded', async function() {
  const form = document.querySelector('#organization-signup-form');
  const existingAccountNotice = document.querySelector('#existing-account-notice');
  const representativeSection = document.querySelector('#representative-information-section');
  const passwordInput = document.querySelector('#password');
  const passwordConfirmInput = document.querySelector('#password-confirm');
  const representativePhoneInput = document.querySelector('#representative-phone');
  const representativeDivisionSelect = document.querySelector('#representative-division');
  const registrationNumberInput = document.querySelector('#registration-number');
  const message = document.querySelector('#organization-signup-message');
  const emailSuccessView = document.querySelector('#organization-signup-email-success');
  const directSuccessView = document.querySelector('#organization-signup-direct-success');
  const directMemberNumber = document.querySelector('#direct-organization-member-number');
  const submitButton = form.querySelector('button[type="submit"]');
  const mobilePhonePattern = /^01[016789]\d{7,8}$/;
  const pendingStorageKey = 'cdak.pendingOrganizationSignup';
  let currentSession = null;
  let divisionsLoaded = false;

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function validatePasswordConfirmation() {
    const matches = passwordInput.value === passwordConfirmInput.value;
    passwordConfirmInput.setCustomValidity(matches ? '' : '비밀번호가 일치하지 않습니다.');
    return matches;
  }

  function validateRepresentativePhone() {
    const isValid = mobilePhonePattern.test(representativePhoneInput.value);
    representativePhoneInput.setCustomValidity(isValid ? '' : '올바른 한국 휴대폰번호를 입력해 주세요.');
    return isValid;
  }

  function getOrganizationRpcParams(organization) {
    return {
      p_name: organization.organizationName,
      p_organization_type: organization.organizationType,
      p_registration_number: organization.registrationNumber,
      p_address: organization.address,
      p_phone: organization.phone,
      p_website: organization.website
    };
  }

  function setRepresentativeFieldsEnabled(enabled) {
    representativeSection.querySelectorAll('input, select').forEach(function(field) {
      field.disabled = !enabled;
    });
  }

  async function loadDivisions() {
    if (divisionsLoaded) {
      return;
    }

    representativeDivisionSelect.disabled = true;
    const { data, error } = await window.supabaseClient
      .from('divisions')
      .select('id, name')
      .eq('active', true)
      .order('id', { ascending: true });

    if (error) {
      representativeDivisionSelect.innerHTML = '<option value="">분과 목록을 불러오지 못했습니다</option>';
      return;
    }

    representativeDivisionSelect.innerHTML = '<option value="">주 분과를 선택해 주세요</option>';
    data.forEach(function(division) {
      const option = document.createElement('option');
      option.value = division.id;
      option.textContent = division.name;
      representativeDivisionSelect.append(option);
    });
    representativeDivisionSelect.disabled = false;
    divisionsLoaded = true;
  }

  function applySessionState(session) {
    currentSession = session;

    if (session) {
      representativeSection.classList.add('hidden');
      existingAccountNotice.classList.remove('hidden');
      setRepresentativeFieldsEnabled(false);
    } else {
      existingAccountNotice.classList.add('hidden');
      representativeSection.classList.remove('hidden');
      setRepresentativeFieldsEnabled(true);
      loadDivisions();
    }

    submitButton.disabled = false;
    submitButton.textContent = '기관회원 가입 신청';
  }

  submitButton.disabled = true;
  submitButton.textContent = '계정 확인 중...';

  const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
  if (sessionError) {
    showError('로그인 상태를 확인할 수 없습니다. 페이지를 새로고침한 후 다시 시도해 주세요.');
  } else {
    applySessionState(sessionData.session);
  }

  window.supabaseClient.auth.onAuthStateChange(function(event, session) {
    if (event === 'SIGNED_IN' || event === 'SIGNED_OUT') {
      applySessionState(session);
    }
  });

  passwordInput.addEventListener('input', validatePasswordConfirmation);
  passwordConfirmInput.addEventListener('input', validatePasswordConfirmation);
  representativePhoneInput.addEventListener('input', function() {
    representativePhoneInput.value = representativePhoneInput.value.replace(/\D/g, '');
    validateRepresentativePhone();
  });
  registrationNumberInput.addEventListener('input', function() {
    registrationNumberInput.value = registrationNumberInput.value.replace(/\D/g, '');
  });

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    const passwordsMatch = currentSession ? true : validatePasswordConfirmation();
    const phoneIsValid = currentSession ? true : validateRepresentativePhone();
    if (!passwordsMatch || !phoneIsValid || !form.checkValidity()) {
      showError('입력 내용과 필수 동의 항목을 확인해 주세요.');
      form.reportValidity();
      return;
    }

    const formData = new FormData(form);
    const requestId = window.crypto && window.crypto.randomUUID
      ? window.crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const pendingOrganization = {
      requestId,
      organizationName: formData.get('organizationName').trim(),
      organizationType: formData.get('organizationType'),
      registrationNumber: formData.get('registrationNumber').trim(),
      address: formData.get('organizationAddress').trim(),
      phone: formData.get('organizationPhone').trim(),
      website: formData.get('website').trim() || null
    };

    submitButton.disabled = true;
    submitButton.textContent = '가입 처리 중...';

    try {
      if (currentSession) {
        const { data, error } = await window.supabaseClient.rpc(
          'create_organization_for_representative',
          getOrganizationRpcParams(pendingOrganization)
        );

        if (error) {
          console.error('create_organization_for_representative RPC 실패:', {
            message: error.message,
            code: error.code,
            details: error.details
          });
          error.organizationCreationRpcFailed = true;
          throw error;
        }

        const issuedMemberNumber = data;
        form.reset();
        form.classList.add('hidden');
        directMemberNumber.textContent = issuedMemberNumber;
        directSuccessView.classList.remove('hidden');
        return;
      }

      localStorage.setItem(pendingStorageKey, JSON.stringify(pendingOrganization));

      const { data, error } = await window.supabaseClient.auth.signUp({
        email: formData.get('representativeEmail').trim(),
        password: formData.get('password'),
        options: {
          emailRedirectTo: new URL('organization-signup-complete.html', window.location.href).href,
          data: {
            name: formData.get('representativeName').trim(),
            position: formData.get('representativePosition').trim(),
            phone: formData.get('representativePhone').trim(),
            division_id: Number(formData.get('divisionId'))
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
        localStorage.removeItem(pendingStorageKey);
        showError('이미 가입된 이메일입니다. 로그인 후 기관회원 가입 여부를 확인해 주세요.');
        return;
      }

      form.reset();
      form.classList.add('hidden');
      emailSuccessView.classList.remove('hidden');
    } catch (error) {
      if (!currentSession) {
        localStorage.removeItem(pendingStorageKey);
      }

      const errorText = `${error.code || ''} ${error.message || ''} ${error.details || ''}`.toLowerCase();
      const developmentErrorDetail = error.organizationCreationRpcFailed && error.message
        ? ` (${error.message})`
        : '';
      if (/already.*organization|already.*member|이미.*기관|기존.*기관.*소속/.test(errorText)) {
        showError(`이미 기관에 소속된 회원입니다. 기관회원 가입을 중복으로 진행할 수 없습니다.${developmentErrorDetail}`);
      } else {
        showError(`기관회원 가입 처리 중 문제가 발생했습니다. 입력 내용을 확인한 후 다시 시도해 주세요.${developmentErrorDetail}`);
      }
    } finally {
      submitButton.disabled = false;
      submitButton.textContent = '기관회원 가입 신청';
    }
  });
});
