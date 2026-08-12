document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#organization-complete-loading');
  const successView = document.querySelector('#organization-complete-success');
  const errorView = document.querySelector('#organization-complete-error');
  const errorMessage = document.querySelector('#organization-complete-error-message');
  const memberNumber = document.querySelector('#organization-member-number');
  const pendingStorageKey = 'cdak.pendingOrganizationSignup';

  function showError(text) {
    loadingView.classList.add('hidden');
    successView.classList.add('hidden');
    errorMessage.textContent = text;
    errorView.classList.remove('hidden');
  }

  function showSuccess(number) {
    loadingView.classList.add('hidden');
    errorView.classList.add('hidden');
    memberNumber.textContent = number || '발급 완료';
    successView.classList.remove('hidden');
  }

  let pendingOrganization;
  try {
    pendingOrganization = JSON.parse(localStorage.getItem(pendingStorageKey));
  } catch (error) {
    pendingOrganization = null;
  }

  const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
  if (sessionError || !sessionData.session) {
    showError('이메일 인증 세션을 확인할 수 없습니다. 인증 메일의 링크를 다시 열어 주세요.');
    return;
  }

  const completedStorageKey = `cdak.completedOrganizationSignup.${sessionData.session.user.id}`;
  const completedNumber = localStorage.getItem(completedStorageKey);
  if (completedNumber) {
    showSuccess(completedNumber);
    return;
  }

  if (!pendingOrganization || !pendingOrganization.requestId) {
    showError('임시 저장된 기관정보를 찾을 수 없습니다. 기관회원 가입을 다시 진행해 주세요.');
    return;
  }

  try {
    const { data, error } = await window.supabaseClient.rpc('create_organization_for_representative', {
      p_name: pendingOrganization.organizationName,
      p_organization_type: pendingOrganization.organizationType,
      p_registration_number: pendingOrganization.registrationNumber,
      p_address: pendingOrganization.address,
      p_phone: pendingOrganization.phone,
      p_website: pendingOrganization.website
    });

    if (error) {
      error.organizationCreationRpcFailed = true;
      throw error;
    }

    const issuedMemberNumber = data;
    localStorage.setItem(completedStorageKey, issuedMemberNumber);
    localStorage.removeItem(pendingStorageKey);
    showSuccess(issuedMemberNumber);
  } catch (error) {
    const errorText = `${error.code || ''} ${error.message || ''} ${error.details || ''}`.toLowerCase();
    const rpcErrorDetail = error.organizationCreationRpcFailed && error.message
      ? ` (${error.message})`
      : '';
    if (/already.*organization|already.*member|이미.*기관|기존.*기관.*소속/.test(errorText)) {
      showError(`이미 기관에 소속된 회원입니다. 기관회원 가입을 중복으로 진행할 수 없습니다.${rpcErrorDetail}`);
      return;
    }

    showError(`기관 생성 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.${rpcErrorDetail}`);
  }
});
