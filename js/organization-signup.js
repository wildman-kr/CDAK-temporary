document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#organization-signup-loading');
  const form = document.querySelector('#organization-signup-form');
  const existingAccountNotice = document.querySelector('#existing-account-notice');
  const registrationNumberInput = document.querySelector('#registration-number');
  const message = document.querySelector('#organization-signup-message');
  const directSuccessView = document.querySelector('#organization-signup-direct-success');
  const directMemberNumber = document.querySelector('#direct-organization-member-number');
  const submitButton = form.querySelector('button[type="submit"]');
  let currentSession = null;

  function showError(text) {
    message.textContent = text;
    message.className = 'rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function getOrganizationRpcParams(formData) {
    return {
      p_name: formData.get('organizationName').trim(),
      p_organization_type: formData.get('organizationType'),
      p_registration_number: formData.get('registrationNumber').trim(),
      p_address: formData.get('organizationAddress').trim(),
      p_phone: formData.get('organizationPhone').trim(),
      p_website: formData.get('website').trim() || null
    };
  }

  const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
  if (sessionError || !sessionData.session) {
    window.location.replace('login.html');
    return;
  }

  currentSession = sessionData.session;
  loadingView.classList.add('hidden');
  existingAccountNotice.classList.remove('hidden');
  form.classList.remove('hidden');

  window.supabaseClient.auth.onAuthStateChange(function(event, session) {
    currentSession = session;
    if (event === 'SIGNED_OUT' || !session) {
      window.location.replace('login.html');
    }
  });

  registrationNumberInput.addEventListener('input', function() {
    registrationNumberInput.value = registrationNumberInput.value.replace(/\D/g, '');
  });

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    message.classList.add('hidden');

    if (!currentSession) {
      window.location.replace('login.html');
      return;
    }

    if (!form.checkValidity()) {
      showError('입력 내용과 필수 동의 항목을 확인해 주세요.');
      form.reportValidity();
      return;
    }

    submitButton.disabled = true;
    submitButton.textContent = '가입 처리 중...';

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'create_organization_for_representative',
        getOrganizationRpcParams(new FormData(form))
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

      form.reset();
      form.classList.add('hidden');
      existingAccountNotice.classList.add('hidden');
      directMemberNumber.textContent = data;
      directSuccessView.classList.remove('hidden');
    } catch (error) {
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
