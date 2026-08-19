document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#dashboard-loading');
  const errorView = document.querySelector('#dashboard-error');
  const errorMessage = document.querySelector('#dashboard-error-message');
  const contentView = document.querySelector('#dashboard-content');
  const logoutButton = document.querySelector('#dashboard-logout-button');
  const dashboardNav = document.querySelector('#member-dashboard-nav');
  const dashboardHomePanel = document.querySelector('#dashboard-home-panel');
  const dashboardActivityIntro = document.querySelector('#dashboard-activity-intro');
  const dashboardParticipateIntro = document.querySelector('#dashboard-participate-intro');
  const dashboardProfileOverview = document.querySelector('#member-profile-overview');
  const dashboardDuesSection = document.querySelector('#member-dues-section');
  const dashboardOrganizationManagement = document.querySelector('#organization-management-card');
  const dashboardOrganizationSignup = document.querySelector('#organization-signup-entry-card');
  const dashboardCommitteeSection = document.querySelector('#member-committee-section');
  const dashboardSmallGroupSection = document.querySelector('#member-small-group-section');
  const dashboardHistorySection = document.querySelector('#member-community-history-section');
  const dashboardHomeMemberStatus = document.querySelector('#dashboard-home-member-status');
  const dashboardHomeOrganizationSummary = document.querySelector('#dashboard-home-organization-summary');
  const dashboardHomeOrganizationStatus = document.querySelector('#dashboard-home-organization-status');
  const dashboardHomeDivision = document.querySelector('#dashboard-home-division');
  const dashboardActivityDivision = document.querySelector('#dashboard-activity-division');
  const dashboardHomeCurrentActivities = document.querySelector('#dashboard-home-current-activities');
  const dashboardHomePendingPanel = document.querySelector('#dashboard-home-pending-panel');
  const dashboardHomePendingList = document.querySelector('#dashboard-home-pending-list');
  const dashboardHomeDivisionChange = document.querySelector('#dashboard-home-division-change');
  const dashboardActivityDivisionChange = document.querySelector('#dashboard-activity-division-change');
  const dashboardParticipateCommittee = document.querySelector('#dashboard-participate-committee');
  const dashboardParticipateSmallGroup = document.querySelector('#dashboard-participate-small-group');
  const dashboardParticipateAll = document.querySelector('#dashboard-participate-all');
  const MAX_ORGANIZATION_MEMBERS = 5;
  const MAX_INVITE_ROWS = 4;
  const HISTORY_PAGE_SIZE = 5;
  const PHONE_PATTERN = /^01[016789][0-9]{7,8}$/;
  const historyList = document.querySelector('#organization-member-history-list');
  const historyEmpty = document.querySelector('#organization-member-history-empty');
  const historyMoreButton = document.querySelector('#organization-member-history-more');
  const divisionChangeToggle = document.querySelector('#division-change-toggle');
  const divisionChangePanel = document.querySelector('#division-change-panel');
  const divisionChangeSelect = document.querySelector('#division-change-select');
  const divisionChangeDescription = document.querySelector('#division-change-description');
  const divisionChangeCancel = document.querySelector('#division-change-cancel');
  const divisionChangeSubmit = document.querySelector('#division-change-submit');
  const divisionChangeMessage = document.querySelector('#division-change-message');
  const committeeList = document.querySelector('#member-committee-list');
  const committeeEmpty = document.querySelector('#member-committee-empty');
  const committeeMessage = document.querySelector('#member-committee-message');
  const committeeRequestModal = document.querySelector('#member-committee-request-modal');
  const committeeRequestForm = document.querySelector('#member-committee-request-form');
  const committeeRequestClose = document.querySelector('#member-committee-request-close');
  const committeeRequestCancel = document.querySelector('#member-committee-request-cancel');
  const committeeRequestSubmit = document.querySelector('#member-committee-request-submit');
  const committeeRequestName = document.querySelector('#member-committee-request-name');
  const committeeRequestDescription = document.querySelector('#member-committee-request-description');
  const committeeRequestMessageInput = document.querySelector('#member-committee-request-message-input');
  const committeeRequestMessage = document.querySelector('#member-committee-request-message');
  const committeeRequestsModal = document.querySelector('#member-committee-requests-modal');
  const committeeRequestsClose = document.querySelector('#member-committee-requests-close');
  const committeeRequestsName = document.querySelector('#member-committee-requests-name');
  const committeeRequestsRole = document.querySelector('#member-committee-requests-role');
  const committeeRequestsStatusNotice = document.querySelector('#member-committee-requests-status-notice');
  const committeeRequestsMessage = document.querySelector('#member-committee-requests-message');
  const committeeRequestsTableWrap = document.querySelector('#member-committee-requests-table-wrap');
  const committeeRequestsList = document.querySelector('#member-committee-requests-list');
  const committeeRequestsEmpty = document.querySelector('#member-committee-requests-empty');
  const committeeRejectModal = document.querySelector('#member-committee-reject-modal');
  const committeeRejectClose = document.querySelector('#member-committee-reject-close');
  const committeeRejectCancel = document.querySelector('#member-committee-reject-cancel');
  const committeeRejectForm = document.querySelector('#member-committee-reject-form');
  const committeeRejectNote = document.querySelector('#member-committee-reject-note');
  const committeeRejectMessage = document.querySelector('#member-committee-reject-message');
  const committeeRejectSubmit = document.querySelector('#member-committee-reject-submit');
  const smallGroupList = document.querySelector('#member-small-group-list');
  const smallGroupEmpty = document.querySelector('#member-small-group-empty');
  const smallGroupMessage = document.querySelector('#member-small-group-message');
  const smallGroupRequestModal = document.querySelector('#member-small-group-request-modal');
  const smallGroupRequestForm = document.querySelector('#member-small-group-request-form');
  const smallGroupRequestClose = document.querySelector('#member-small-group-request-close');
  const smallGroupRequestCancel = document.querySelector('#member-small-group-request-cancel');
  const smallGroupRequestSubmit = document.querySelector('#member-small-group-request-submit');
  const smallGroupRequestName = document.querySelector('#member-small-group-request-name');
  const smallGroupRequestDescription = document.querySelector('#member-small-group-request-description');
  const smallGroupRequestPeriod = document.querySelector('#member-small-group-request-period');
  const smallGroupRequestMessageInput = document.querySelector('#member-small-group-request-message-input');
  const smallGroupRequestMessage = document.querySelector('#member-small-group-request-message');
  const smallGroupRequestsModal = document.querySelector('#member-small-group-requests-modal');
  const smallGroupRequestsClose = document.querySelector('#member-small-group-requests-close');
  const smallGroupRequestsName = document.querySelector('#member-small-group-requests-name');
  const smallGroupRequestsPeriod = document.querySelector('#member-small-group-requests-period');
  const smallGroupRequestsRole = document.querySelector('#member-small-group-requests-role');
  const smallGroupRequestsStatusNotice = document.querySelector('#member-small-group-requests-status-notice');
  const smallGroupRequestsMessage = document.querySelector('#member-small-group-requests-message');
  const smallGroupRequestsTableWrap = document.querySelector('#member-small-group-requests-table-wrap');
  const smallGroupRequestsList = document.querySelector('#member-small-group-requests-list');
  const smallGroupRequestsEmpty = document.querySelector('#member-small-group-requests-empty');
  const smallGroupRejectModal = document.querySelector('#member-small-group-reject-modal');
  const smallGroupRejectClose = document.querySelector('#member-small-group-reject-close');
  const smallGroupRejectCancel = document.querySelector('#member-small-group-reject-cancel');
  const smallGroupRejectForm = document.querySelector('#member-small-group-reject-form');
  const smallGroupRejectNote = document.querySelector('#member-small-group-reject-note');
  const smallGroupRejectMessage = document.querySelector('#member-small-group-reject-message');
  const smallGroupRejectSubmit = document.querySelector('#member-small-group-reject-submit');
  const communityLeaveModal = document.querySelector('#member-community-leave-modal');
  const communityLeaveForm = document.querySelector('#member-community-leave-form');
  const communityLeaveClose = document.querySelector('#member-community-leave-close');
  const communityLeaveCancel = document.querySelector('#member-community-leave-cancel');
  const communityLeaveSubmit = document.querySelector('#member-community-leave-submit');
  const communityLeaveType = document.querySelector('#member-community-leave-type');
  const communityLeaveTitle = document.querySelector('#member-community-leave-title');
  const communityLeaveName = document.querySelector('#member-community-leave-name');
  const communityLeaveRole = document.querySelector('#member-community-leave-role');
  const communityLeaveCoManagerNotice = document.querySelector('#member-community-leave-co-manager-notice');
  const communityLeaveMessageInput = document.querySelector('#member-community-leave-message-input');
  const communityLeaveMessage = document.querySelector('#member-community-leave-message');
  const managedLeaveRequestsModal = document.querySelector('#member-managed-leave-requests-modal');
  const managedLeaveRequestsClose = document.querySelector('#member-managed-leave-requests-close');
  const managedLeaveRequestsName = document.querySelector('#member-managed-leave-requests-name');
  const managedLeaveRequestsRole = document.querySelector('#member-managed-leave-requests-role');
  const managedLeaveRequestsMessage = document.querySelector('#member-managed-leave-requests-message');
  const managedLeaveRequestsTableWrap = document.querySelector('#member-managed-leave-requests-table-wrap');
  const managedLeaveRequestsList = document.querySelector('#member-managed-leave-requests-list');
  const managedLeaveRequestsEmpty = document.querySelector('#member-managed-leave-requests-empty');
  const managedLeaveRejectModal = document.querySelector('#member-managed-leave-reject-modal');
  const managedLeaveRejectClose = document.querySelector('#member-managed-leave-reject-close');
  const managedLeaveRejectCancel = document.querySelector('#member-managed-leave-reject-cancel');
  const managedLeaveRejectForm = document.querySelector('#member-managed-leave-reject-form');
  const managedLeaveRejectNote = document.querySelector('#member-managed-leave-reject-note');
  const managedLeaveRejectMessage = document.querySelector('#member-managed-leave-reject-message');
  const managedLeaveRejectSubmit = document.querySelector('#member-managed-leave-reject-submit');
  const communityHistoryMessage = document.querySelector('#member-community-history-message');
  const membershipHistoryList = document.querySelector('#member-community-membership-history-list');
  const membershipHistoryEmpty = document.querySelector('#member-community-membership-history-empty');
  const roleHistoryList = document.querySelector('#member-community-role-history-list');
  const roleHistoryEmpty = document.querySelector('#member-community-role-history-empty');
  let historyDisplayedCount = 0;
  let historyTotalCount = 0;
  let historyLoading = false;
  let historyRequestVersion = 0;
  let currentProfileId = null;
  let currentDivisionId = null;
  let currentDivisionName = null;
  let activeDivisions = [];
  let availableCommittees = [];
  let selectedCommitteeForRequest = null;
  let committeeRequestSubmitting = false;
  let managedCommitteeForRequests = null;
  let manageableJoinRequests = [];
  let rejectingManagedJoinRequest = null;
  let committeeRequestDecisionSubmitting = false;
  let availableSmallGroups = [];
  let selectedSmallGroupForRequest = null;
  let smallGroupRequestSubmitting = false;
  let managedSmallGroupForRequests = null;
  let manageableSmallGroupJoinRequests = [];
  let rejectingSmallGroupJoinRequest = null;
  let smallGroupRequestDecisionSubmitting = false;
  let selectedCommunityForLeave = null;
  let communityLeaveSubmitting = false;
  let managedCommunityForLeaveRequests = null;
  let manageableLeaveRequests = [];
  let rejectingManagedLeaveRequest = null;
  let managedLeaveRequestSubmitting = false;
  let dashboardView = 'home';
  let participateType = 'committee';
  let participateShowAll = false;
  let communityHistoryLoaded = false;

  function setText(selector, value) {
    document.querySelector(selector).textContent = value || '-';
  }

  function showError(text) {
    loadingView.classList.add('hidden');
    errorMessage.textContent = text;
    errorView.classList.remove('hidden');
  }

  function logSupabaseError(source, error) {
    console.error(`${source} 조회 실패:`, {
      message: error.message,
      code: error.code,
      details: error.details
    });
  }

  function showDivisionMessage(text, type) {
    divisionChangeMessage.textContent = text;
    divisionChangeMessage.className = type === 'success'
      ? 'mt-3 rounded-lg bg-green-50 p-3 text-sm text-green-700'
      : 'mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700';
  }

  function renderDivisionOptions() {
    divisionChangeSelect.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '분과를 선택해 주세요';
    divisionChangeSelect.appendChild(placeholder);

    activeDivisions.forEach(function(division) {
      const option = document.createElement('option');
      option.value = String(division.id);
      option.textContent = String(division.id) === String(currentDivisionId)
        ? `${division.name} (현재 소속 분과)`
        : division.name;
      option.disabled = String(division.id) === String(currentDivisionId);
      divisionChangeSelect.appendChild(option);
    });

    divisionChangeSelect.value = '';
    divisionChangeDescription.textContent = '';
    divisionChangeSubmit.disabled = true;
  }

  async function loadActiveDivisions() {
    const { data, error } = await window.supabaseClient
      .from('divisions')
      .select('id, name, description')
      .eq('active', true)
      .order('id', { ascending: true });

    if (error) {
      logSupabaseError('divisions active 목록', error);
      showDivisionMessage('분과 목록을 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
      return false;
    }

    activeDivisions = Array.isArray(data) ? data : [];
    renderDivisionOptions();
    return true;
  }

  async function loadCurrentDivision(profileId) {
    const { data: membership, error: membershipError } = await window.supabaseClient
      .from('member_divisions')
      .select('division_id')
      .eq('member_id', profileId)
      .eq('is_primary', true)
      .maybeSingle();

    if (membershipError) {
      logSupabaseError('member_divisions 현재 분과', membershipError);
      return false;
    }

    if (!membership) {
      currentDivisionId = null;
      currentDivisionName = null;
      setText('#profile-division', null);
      renderDivisionOptions();
      return true;
    }

    const { data: division, error: divisionError } = await window.supabaseClient
      .from('divisions')
      .select('id, name, description')
      .eq('id', membership.division_id)
      .single();

    if (divisionError) {
      logSupabaseError('divisions 현재 분과', divisionError);
      return false;
    }

    currentDivisionId = division.id;
    currentDivisionName = division.name;
    setText('#profile-division', currentDivisionName);
    renderDivisionOptions();
    return true;
  }

  divisionChangeToggle.addEventListener('click', async function() {
    const opening = divisionChangePanel.classList.contains('hidden');
    if (!opening) {
      divisionChangePanel.classList.add('hidden');
      return;
    }

    divisionChangeMessage.classList.add('hidden');
    divisionChangePanel.classList.remove('hidden');
    divisionChangeToggle.disabled = true;
    await loadActiveDivisions();
    divisionChangeToggle.disabled = false;
  });

  divisionChangeSelect.addEventListener('change', function() {
    const selectedDivision = activeDivisions.find(function(division) {
      return String(division.id) === divisionChangeSelect.value;
    });

    if (!selectedDivision) {
      divisionChangeDescription.textContent = '';
      divisionChangeSubmit.disabled = true;
      return;
    }

    if (String(selectedDivision.id) === String(currentDivisionId)) {
      showDivisionMessage('현재 소속된 분과입니다.', 'error');
      divisionChangeSubmit.disabled = true;
      return;
    }

    divisionChangeMessage.classList.add('hidden');
    divisionChangeDescription.textContent = selectedDivision.description || '';
    divisionChangeSubmit.disabled = false;
  });

  divisionChangeCancel.addEventListener('click', function() {
    divisionChangePanel.classList.add('hidden');
    divisionChangeSelect.value = '';
    divisionChangeDescription.textContent = '';
    divisionChangeSubmit.disabled = true;
  });

  divisionChangeSubmit.addEventListener('click', async function() {
    if (currentProfileId == null) return;
    const selectedDivision = activeDivisions.find(function(division) {
      return String(division.id) === divisionChangeSelect.value;
    });
    if (!selectedDivision) return;

    if (String(selectedDivision.id) === String(currentDivisionId)) {
      showDivisionMessage('현재 소속된 분과입니다.', 'error');
      return;
    }

    const confirmed = window.confirm(
      `소속 분과를\n'${currentDivisionName || '-'}'에서 '${selectedDivision.name}'로 변경하시겠습니까?\n\n분과 변경 이력은 협회 운영을 위해 보존됩니다.`
    );
    if (!confirmed) return;

    divisionChangeSubmit.disabled = true;
    divisionChangeSubmit.textContent = '변경 중...';
    divisionChangeMessage.classList.add('hidden');

    try {
      const { error } = await window.supabaseClient.rpc('change_my_division', {
        p_new_division_id: selectedDivision.id
      });
      if (error) throw error;

      await loadCurrentDivision(currentProfileId);
      divisionChangePanel.classList.add('hidden');
      showDivisionMessage('분과가 변경되었습니다.', 'success');
    } catch (error) {
      logSupabaseError('change_my_division RPC', error);
      const errorText = String(error && error.message || '').toLowerCase();
      showDivisionMessage(
        errorText.includes('same') || errorText.includes('current') || errorText.includes('현재')
          ? '현재 소속된 분과입니다.'
          : '분과 변경 중 오류가 발생했습니다. 다시 시도해 주세요.',
        'error'
      );
    } finally {
      divisionChangeSubmit.textContent = '변경하기';
      divisionChangeSubmit.disabled = divisionChangeSelect.value === '';
    }
  });

  function formatCommunityHistoryPeriod(startedAt, endedAt) { const start = startedAt ? formatCommitteeDate(startedAt) : '-'; return `${start} ~ ${endedAt ? formatCommitteeDate(endedAt) : '현재'}`; }
  function getCommunityHistoryEndReason(reason) { const labels = { leave: '탈퇴', admin_removed: '관리자에 의해 소속 종료', organization_closed: '조직 폐지', division_change: '소속 변경' }; return reason == null || reason === '' ? '-' : labels[reason] || '기타'; }
  function showCommunityHistoryMessage(text) { communityHistoryMessage.textContent = text; communityHistoryMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'; }
  function renderCommunityMembershipHistory(rows) { membershipHistoryList.replaceChildren(); membershipHistoryEmpty.classList.toggle('hidden', rows.length > 0); rows.forEach(function(row) { const card = document.createElement('article'); card.className = 'rounded-lg border border-gray-200 bg-gray-50/50 p-4'; const type = row.organization_type; const role = getCommunityRoleLabel(type, { my_membership_role: row.membership_role, my_position_title: row.position_title }); const status = row.is_current === true ? '현재 소속' : row.ended_at ? '활동 종료' : '활동 종료'; const badge = document.createElement('span'); badge.className = row.is_current === true ? 'rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700' : 'rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600'; badge.textContent = status; const header = document.createElement('div'); header.className = 'flex items-start justify-between gap-3'; const title = document.createElement('div'); title.innerHTML = `<p class="text-xs font-semibold text-[#0066CC]">${getCommunityTypeLabel(type)}</p><h4 class="mt-1 font-semibold text-gray-900"></h4>`; title.querySelector('h4').textContent = row.organization_name || '-'; header.append(title, badge); const details = document.createElement('dl'); details.className = 'mt-4 space-y-1 text-sm text-gray-600'; [['소속 기간', formatCommunityHistoryPeriod(row.started_at, row.ended_at)], ['당시 역할', role], ['종료 사유', getCommunityHistoryEndReason(row.end_reason)]].forEach(function(pair) { const div = document.createElement('div'); div.className = 'flex justify-between gap-4'; div.innerHTML = `<dt>${pair[0]}</dt><dd class="text-right font-medium text-gray-800"></dd>`; div.querySelector('dd').textContent = pair[1]; details.appendChild(div); }); card.append(header, details); membershipHistoryList.appendChild(card); }); }
  function renderCommunityRoleHistory(rows) { roleHistoryList.replaceChildren(); roleHistoryEmpty.classList.toggle('hidden', rows.length > 0); rows.forEach(function(row) { const card = document.createElement('article'); card.className = 'rounded-lg border border-gray-200 bg-gray-50/50 p-4'; const role = getCommunityRoleLabel(row.organization_type, { my_membership_role: row.role, my_position_title: row.position_title }); const badge = document.createElement('span'); badge.className = row.is_current === true ? 'rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700' : 'rounded-full bg-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-600'; badge.textContent = row.is_current === true ? '현재 역할' : '역할 종료'; const header = document.createElement('div'); header.className = 'flex items-start justify-between gap-3'; const title = document.createElement('div'); title.innerHTML = `<p class="text-xs font-semibold text-[#0066CC]"></p><h4 class="mt-1 font-semibold text-gray-900"></h4>`; title.querySelector('p').textContent = getCommunityTypeLabel(row.organization_type); title.querySelector('h4').textContent = row.organization_name || '-'; header.append(title, badge); const details = document.createElement('dl'); details.className = 'mt-4 space-y-1 text-sm text-gray-600'; [['공식 역할', role], ['역할 기간', formatCommunityHistoryPeriod(row.started_at, row.ended_at)]].forEach(function(pair) { const div = document.createElement('div'); div.className = 'flex justify-between gap-4'; div.innerHTML = `<dt>${pair[0]}</dt><dd class="text-right font-medium text-gray-800"></dd>`; div.querySelector('dd').textContent = pair[1]; details.appendChild(div); }); card.append(header, details); roleHistoryList.appendChild(card); }); }
  async function loadCommunityHistory() {
    membershipHistoryList.replaceChildren(); roleHistoryList.replaceChildren();
    membershipHistoryEmpty.classList.add('hidden'); roleHistoryEmpty.classList.add('hidden');
    communityHistoryMessage.classList.add('hidden');

    const results = await Promise.allSettled([
      window.supabaseClient.rpc('get_my_community_membership_history'),
      window.supabaseClient.rpc('get_my_community_role_history')
    ]);
    const membershipResult = results[0].status === 'fulfilled' ? results[0].value : { error: results[0].reason };
    const roleResult = results[1].status === 'fulfilled' ? results[1].value : { error: results[1].reason };
    const errors = [];

    if (membershipResult.error) {
      logSupabaseError('get_my_community_membership_history RPC', membershipResult.error);
      membershipHistoryEmpty.classList.remove('hidden');
      errors.push(membershipResult.error);
    } else {
      renderCommunityMembershipHistory(Array.isArray(membershipResult.data) ? membershipResult.data : []);
    }

    if (roleResult.error) {
      logSupabaseError('get_my_community_role_history RPC', roleResult.error);
      roleHistoryEmpty.classList.remove('hidden');
      errors.push(roleResult.error);
    } else {
      renderCommunityRoleHistory(Array.isArray(roleResult.data) ? roleResult.data : []);
    }

    if (errors.length) {
      const authError = errors.some(function(error) { return String(error && error.message || '').includes('Authentication required'); });
      const profileError = errors.some(function(error) { return String(error && error.message || '').includes('Profile not found'); });
      showCommunityHistoryMessage(profileError ? '회원 정보를 찾을 수 없습니다.' : authError ? '로그인이 필요합니다.' : '조직 활동 이력을 불러오는 중 오류가 발생했습니다.');
    }
  }

  function getCommunityTypeLabel(type) { return type === 'small_group' ? '소모임' : '위원회'; }
  function getCommunityLeaderLabel(type) { return type === 'small_group' ? '리더' : '위원장'; }
  function getCommunityRoleLabel(type, item) {
    const role = String(item.my_membership_role || '').toLowerCase();
    const label = role === 'leader' ? getCommunityLeaderLabel(type) : role === 'co_manager' ? '공동운영자' : type === 'small_group' ? '회원' : '위원';
    const position = item.my_position_title || '';
    return position && position !== label ? `${label} · ${position}` : label;
  }
  function getCommunityLeaveMessage(type, error) {
    const message = String(error && error.message || ''); const label = getCommunityTypeLabel(type);
    if (message.includes('Profile not found')) return '회원 정보를 찾을 수 없습니다.';
    if (message.includes('Organization not found')) return `${label}를 찾을 수 없습니다.`;
    if (message.includes('Organization does not support leave requests')) return '탈퇴신청을 지원하지 않는 조직입니다.';
    if (message.includes('Not a current organization member')) return '현재 소속된 조직이 아닙니다.';
    if (message.includes('Pending leave request already exists')) return '이미 탈퇴 승인 대기 중입니다.';
    if (message.includes('Leave request not found')) return '탈퇴신청을 찾을 수 없습니다.';
    if (message.includes('Leave request does not belong to current user')) return '본인의 탈퇴신청만 취소할 수 있습니다.';
    if (message.includes('Leave request is not pending')) return '이미 처리된 탈퇴신청입니다.';
    if (message.includes('Current leader cannot request leave') || message.includes('Current leader cannot leave organization')) return type === 'small_group' ? '현재 리더는 바로 탈퇴할 수 없습니다. 먼저 리더를 변경해 주세요.' : '현재 위원장은 바로 탈퇴할 수 없습니다. 먼저 위원장을 변경해 주세요.';
    return '탈퇴신청 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }
  function openCommunityLeaveModal(type, item) {
    selectedCommunityForLeave = { type, item }; communityLeaveForm.reset(); communityLeaveMessage.classList.add('hidden');
    const label = getCommunityTypeLabel(type); communityLeaveType.textContent = type === 'small_group' ? 'SMALL GROUP' : 'COMMITTEE'; communityLeaveTitle.textContent = `${label} 탈퇴 신청`; communityLeaveName.textContent = type === 'small_group' ? item.small_group_name || '-' : item.committee_name || '-'; communityLeaveRole.textContent = `현재 역할: ${getCommunityRoleLabel(type, item)}`; communityLeaveCoManagerNotice.classList.toggle('hidden', String(item.my_membership_role || '').toLowerCase() !== 'co_manager'); communityLeaveModal.classList.remove('hidden'); communityLeaveModal.classList.add('flex');
  }
  function closeCommunityLeaveModal(force) { if (communityLeaveSubmitting && !force) return; communityLeaveModal.classList.add('hidden'); communityLeaveModal.classList.remove('flex'); selectedCommunityForLeave = null; communityLeaveForm.reset(); }
  async function refreshCommunityList(type) { if (type === 'small_group') await loadAvailableSmallGroups(); else await loadAvailableCommittees(); }
  async function submitCommunityLeaveRequest(event) { event.preventDefault(); if (communityLeaveSubmitting || !selectedCommunityForLeave) return; const { type, item } = selectedCommunityForLeave; communityLeaveSubmitting = true; communityLeaveSubmit.disabled = true; communityLeaveSubmit.textContent = '신청 중...'; try { const { error } = await window.supabaseClient.rpc('request_leave_community_organization', { p_organization_id: item.organization_id, p_request_message: communityLeaveMessageInput.value.trim() || null }); if (error) throw error; closeCommunityLeaveModal(true); await refreshCommunityList(type); const label = getCommunityTypeLabel(type); if (type === 'small_group') showSmallGroupMessage(`${label} 탈퇴신청이 접수되었습니다.`, 'success'); else showCommitteeMessage(`${label} 탈퇴신청이 접수되었습니다.`, 'success'); } catch (error) { logSupabaseError('request_leave_community_organization RPC', error); communityLeaveMessage.textContent = getCommunityLeaveMessage(type, error); communityLeaveMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'; } finally { communityLeaveSubmitting = false; communityLeaveSubmit.disabled = false; communityLeaveSubmit.textContent = '탈퇴 신청'; } }
  async function cancelCommunityLeaveRequest(type, item, button) { if (!window.confirm('탈퇴신청을 취소하시겠습니까?')) return; button.disabled = true; const original = button.textContent; button.textContent = '취소 중...'; try { const { error } = await window.supabaseClient.rpc('cancel_my_community_leave_request', { p_request_id: item.pending_leave_request_id }); if (error) throw error; await refreshCommunityList(type); const label = getCommunityTypeLabel(type); if (type === 'small_group') showSmallGroupMessage('탈퇴신청이 취소되었습니다.', 'success'); else showCommitteeMessage('탈퇴신청이 취소되었습니다.', 'success'); } catch (error) { logSupabaseError('cancel_my_community_leave_request RPC', error); const text = getCommunityLeaveMessage(type, error); if (type === 'small_group') showSmallGroupMessage(text, 'error'); else showCommitteeMessage(text, 'error'); button.disabled = false; button.textContent = original; } }

  function getManagedLeaveRequestField(request, names) { return getRequestField(request, names); }
  function getManagedLeaveRoleLabel(type, request) { const role = String(getManagedLeaveRequestField(request, ['organization_role', 'role']) || 'member'); const label = role === 'leader' ? getCommunityLeaderLabel(type) : role === 'co_manager' ? '공동운영자' : type === 'small_group' ? '회원' : '위원'; const title = getManagedLeaveRequestField(request, ['position_title']) || ''; return title && title !== label ? `${label} · ${title}` : label; }
  function showManagedLeaveRequestsMessage(text, type) { managedLeaveRequestsMessage.textContent = text; managedLeaveRequestsMessage.className = type === 'success' ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700' : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'; }
  function renderManagedLeaveRequests() { managedLeaveRequestsList.replaceChildren(); if (!manageableLeaveRequests.length) { managedLeaveRequestsTableWrap.classList.add('hidden'); managedLeaveRequestsEmpty.classList.remove('hidden'); return; } managedLeaveRequestsEmpty.classList.add('hidden'); managedLeaveRequestsTableWrap.classList.remove('hidden'); const type = managedCommunityForLeaveRequests.type; manageableLeaveRequests.forEach(function(request) { const row = document.createElement('tr'); const role = String(getManagedLeaveRequestField(request, ['organization_role', 'role']) || 'member'); [getManagedLeaveRequestField(request, ['member_number']) || '-', getManagedLeaveRequestField(request, ['name', 'applicant_name']) || '-', getManagedLeaveRequestField(request, ['email', 'applicant_email']) || '-', getManagedLeaveRequestField(request, ['affiliation', 'applicant_affiliation']) || '-', getManagedLeaveRoleLabel(type, request), getManagedLeaveRequestField(request, ['request_message', 'message']) || '-', formatCommitteeRequestDate(getManagedLeaveRequestField(request, ['requested_at', 'created_at', 'applied_at']))].forEach(function(value, index) { const cell = document.createElement('td'); cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-gray-900' : 'text-gray-700'}`; cell.textContent = value; row.appendChild(cell); }); const actions = document.createElement('td'); actions.className = 'whitespace-nowrap px-3 py-3'; const id = String(getManagedLeaveRequestField(request, ['request_id', 'id']) || ''); if (role === 'leader') { const notice = document.createElement('span'); notice.className = 'text-xs text-amber-700'; notice.textContent = type === 'small_group' ? '현재 리더는 먼저 리더를 변경해야 탈퇴할 수 있습니다.' : '현재 위원장은 먼저 위원장을 변경해야 탈퇴할 수 있습니다.'; actions.appendChild(notice); } else { const approve = document.createElement('button'); approve.type = 'button'; approve.dataset.managedLeaveAction = 'approve'; approve.dataset.requestId = id; approve.className = 'mr-2 rounded-lg border border-[#0066CC] px-3 py-1.5 text-xs font-semibold text-[#0066CC] hover:bg-blue-50 disabled:opacity-50'; approve.textContent = '승인'; actions.appendChild(approve); } const reject = document.createElement('button'); reject.type = 'button'; reject.dataset.managedLeaveAction = 'reject'; reject.dataset.requestId = id; reject.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50'; reject.textContent = '반려'; actions.appendChild(reject); row.appendChild(actions); managedLeaveRequestsList.appendChild(row); }); }
  async function loadManagedLeaveRequests() { if (!managedCommunityForLeaveRequests) return; const { data, error } = await window.supabaseClient.rpc('get_manageable_community_leave_requests', { p_organization_id: managedCommunityForLeaveRequests.item.organization_id }); if (error) throw error; manageableLeaveRequests = Array.isArray(data) ? data : []; renderManagedLeaveRequests(); }
  async function openManagedLeaveRequests(type, item) { const role = String(item.my_membership_role || '').toLowerCase(); if (!item.is_current_member || !['leader', 'co_manager'].includes(role)) return; managedCommunityForLeaveRequests = { type, item }; manageableLeaveRequests = []; managedLeaveRequestsName.textContent = `${type === 'small_group' ? item.small_group_name : item.committee_name} · ${getCommunityTypeLabel(type)} 탈퇴신청`; managedLeaveRequestsRole.textContent = `내 역할: ${getCommunityRoleLabel(type, item)}`; managedLeaveRequestsMessage.classList.add('hidden'); managedLeaveRequestsModal.classList.remove('hidden'); managedLeaveRequestsModal.classList.add('flex'); try { await loadManagedLeaveRequests(); } catch (error) { logSupabaseError('get_manageable_community_leave_requests member RPC', error); showManagedLeaveRequestsMessage(getCommunityLeaveMessage(type, error), 'error'); } }
  function closeManagedLeaveRequests() { if (managedLeaveRequestSubmitting) return; managedLeaveRequestsModal.classList.add('hidden'); managedLeaveRequestsModal.classList.remove('flex'); managedCommunityForLeaveRequests = null; manageableLeaveRequests = []; }
  function getManagedLeaveRequest(id) { return manageableLeaveRequests.find(function(item) { return String(getManagedLeaveRequestField(item, ['request_id', 'id'])) === String(id); }); }
  async function refreshAfterManagedLeaveDecision(message) { const type = managedCommunityForLeaveRequests.type; await loadManagedLeaveRequests(); await refreshCommunityList(type); showManagedLeaveRequestsMessage(message, 'success'); }
  async function approveManagedLeaveRequest(button) { const request = getManagedLeaveRequest(button.dataset.requestId); if (!request || !managedCommunityForLeaveRequests) return; const type = managedCommunityForLeaveRequests.type; const role = String(getManagedLeaveRequestField(request, ['organization_role', 'role']) || 'member'); if (role === 'leader') return; const name = getManagedLeaveRequestField(request, ['name', 'applicant_name']) || '회원'; let confirmation = `[${name}] 회원의 ${getCommunityTypeLabel(type)} 탈퇴를 승인하시겠습니까?`; if (role === 'co_manager') confirmation += '\n\n승인하면 공동운영자 역할도 종료됩니다.'; if (!window.confirm(confirmation)) return; const buttons = button.closest('td').querySelectorAll('button'); buttons.forEach(function(item) { item.disabled = true; }); managedLeaveRequestSubmitting = true; try { const { error } = await window.supabaseClient.rpc('decide_community_leave_request', { p_request_id: button.dataset.requestId, p_decision: 'approve', p_decision_note: null }); if (error) throw error; await refreshAfterManagedLeaveDecision('탈퇴신청을 승인했습니다.'); } catch (error) { logSupabaseError('decide_community_leave_request member approve RPC', error); showManagedLeaveRequestsMessage(getCommunityLeaveMessage(type, error), 'error'); buttons.forEach(function(item) { item.disabled = false; }); } finally { managedLeaveRequestSubmitting = false; } }
  function openManagedLeaveReject(request) { rejectingManagedLeaveRequest = request; managedLeaveRejectForm.reset(); managedLeaveRejectMessage.classList.add('hidden'); managedLeaveRejectModal.classList.remove('hidden'); managedLeaveRejectModal.classList.add('flex'); }
  function closeManagedLeaveReject(force) { if (managedLeaveRequestSubmitting && !force) return; managedLeaveRejectModal.classList.add('hidden'); managedLeaveRejectModal.classList.remove('flex'); rejectingManagedLeaveRequest = null; managedLeaveRejectForm.reset(); }
  async function submitManagedLeaveReject(event) { event.preventDefault(); if (managedLeaveRequestSubmitting || !rejectingManagedLeaveRequest || !managedCommunityForLeaveRequests) return; managedLeaveRequestSubmitting = true; managedLeaveRejectSubmit.disabled = true; managedLeaveRejectSubmit.textContent = '반려 중...'; try { const { error } = await window.supabaseClient.rpc('decide_community_leave_request', { p_request_id: getManagedLeaveRequestField(rejectingManagedLeaveRequest, ['request_id', 'id']), p_decision: 'reject', p_decision_note: managedLeaveRejectNote.value.trim() || null }); if (error) throw error; closeManagedLeaveReject(true); await refreshAfterManagedLeaveDecision('탈퇴신청을 반려했습니다.'); } catch (error) { logSupabaseError('decide_community_leave_request member reject RPC', error); managedLeaveRejectMessage.textContent = getCommunityLeaveMessage(managedCommunityForLeaveRequests.type, error); managedLeaveRejectMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'; } finally { managedLeaveRequestSubmitting = false; managedLeaveRejectSubmit.disabled = false; managedLeaveRejectSubmit.textContent = '반려'; } }

  function showCommitteeMessage(text, type) {
    committeeMessage.textContent = text;
    committeeMessage.className = type === 'success'
      ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700'
      : type === 'info'
        ? 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700'
        : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function formatCommitteeDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(date).replace(/\. /g, '.').replace(/\.$/, '');
  }

  function formatCommitteeOperationPeriod(committee) {
    const startDate = committee.operation_start_date;
    const endDate = committee.operation_end_date;
    if (!startDate && !endDate) return '-';
    if (!startDate) return `~ ${formatCommitteeDate(endDate)}`;
    return `${formatCommitteeDate(startDate)} ~${endDate ? ` ${formatCommitteeDate(endDate)}` : ''}`;
  }

  function getMyCommitteeStatus(committee) {
    if (committee.is_current_member === true) {
      const role = String(committee.my_membership_role || '').toLowerCase();
      const roleLabel = role === 'leader'
        ? '위원장'
        : role === 'co_manager'
          ? '공동운영자'
          : '소속 중';
      const positionTitle = committee.my_position_title || '';
      const baseLabel = positionTitle && positionTitle !== roleLabel ? `${roleLabel} · ${positionTitle}` : roleLabel;
      return {
        label: committee.has_pending_leave_request === true ? `${baseLabel} · 탈퇴 승인 대기` : baseLabel,
        style: 'bg-green-50 text-green-700'
      };
    }
    if (committee.has_pending_request === true) {
      return { label: '가입 승인 대기', style: 'bg-amber-50 text-amber-700' };
    }
    if (committee.organization_status === 'active' && committee.active === true) {
      return { label: '가입 가능', style: 'bg-blue-50 text-[#0066CC]' };
    }
    if (committee.organization_status === 'inactive') {
      return { label: '현재 가입 불가', style: 'bg-gray-100 text-gray-600' };
    }
    if (committee.organization_status === 'expired') {
      return { label: '운영기간 종료', style: 'bg-gray-100 text-gray-600' };
    }
    return { label: '현재 가입 불가', style: 'bg-gray-100 text-gray-600' };
  }

  function canRequestCommitteeJoin(committee) {
    return committee.organization_status === 'active'
      && committee.active === true
      && committee.is_current_member !== true
      && committee.has_pending_request !== true;
  }

  function canManageCommitteeRequests(committee) {
    const role = String(committee.my_membership_role || '').toLowerCase();
    return committee.is_current_member === true && (role === 'leader' || role === 'co_manager');
  }

  function isMyCommunityActivity(item) {
    return isRpcTrue(item.is_current_member) || isRpcTrue(item.has_pending_request) || isRpcTrue(item.has_pending_leave_request);
  }

  function getVisibleCommittees() {
    if (dashboardView === 'activity') return availableCommittees.filter(isMyCommunityActivity);
    if (dashboardView === 'participate') return participateShowAll ? availableCommittees : availableCommittees.filter(canRequestCommitteeJoin);
    return [];
  }

  function getVisibleSmallGroups() {
    if (dashboardView === 'activity') return availableSmallGroups.filter(isMyCommunityActivity);
    if (dashboardView === 'participate') return participateShowAll ? availableSmallGroups : availableSmallGroups.filter(canRequestSmallGroupJoin);
    return [];
  }

  function renderDashboardHome() {
    dashboardHomeMemberStatus.textContent = document.querySelector('#profile-member-type').textContent || '-';
    dashboardHomeDivision.textContent = currentDivisionName || '-';
    dashboardActivityDivision.textContent = currentDivisionName || '-';
    const organizationName = document.querySelector('#organization-name').textContent;
    const organizationStatus = document.querySelector('#organization-member-status').textContent;
    dashboardHomeOrganizationSummary.classList.toggle('hidden', !organizationName || organizationName === '-');
    dashboardHomeOrganizationStatus.textContent = organizationName && organizationName !== '-' ? `${organizationName} · ${organizationStatus || '-'}` : '-';
    dashboardHomeCurrentActivities.replaceChildren();
    dashboardHomePendingList.replaceChildren();
    const current = [];
    const pending = [];
    availableCommittees.forEach(function(item) {
      const name = item.committee_name || '-';
      if (isRpcTrue(item.is_current_member)) current.push(`${name} · ${getCommunityRoleLabel('committee', item)}`);
      else if (isRpcTrue(item.has_pending_request)) pending.push(`${name} · 가입 승인 대기`);
      if (isRpcTrue(item.has_pending_leave_request)) pending.push(`${name} · 탈퇴 승인 대기`);
    });
    availableSmallGroups.forEach(function(item) {
      const name = item.small_group_name || '-';
      if (isRpcTrue(item.is_current_member)) current.push(`${name} · ${getCommunityRoleLabel('small_group', item)}`);
      else if (isRpcTrue(item.has_pending_request)) pending.push(`${name} · 가입 승인 대기`);
      if (isRpcTrue(item.has_pending_leave_request)) pending.push(`${name} · 탈퇴 승인 대기`);
    });
    if (!current.length) { const empty = document.createElement('p'); empty.className = 'text-sm text-gray-500'; empty.textContent = '현재 참여 중인 위원회·소모임이 없습니다.'; dashboardHomeCurrentActivities.appendChild(empty); }
    else current.forEach(function(text) { const item = document.createElement('p'); item.textContent = text; dashboardHomeCurrentActivities.appendChild(item); });
    dashboardHomePendingPanel.classList.toggle('hidden', !pending.length);
    pending.forEach(function(text) { const item = document.createElement('p'); item.textContent = text; dashboardHomePendingList.appendChild(item); });
  }

  function setCommunitySectionCopy(type) {
    const isCommittee = type === 'committee';
    const title = document.querySelector(isCommittee ? '#member-committee-title' : '#member-small-group-title');
    const section = isCommittee ? dashboardCommitteeSection : dashboardSmallGroupSection;
    const empty = isCommittee ? committeeEmpty : smallGroupEmpty;
    if (dashboardView === 'activity') {
      title.textContent = isCommittee ? '나의 위원회' : '나의 소모임';
      section.querySelector('p.text-gray-500').textContent = isCommittee ? '현재 참여하거나 신청 중인 위원회입니다.' : '현재 참여하거나 신청 중인 소모임입니다.';
      empty.textContent = isCommittee ? '현재 참여 중이거나 신청 중인 위원회가 없습니다.' : '현재 참여 중이거나 신청 중인 소모임이 없습니다.';
    } else {
      title.textContent = isCommittee ? '위원회 둘러보기' : '소모임 둘러보기';
      section.querySelector('p.text-gray-500').textContent = participateShowAll ? '전체 조직의 현재 상태를 확인할 수 있습니다.' : '새로 참여할 수 있는 조직을 살펴보세요.';
      empty.textContent = isCommittee ? '현재 가입 가능한 위원회가 없습니다.' : '현재 가입 가능한 소모임이 없습니다.';
    }
  }

  function addActivityBrowseButton(emptyElement, type) {
    if (dashboardView !== 'activity') return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'mt-3 block rounded-lg border border-[#0066CC] px-3 py-2 text-xs font-semibold text-[#0066CC] hover:bg-blue-50';
    button.textContent = type === 'committee' ? '위원회 둘러보기' : '소모임 둘러보기';
    button.addEventListener('click', function() { participateType = type; setDashboardView('participate'); });
    emptyElement.appendChild(button);
  }

  async function setDashboardView(nextView, options) {
    dashboardView = nextView;
    if (options && options.participateType) participateType = options.participateType;
    dashboardHomePanel.classList.toggle('hidden', nextView !== 'home');
    dashboardActivityIntro.classList.toggle('hidden', nextView !== 'activity');
    dashboardParticipateIntro.classList.toggle('hidden', nextView !== 'participate');
    dashboardProfileOverview.classList.toggle('hidden', nextView !== 'profile');
    dashboardDuesSection.classList.toggle('hidden', nextView !== 'dues');
    dashboardOrganizationManagement.classList.toggle('hidden', nextView !== 'profile' || dashboardOrganizationManagement.dataset.available !== 'true');
    dashboardOrganizationSignup.classList.toggle('hidden', nextView !== 'profile' || dashboardOrganizationSignup.dataset.available !== 'true');
    dashboardHistorySection.classList.toggle('hidden', nextView !== 'history');
    dashboardCommitteeSection.classList.toggle('hidden', !((nextView === 'activity') || (nextView === 'participate' && participateType === 'committee')));
    dashboardSmallGroupSection.classList.toggle('hidden', !((nextView === 'activity') || (nextView === 'participate' && participateType === 'small_group')));
    dashboardNav.querySelectorAll('[data-dashboard-view]').forEach(function(button) { button.className = button.dataset.dashboardView === nextView ? 'shrink-0 rounded-lg bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white' : 'shrink-0 rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100'; });
    dashboardParticipateCommittee.className = participateType === 'committee' ? 'rounded-lg bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white' : 'rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100';
    dashboardParticipateSmallGroup.className = participateType === 'small_group' ? 'rounded-lg bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white' : 'rounded-lg px-4 py-2 text-sm font-semibold text-gray-600 hover:bg-gray-100';
    dashboardParticipateAll.textContent = participateShowAll ? '가입 가능만 보기' : '전체 보기';
    renderDashboardHome();
    if (nextView === 'activity' || nextView === 'participate') { setCommunitySectionCopy('committee'); setCommunitySectionCopy('small_group'); renderAvailableCommittees(); renderAvailableSmallGroups(); }
    if (nextView === 'history' && !communityHistoryLoaded) { await loadCommunityHistory(); communityHistoryLoaded = true; }
  }

  function renderAvailableCommittees() {
    committeeList.replaceChildren();
    const visibleCommittees = getVisibleCommittees();
    if (visibleCommittees.length === 0) {
      addActivityBrowseButton(committeeEmpty, 'committee');
      committeeEmpty.classList.remove('hidden');
      return;
    }
    committeeEmpty.classList.add('hidden');
    visibleCommittees.forEach(function(committee) {
      const card = document.createElement('article');
      card.className = 'rounded-xl border border-gray-200 bg-white p-5';
      const header = document.createElement('div');
      header.className = 'flex flex-wrap items-start justify-between gap-3';
      const headingWrap = document.createElement('div');
      const heading = document.createElement('h3');
      heading.className = 'text-lg font-semibold text-gray-900';
      heading.textContent = committee.committee_name || '-';
      const description = document.createElement('p');
      description.className = 'mt-2 text-sm leading-6 text-gray-600';
      description.textContent = committee.description || '등록된 설명이 없습니다.';
      headingWrap.append(heading, description);
      const status = getMyCommitteeStatus(committee);
      const statusBadge = document.createElement('span');
      statusBadge.className = `rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`;
      statusBadge.textContent = status.label;
      header.append(headingWrap, statusBadge);

      const details = document.createElement('dl');
      details.className = 'mt-5 divide-y divide-gray-100 text-sm';
      [
        ['현재 위원 수', `${Number(committee.current_member_count || 0).toLocaleString('ko-KR')}명`],
        ['운영기간', formatCommitteeOperationPeriod(committee)],
        ['나의 상태', status.label]
      ].forEach(function(item) {
        const row = document.createElement('div');
        row.className = 'flex justify-between gap-4 py-2.5';
        const label = document.createElement('dt');
        label.className = 'text-gray-500';
        label.textContent = item[0];
        const value = document.createElement('dd');
        value.className = 'text-right font-medium text-gray-800';
        value.textContent = item[1];
        row.append(label, value);
        details.appendChild(row);
      });
      card.append(header, details);

      const actions = document.createElement('div');
      actions.className = 'mt-5 flex flex-wrap justify-end gap-2';
      if (canRequestCommitteeJoin(committee)) {
        const requestButton = document.createElement('button');
        requestButton.type = 'button';
        requestButton.dataset.committeeAction = 'request-join';
        requestButton.dataset.organizationId = String(committee.organization_id);
        requestButton.className = 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] transition hover:bg-blue-50';
        requestButton.textContent = '가입 신청';
        actions.appendChild(requestButton);
      } else if (committee.has_pending_request === true
        && committee.pending_request_id
        && committee.is_current_member !== true) {
        const cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.dataset.committeeAction = 'cancel-join-request';
        cancelButton.dataset.requestId = String(committee.pending_request_id);
        cancelButton.className = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50';
        cancelButton.textContent = '신청 취소';
        actions.appendChild(cancelButton);
      }
      if (committee.is_current_member === true) {
        const role = String(committee.my_membership_role || '').toLowerCase();
        if (committee.has_pending_leave_request === true && committee.pending_leave_request_id) {
          const cancelLeave = document.createElement('button');
          cancelLeave.type = 'button'; cancelLeave.dataset.committeeAction = 'cancel-leave-request'; cancelLeave.dataset.requestId = String(committee.pending_leave_request_id);
          cancelLeave.className = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50'; cancelLeave.textContent = '탈퇴신청 취소'; actions.appendChild(cancelLeave);
        } else if (role === 'leader') {
          const notice = document.createElement('span'); notice.className = 'self-center text-sm text-gray-500'; notice.textContent = '위원장 변경 후 탈퇴 가능'; actions.appendChild(notice);
        } else {
          const leave = document.createElement('button'); leave.type = 'button'; leave.dataset.committeeAction = 'request-leave'; leave.dataset.organizationId = String(committee.organization_id);
          leave.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50'; leave.textContent = '탈퇴 신청'; actions.appendChild(leave);
        }
      }
      if (canManageCommitteeRequests(committee)) {
        const manageButton = document.createElement('button');
        manageButton.type = 'button';
        manageButton.dataset.committeeAction = 'manage-join-requests';
        manageButton.dataset.organizationId = String(committee.organization_id);
        manageButton.className = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:border-[#0066CC] hover:bg-blue-50 hover:text-[#0066CC]';
        manageButton.textContent = '가입신청 관리';
        actions.appendChild(manageButton);
        const leaveManageButton = document.createElement('button');
        leaveManageButton.type = 'button';
        leaveManageButton.dataset.committeeAction = 'manage-leave-requests';
        leaveManageButton.dataset.organizationId = String(committee.organization_id);
        leaveManageButton.className = 'rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50';
        leaveManageButton.textContent = '탈퇴신청 관리';
        actions.appendChild(leaveManageButton);
      }
      if (actions.childElementCount > 0) card.appendChild(actions);
      committeeList.appendChild(card);
    });
  }

  async function loadAvailableCommittees() {
    committeeMessage.classList.add('hidden');
    committeeEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_my_available_committees');
      if (error) throw error;
      availableCommittees = Array.isArray(data) ? data : [];
      renderAvailableCommittees();
      renderDashboardHome();
      return true;
    } catch (error) {
      logSupabaseError('get_my_available_committees RPC', error);
      availableCommittees = [];
      committeeList.replaceChildren();
      renderDashboardHome();
      committeeEmpty.classList.add('hidden');
      showCommitteeMessage('위원회 목록을 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
      return false;
    }
  }

  function getCommitteeRequestUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Profile not found')) return '회원 정보를 찾을 수 없습니다.';
    if (message.includes('Organization is not joinable through this flow')) return '현재 가입신청할 수 없는 조직입니다.';
    if (message.includes('Organization is not accepting join requests')) return '현재 이 위원회는 가입신청을 받고 있지 않습니다.';
    if (message.includes('Already a current organization member')) return '이미 이 위원회에 소속되어 있습니다.';
    if (message.includes('Pending join request already exists')) return '이미 가입 승인 대기 중입니다.';
    if (message.includes('Authentication required')) return '로그인이 필요합니다.';
    if (message.includes('Organization not found')) return '위원회를 찾을 수 없습니다.';
    return '가입신청 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getCommitteeRequestCancelUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Join request not found')) return '가입신청을 찾을 수 없습니다.';
    if (message.includes('Join request does not belong to current user')) return '본인의 가입신청만 취소할 수 있습니다.';
    if (message.includes('Join request is not pending')) return '이미 처리된 가입신청입니다.';
    if (message.includes('Profile not found')) return '회원 정보를 찾을 수 없습니다.';
    if (message.includes('Authentication required')) return '로그인이 필요합니다.';
    return '가입신청 취소 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function showCommitteeRequestMessage(text, type) {
    committeeRequestMessage.textContent = text;
    committeeRequestMessage.className = type === 'error'
      ? 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';
  }

  function openCommitteeRequestModal(committee) {
    selectedCommitteeForRequest = committee;
    committeeRequestName.textContent = committee.committee_name || '-';
    committeeRequestDescription.textContent = committee.description || '등록된 설명이 없습니다.';
    committeeRequestMessageInput.value = '';
    committeeRequestMessage.classList.add('hidden');
    committeeRequestModal.classList.remove('hidden');
    committeeRequestModal.classList.add('flex');
    committeeRequestMessageInput.focus();
  }

  function closeCommitteeRequestModal() {
    if (committeeRequestSubmitting) return;
    committeeRequestModal.classList.add('hidden');
    committeeRequestModal.classList.remove('flex');
    selectedCommitteeForRequest = null;
    committeeRequestForm.reset();
  }

  async function submitCommitteeJoinRequest(event) {
    event.preventDefault();
    if (committeeRequestSubmitting || !selectedCommitteeForRequest) return;
    committeeRequestSubmitting = true;
    committeeRequestSubmit.disabled = true;
    committeeRequestClose.disabled = true;
    committeeRequestCancel.disabled = true;
    committeeRequestSubmit.textContent = '신청 중...';
    committeeRequestMessage.classList.add('hidden');
    try {
      const { error } = await window.supabaseClient.rpc('request_join_community_organization', {
        p_organization_id: selectedCommitteeForRequest.organization_id,
        p_request_message: committeeRequestMessageInput.value.trim() || null
      });
      if (error) throw error;
      committeeRequestModal.classList.add('hidden');
      committeeRequestModal.classList.remove('flex');
      selectedCommitteeForRequest = null;
      committeeRequestForm.reset();
      await loadAvailableCommittees();
      showCommitteeMessage('위원회 가입신청이 접수되었습니다.', 'success');
    } catch (error) {
      logSupabaseError('request_join_community_organization RPC', error);
      showCommitteeRequestMessage(getCommitteeRequestUserMessage(error), 'error');
    } finally {
      committeeRequestSubmitting = false;
      committeeRequestSubmit.disabled = false;
      committeeRequestClose.disabled = false;
      committeeRequestCancel.disabled = false;
      committeeRequestSubmit.textContent = '신청하기';
    }
  }

  async function cancelCommitteeJoinRequest(button) {
    const requestId = button.dataset.requestId;
    if (!requestId) return;
    if (!window.confirm('이 위원회의 가입신청을 취소하시겠습니까?')) return;

    button.disabled = true;
    button.textContent = '취소 중...';
    try {
      const { error } = await window.supabaseClient.rpc('cancel_my_community_join_request', {
        p_request_id: requestId
      });
      if (error) throw error;
      await loadAvailableCommittees();
      showCommitteeMessage('가입신청이 취소되었습니다.', 'success');
    } catch (error) {
      logSupabaseError('cancel_my_community_join_request RPC', error);
      showCommitteeMessage(getCommitteeRequestCancelUserMessage(error), 'error');
      button.disabled = false;
      button.textContent = '신청 취소';
    }
  }

  function getManageJoinRequestUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Join request not found')) return '가입신청을 찾을 수 없습니다.';
    if (message.includes('Join request is not pending')) return '이미 처리된 가입신청입니다.';
    if (message.includes('Organization is not a committee')) return '위원회 가입신청이 아닙니다.';
    if (message.includes('Organization is not accepting new members')) return '현재 상태에서는 신규 가입을 승인할 수 없습니다.';
    if (message.includes('Closed organization cannot process join requests')) return '폐지된 위원회에서는 가입신청을 처리할 수 없습니다.';
    if (message.includes('Organization management permission required')) return '가입신청을 처리할 권한이 없습니다.';
    if (message.includes('Invalid decision')) return '처리할 수 없는 요청입니다.';
    if (message.includes('Organization not found')) return '위원회를 찾을 수 없습니다.';
    return '가입신청 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function showManageJoinRequestMessage(text, type) {
    committeeRequestsMessage.textContent = text;
    committeeRequestsMessage.className = type === 'success'
      ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700'
      : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function getRequestField(request, fieldNames) {
    for (const fieldName of fieldNames) {
      if (request[fieldName] != null && request[fieldName] !== '') return request[fieldName];
    }
    return null;
  }

  function showSmallGroupMessage(text, type) {
    smallGroupMessage.textContent = text;
    smallGroupMessage.className = type === 'success'
      ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700'
      : type === 'info'
        ? 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700'
        : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function formatSmallGroupOperationPeriod(group) {
    if (!group.operation_start_date || !group.operation_end_date) return '-';
    return `${formatCommitteeDate(group.operation_start_date)} ~ ${formatCommitteeDate(group.operation_end_date)}`;
  }

  function isSmallGroupPeriodValid(group) {
    const endDate = group.operation_end_date;
    if (!endDate) return false;
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const end = new Date(`${endDate}T00:00:00`);
    return !Number.isNaN(end.getTime()) && end >= today;
  }

  function isRpcTrue(value) {
    return value === true || value === 'true' || value === 1 || value === '1';
  }

  function getMySmallGroupStatus(group) {
    if (isRpcTrue(group.is_current_member)) {
      const role = String(group.my_membership_role || '').toLowerCase();
      const label = role === 'leader' ? '리더' : role === 'co_manager' ? '공동운영자' : '소속 중';
      const position = group.my_position_title || '';
      const baseLabel = position && position !== label ? `${label} · ${position}` : label;
      return { label: isRpcTrue(group.has_pending_leave_request) ? `${baseLabel} · 탈퇴 승인 대기` : baseLabel, style: 'bg-green-50 text-green-700' };
    }
    if (isRpcTrue(group.has_pending_request)) return { label: '가입 승인 대기', style: 'bg-amber-50 text-amber-700' };
    if (group.organization_status === 'expired' || !isSmallGroupPeriodValid(group)) return { label: '운영기간 종료', style: 'bg-gray-100 text-gray-600' };
    if (group.organization_status === 'active' && isRpcTrue(group.active)) return { label: '가입 가능', style: 'bg-blue-50 text-[#0066CC]' };
    return { label: '현재 가입 불가', style: 'bg-gray-100 text-gray-600' };
  }

  function canRequestSmallGroupJoin(group) {
    return group.organization_status === 'active' && isRpcTrue(group.active) && isSmallGroupPeriodValid(group)
      && !isRpcTrue(group.is_current_member) && !isRpcTrue(group.has_pending_request);
  }

  function renderAvailableSmallGroups() {
    smallGroupList.replaceChildren();
    const visibleSmallGroups = getVisibleSmallGroups();
    if (visibleSmallGroups.length === 0) { addActivityBrowseButton(smallGroupEmpty, 'small_group'); smallGroupEmpty.classList.remove('hidden'); return; }
    smallGroupEmpty.classList.add('hidden');
    visibleSmallGroups.forEach(function(group) {
      const card = document.createElement('article'); card.className = 'rounded-xl border border-gray-200 bg-white p-5';
      const header = document.createElement('div'); header.className = 'flex flex-wrap items-start justify-between gap-3';
      const headingWrap = document.createElement('div'); const heading = document.createElement('h3'); heading.className = 'text-lg font-semibold text-gray-900'; heading.textContent = group.small_group_name || '-';
      const description = document.createElement('p'); description.className = 'mt-2 text-sm leading-6 text-gray-600'; description.textContent = group.description || '등록된 설명이 없습니다.'; headingWrap.append(heading, description);
      const status = getMySmallGroupStatus(group); const badge = document.createElement('span'); badge.className = `rounded-full px-2.5 py-1 text-xs font-semibold ${status.style}`; badge.textContent = status.label; header.append(headingWrap, badge);
      const details = document.createElement('dl'); details.className = 'mt-5 divide-y divide-gray-100 text-sm';
      [['현재 회원 수', `${Number(group.current_member_count || 0).toLocaleString('ko-KR')}명`], ['운영기간', formatSmallGroupOperationPeriod(group)], ['나의 상태', status.label]].forEach(function(item) { const row = document.createElement('div'); row.className = 'flex justify-between gap-4 py-2.5'; const label = document.createElement('dt'); label.className = 'text-gray-500'; label.textContent = item[0]; const value = document.createElement('dd'); value.className = 'text-right font-medium text-gray-800'; value.textContent = item[1]; row.append(label, value); details.appendChild(row); });
      card.append(header, details);
      const actions = document.createElement('div'); actions.className = 'mt-5 flex flex-wrap gap-2';
      if (canRequestSmallGroupJoin(group)) { const request = document.createElement('button'); request.type = 'button'; request.dataset.smallGroupAction = 'request-join'; request.dataset.organizationId = String(group.organization_id); request.className = 'rounded-lg bg-[#0066CC] px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700'; request.textContent = '가입 신청'; actions.appendChild(request); }
      if (isRpcTrue(group.has_pending_request) && group.pending_request_id && !isRpcTrue(group.is_current_member)) { const cancel = document.createElement('button'); cancel.type = 'button'; cancel.dataset.smallGroupAction = 'cancel-join-request'; cancel.dataset.requestId = String(group.pending_request_id); cancel.className = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50'; cancel.textContent = '신청 취소'; actions.appendChild(cancel); }
      const role = String(group.my_membership_role || '').toLowerCase();
      if (isRpcTrue(group.is_current_member) && (role === 'leader' || role === 'co_manager')) { const manage = document.createElement('button'); manage.type = 'button'; manage.dataset.smallGroupAction = 'manage-join-requests'; manage.dataset.organizationId = String(group.organization_id); manage.className = 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-blue-50'; manage.textContent = '가입신청 관리'; actions.appendChild(manage); const leaveManage = document.createElement('button'); leaveManage.type = 'button'; leaveManage.dataset.smallGroupAction = 'manage-leave-requests'; leaveManage.dataset.organizationId = String(group.organization_id); leaveManage.className = 'rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50'; leaveManage.textContent = '탈퇴신청 관리'; actions.appendChild(leaveManage); }
      if (isRpcTrue(group.is_current_member)) {
        if (isRpcTrue(group.has_pending_leave_request) && group.pending_leave_request_id) { const cancelLeave = document.createElement('button'); cancelLeave.type = 'button'; cancelLeave.dataset.smallGroupAction = 'cancel-leave-request'; cancelLeave.dataset.requestId = String(group.pending_leave_request_id); cancelLeave.className = 'rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-50'; cancelLeave.textContent = '탈퇴신청 취소'; actions.appendChild(cancelLeave); }
        else if (role === 'leader') { const notice = document.createElement('span'); notice.className = 'self-center text-sm text-gray-500'; notice.textContent = '리더 변경 후 탈퇴 가능'; actions.appendChild(notice); }
        else { const leave = document.createElement('button'); leave.type = 'button'; leave.dataset.smallGroupAction = 'request-leave'; leave.dataset.organizationId = String(group.organization_id); leave.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50'; leave.textContent = '탈퇴 신청'; actions.appendChild(leave); }
      }
      if (actions.childElementCount) card.appendChild(actions); smallGroupList.appendChild(card);
    });
  }

  async function loadAvailableSmallGroups() {
    try { const { data, error } = await window.supabaseClient.rpc('get_my_available_small_groups'); if (error) throw error; availableSmallGroups = Array.isArray(data) ? data : []; renderAvailableSmallGroups(); renderDashboardHome(); smallGroupMessage.classList.add('hidden'); }
    catch (error) { logSupabaseError('get_my_available_small_groups RPC', error); availableSmallGroups = []; renderAvailableSmallGroups(); renderDashboardHome(); showSmallGroupMessage('소모임 목록을 불러오지 못했습니다. 다시 시도해 주세요.', 'error'); }
  }

  function getSmallGroupRequestUserMessage(error) {
    const message = String(error && error.message || '');
    if (message.includes('Profile not found')) return '회원 정보를 찾을 수 없습니다.';
    if (message.includes('Organization not found')) return '소모임을 찾을 수 없습니다.';
    if (message.includes('Organization is not joinable through this flow')) return '현재 가입신청할 수 없는 조직입니다.';
    if (message.includes('Organization is not accepting join requests')) return '현재 이 소모임은 가입신청을 받고 있지 않습니다.';
    if (message.includes('Small group operation period has ended')) return '운영기간이 종료된 소모임입니다.';
    if (message.includes('Already a current organization member')) return '이미 이 소모임에 소속되어 있습니다.';
    if (message.includes('Pending join request already exists')) return '이미 가입 승인 대기 중입니다.';
    if (message.includes('Join request not found')) return '가입신청을 찾을 수 없습니다.';
    if (message.includes('Join request does not belong to current user')) return '본인의 가입신청만 취소할 수 있습니다.';
    if (message.includes('Join request is not pending')) return '이미 처리된 가입신청입니다.';
    return '소모임 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function showSmallGroupRequestMessage(text, type) { smallGroupRequestMessage.textContent = text; smallGroupRequestMessage.className = type === 'error' ? 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700' : 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-700'; }
  function openSmallGroupRequestModal(group) { selectedSmallGroupForRequest = group; smallGroupRequestName.textContent = group.small_group_name || '-'; smallGroupRequestDescription.textContent = group.description || '등록된 설명이 없습니다.'; smallGroupRequestPeriod.textContent = `운영기간: ${formatSmallGroupOperationPeriod(group)}`; smallGroupRequestForm.reset(); smallGroupRequestMessage.classList.add('hidden'); smallGroupRequestModal.classList.remove('hidden'); smallGroupRequestModal.classList.add('flex'); }
  function closeSmallGroupRequestModal(force) { if (smallGroupRequestSubmitting && !force) return; smallGroupRequestModal.classList.add('hidden'); smallGroupRequestModal.classList.remove('flex'); selectedSmallGroupForRequest = null; smallGroupRequestForm.reset(); }
  async function submitSmallGroupJoinRequest(event) { event.preventDefault(); if (smallGroupRequestSubmitting || !selectedSmallGroupForRequest) return; smallGroupRequestSubmitting = true; smallGroupRequestSubmit.disabled = true; smallGroupRequestSubmit.textContent = '신청 중...'; try { const { error } = await window.supabaseClient.rpc('request_join_community_organization', { p_organization_id: selectedSmallGroupForRequest.organization_id, p_request_message: smallGroupRequestMessageInput.value.trim() || null }); if (error) throw error; closeSmallGroupRequestModal(true); await loadAvailableSmallGroups(); showSmallGroupMessage('소모임 가입신청이 접수되었습니다.', 'success'); } catch (error) { logSupabaseError('request_join_community_organization small group RPC', error); showSmallGroupRequestMessage(getSmallGroupRequestUserMessage(error), 'error'); } finally { smallGroupRequestSubmitting = false; smallGroupRequestSubmit.disabled = false; smallGroupRequestSubmit.textContent = '신청하기'; } }
  async function cancelSmallGroupJoinRequest(button) { if (!window.confirm('이 소모임의 가입신청을 취소하시겠습니까?')) return; button.disabled = true; const original = button.textContent; button.textContent = '취소 중...'; try { const { error } = await window.supabaseClient.rpc('cancel_my_community_join_request', { p_request_id: button.dataset.requestId }); if (error) throw error; await loadAvailableSmallGroups(); showSmallGroupMessage('가입신청이 취소되었습니다.', 'success'); } catch (error) { logSupabaseError('cancel_my_community_join_request small group RPC', error); showSmallGroupMessage(getSmallGroupRequestUserMessage(error), 'error'); button.disabled = false; button.textContent = original; } }

  function getSmallGroupManageRequestMessage(error) {
    const message = String(error && error.message || '');
    if (message.includes('Join request not found')) return '가입신청을 찾을 수 없습니다.';
    if (message.includes('Join request is not pending')) return '이미 처리된 가입신청입니다.';
    if (message.includes('Organization not found')) return '소모임을 찾을 수 없습니다.';
    if (message.includes('Organization does not support join requests')) return '가입신청을 처리할 수 없는 조직입니다.';
    if (message.includes('Organization is not accepting new members')) return '현재 상태에서는 신규 가입을 승인할 수 없습니다.';
    if (message.includes('Small group operation period has ended')) return '운영기간이 종료되어 신규 가입을 승인할 수 없습니다.';
    if (message.includes('Closed organization cannot process join requests')) return '폐지된 소모임에서는 가입신청을 처리할 수 없습니다.';
    if (message.includes('Organization management permission required')) return '가입신청을 처리할 권한이 없습니다.';
    if (message.includes('Invalid decision')) return '처리할 수 없는 요청입니다.';
    return '소모임 가입신청 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function showSmallGroupRequestsMessage(text, type) { smallGroupRequestsMessage.textContent = text; smallGroupRequestsMessage.className = type === 'success' ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700' : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'; }
  function getSmallGroupRequestField(request, names) { return getRequestField(request, names); }
  function canApproveSmallGroupRequests() { return managedSmallGroupForRequests && managedSmallGroupForRequests.organization_status === 'active' && managedSmallGroupForRequests.active === true && isSmallGroupPeriodValid(managedSmallGroupForRequests); }

  function renderManageableSmallGroupJoinRequests() {
    smallGroupRequestsList.replaceChildren();
    if (!manageableSmallGroupJoinRequests.length) { smallGroupRequestsTableWrap.classList.add('hidden'); smallGroupRequestsEmpty.classList.remove('hidden'); return; }
    smallGroupRequestsEmpty.classList.add('hidden'); smallGroupRequestsTableWrap.classList.remove('hidden'); const canApprove = canApproveSmallGroupRequests();
    manageableSmallGroupJoinRequests.forEach(function(request) {
      const row = document.createElement('tr'); const values = [getSmallGroupRequestField(request, ['member_number']) || '-', getSmallGroupRequestField(request, ['name', 'applicant_name']) || '-', getSmallGroupRequestField(request, ['email', 'applicant_email']) || '-', getSmallGroupRequestField(request, ['affiliation', 'applicant_affiliation']) || '-', getSmallGroupRequestField(request, ['request_message', 'message']) || '-', formatCommitteeRequestDate(getSmallGroupRequestField(request, ['requested_at', 'created_at', 'applied_at']))];
      values.forEach(function(value, index) { const cell = document.createElement('td'); cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-gray-900' : 'text-gray-700'}`; cell.textContent = value; row.appendChild(cell); });
      const actions = document.createElement('td'); actions.className = 'whitespace-nowrap px-3 py-3'; const requestId = String(getSmallGroupRequestField(request, ['request_id', 'id']) || '');
      if (canApprove) { const approve = document.createElement('button'); approve.type = 'button'; approve.dataset.smallGroupRequestAction = 'approve'; approve.dataset.requestId = requestId; approve.className = 'mr-2 rounded-lg border border-[#0066CC] px-3 py-1.5 text-xs font-semibold text-[#0066CC] hover:bg-blue-50 disabled:opacity-50'; approve.textContent = '승인'; actions.appendChild(approve); }
      const reject = document.createElement('button'); reject.type = 'button'; reject.dataset.smallGroupRequestAction = 'reject'; reject.dataset.requestId = requestId; reject.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50'; reject.textContent = '반려'; actions.appendChild(reject); row.appendChild(actions); smallGroupRequestsList.appendChild(row);
    });
  }

  async function loadManageableSmallGroupJoinRequests() {
    if (!managedSmallGroupForRequests) return;
    const { data, error } = await window.supabaseClient.rpc('get_manageable_community_join_requests', { p_organization_id: managedSmallGroupForRequests.organization_id });
    if (error) throw error; manageableSmallGroupJoinRequests = Array.isArray(data) ? data : []; renderManageableSmallGroupJoinRequests();
  }

  async function openSmallGroupJoinRequests(group) {
    const role = String(group.my_membership_role || '').toLowerCase(); if (!group.is_current_member || !['leader', 'co_manager'].includes(role)) return;
    managedSmallGroupForRequests = group; manageableSmallGroupJoinRequests = []; smallGroupRequestsName.textContent = group.small_group_name || '-'; smallGroupRequestsPeriod.textContent = `운영기간: ${formatSmallGroupOperationPeriod(group)}`; smallGroupRequestsRole.textContent = `내 역할: ${role === 'leader' ? '리더' : '공동운영자'}`;
    const valid = canApproveSmallGroupRequests(); smallGroupRequestsStatusNotice.classList.toggle('hidden', valid); if (!valid) smallGroupRequestsStatusNotice.textContent = group.organization_status === 'inactive' ? '현재 비활성 상태이므로 신규 가입을 승인할 수 없습니다.' : '운영기간이 종료되어 신규 가입을 승인할 수 없습니다.';
    smallGroupRequestsMessage.classList.add('hidden'); smallGroupRequestsModal.classList.remove('hidden'); smallGroupRequestsModal.classList.add('flex');
    try { await loadManageableSmallGroupJoinRequests(); } catch (error) { logSupabaseError('get_manageable_community_join_requests small group RPC', error); showSmallGroupRequestsMessage(getSmallGroupManageRequestMessage(error), 'error'); }
  }

  function closeSmallGroupJoinRequests() { if (smallGroupRequestDecisionSubmitting) return; smallGroupRequestsModal.classList.add('hidden'); smallGroupRequestsModal.classList.remove('flex'); managedSmallGroupForRequests = null; manageableSmallGroupJoinRequests = []; }
  function getSmallGroupManagedRequest(id) { return manageableSmallGroupJoinRequests.find(function(item) { return String(getSmallGroupRequestField(item, ['request_id', 'id'])) === String(id); }); }
  async function refreshAfterSmallGroupDecision(message) { await loadManageableSmallGroupJoinRequests(); await loadAvailableSmallGroups(); showSmallGroupRequestsMessage(message, 'success'); }
  async function approveSmallGroupJoinRequest(button) {
    const request = getSmallGroupManagedRequest(button.dataset.requestId); if (!request || !window.confirm(`[${getSmallGroupRequestField(request, ['name', 'applicant_name']) || '회원'}] 회원의 소모임 가입을 승인하시겠습니까?`)) return;
    const buttons = button.closest('td').querySelectorAll('button'); buttons.forEach(function(item) { item.disabled = true; }); smallGroupRequestDecisionSubmitting = true;
    try { const { error } = await window.supabaseClient.rpc('decide_community_join_request', { p_request_id: button.dataset.requestId, p_decision: 'approve', p_decision_note: null }); if (error) throw error; await refreshAfterSmallGroupDecision('가입신청을 승인했습니다.'); }
    catch (error) { logSupabaseError('decide_community_join_request small group approve RPC', error); showSmallGroupRequestsMessage(getSmallGroupManageRequestMessage(error), 'error'); buttons.forEach(function(item) { item.disabled = false; }); }
    finally { smallGroupRequestDecisionSubmitting = false; }
  }
  function openSmallGroupRejectRequest(request) { rejectingSmallGroupJoinRequest = request; smallGroupRejectForm.reset(); smallGroupRejectMessage.classList.add('hidden'); smallGroupRejectModal.classList.remove('hidden'); smallGroupRejectModal.classList.add('flex'); }
  function closeSmallGroupRejectRequest(force) { if (smallGroupRequestDecisionSubmitting && !force) return; smallGroupRejectModal.classList.add('hidden'); smallGroupRejectModal.classList.remove('flex'); rejectingSmallGroupJoinRequest = null; smallGroupRejectForm.reset(); }
  async function submitSmallGroupRejectRequest(event) { event.preventDefault(); if (smallGroupRequestDecisionSubmitting || !rejectingSmallGroupJoinRequest) return; smallGroupRequestDecisionSubmitting = true; smallGroupRejectSubmit.disabled = true; smallGroupRejectSubmit.textContent = '반려 중...'; try { const { error } = await window.supabaseClient.rpc('decide_community_join_request', { p_request_id: getSmallGroupRequestField(rejectingSmallGroupJoinRequest, ['request_id', 'id']), p_decision: 'reject', p_decision_note: smallGroupRejectNote.value.trim() || null }); if (error) throw error; closeSmallGroupRejectRequest(true); await refreshAfterSmallGroupDecision('가입신청을 반려했습니다.'); } catch (error) { logSupabaseError('decide_community_join_request small group reject RPC', error); smallGroupRejectMessage.textContent = getSmallGroupManageRequestMessage(error); smallGroupRejectMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'; } finally { smallGroupRequestDecisionSubmitting = false; smallGroupRejectSubmit.disabled = false; smallGroupRejectSubmit.textContent = '반려'; } }

  function formatCommitteeRequestDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return new Intl.DateTimeFormat('ko-KR', {
      dateStyle: 'short', timeStyle: 'short'
    }).format(date);
  }

  function renderManageableJoinRequests() {
    committeeRequestsList.replaceChildren();
    if (manageableJoinRequests.length === 0) {
      committeeRequestsTableWrap.classList.add('hidden');
      committeeRequestsEmpty.classList.remove('hidden');
      return;
    }
    committeeRequestsEmpty.classList.add('hidden');
    committeeRequestsTableWrap.classList.remove('hidden');
    const canApprove = managedCommitteeForRequests
      && managedCommitteeForRequests.organization_status === 'active'
      && managedCommitteeForRequests.active === true;
    manageableJoinRequests.forEach(function(request) {
      const row = document.createElement('tr');
      const values = [
        getRequestField(request, ['member_number']) || '-',
        getRequestField(request, ['name', 'applicant_name']) || '-',
        getRequestField(request, ['email', 'applicant_email']) || '-',
        getRequestField(request, ['affiliation', 'applicant_affiliation']) || '-',
        getRequestField(request, ['request_message', 'message']) || '-',
        formatCommitteeRequestDate(getRequestField(request, ['requested_at', 'created_at', 'applied_at']))
      ];
      values.forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-gray-900' : 'text-gray-700'}`;
        cell.textContent = value;
        row.appendChild(cell);
      });
      const actionCell = document.createElement('td');
      actionCell.className = 'whitespace-nowrap px-3 py-3';
      const requestId = String(getRequestField(request, ['request_id', 'id']) || '');
      if (canApprove) {
        const approveButton = document.createElement('button');
        approveButton.type = 'button';
        approveButton.dataset.managedRequestAction = 'approve';
        approveButton.dataset.requestId = requestId;
        approveButton.className = 'mr-2 rounded-lg border border-green-300 px-3 py-1.5 text-xs font-semibold text-green-700 hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-50';
        approveButton.textContent = '승인';
        actionCell.appendChild(approveButton);
      }
      const rejectButton = document.createElement('button');
      rejectButton.type = 'button';
      rejectButton.dataset.managedRequestAction = 'reject';
      rejectButton.dataset.requestId = requestId;
      rejectButton.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50';
      rejectButton.textContent = '반려';
      actionCell.appendChild(rejectButton);
      row.appendChild(actionCell);
      committeeRequestsList.appendChild(row);
    });
  }

  async function loadManageableJoinRequests() {
    if (!managedCommitteeForRequests) return;
    committeeRequestsTableWrap.classList.add('hidden');
    committeeRequestsEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_manageable_community_join_requests', {
        p_organization_id: managedCommitteeForRequests.organization_id
      });
      if (error) throw error;
      manageableJoinRequests = Array.isArray(data) ? data : [];
      renderManageableJoinRequests();
    } catch (error) {
      logSupabaseError('get_manageable_community_join_requests RPC', error);
      manageableJoinRequests = [];
      committeeRequestsList.replaceChildren();
      committeeRequestsTableWrap.classList.add('hidden');
      committeeRequestsEmpty.textContent = '가입신청을 불러오지 못했습니다. 다시 시도해 주세요.';
      committeeRequestsEmpty.classList.remove('hidden');
      showManageJoinRequestMessage(getManageJoinRequestUserMessage(error), 'error');
    }
  }

  function openManageableJoinRequests(committee) {
    if (!canManageCommitteeRequests(committee)) return;
    managedCommitteeForRequests = committee;
    manageableJoinRequests = [];
    committeeRequestsName.textContent = committee.committee_name || '-';
    committeeRequestsRole.textContent = String(committee.my_membership_role || '').toLowerCase() === 'leader'
      ? '내 역할: 위원장'
      : '내 역할: 공동운영자';
    const notice = committee.organization_status === 'inactive'
      ? '현재 비활성 상태이므로 신규 가입을 승인할 수 없습니다.'
      : committee.organization_status === 'expired'
        ? '운영기간이 종료되어 신규 가입을 승인할 수 없습니다.'
        : '';
    committeeRequestsStatusNotice.textContent = notice;
    committeeRequestsStatusNotice.classList.toggle('hidden', !notice);
    committeeRequestsList.replaceChildren();
    committeeRequestsTableWrap.classList.add('hidden');
    committeeRequestsEmpty.classList.add('hidden');
    committeeRequestsMessage.classList.add('hidden');
    committeeRequestsModal.classList.remove('hidden');
    committeeRequestsModal.classList.add('flex');
    loadManageableJoinRequests();
  }

  function closeManageableJoinRequestsModal() {
    if (committeeRequestDecisionSubmitting) return;
    committeeRequestsModal.classList.add('hidden');
    committeeRequestsModal.classList.remove('flex');
    managedCommitteeForRequests = null;
    manageableJoinRequests = [];
    committeeRequestsList.replaceChildren();
  }

  function getManagedJoinRequest(requestId) {
    return manageableJoinRequests.find(function(request) {
      return String(getRequestField(request, ['request_id', 'id'])) === String(requestId);
    }) || null;
  }

  async function refreshManagedJoinRequests(successMessage) {
    await loadManageableJoinRequests();
    await loadAvailableCommittees();
    showManageJoinRequestMessage(successMessage, 'success');
  }

  async function approveManagedJoinRequest(button) {
    const request = getManagedJoinRequest(button.dataset.requestId);
    if (!request) return;
    const name = getRequestField(request, ['name', 'applicant_name']) || '선택한';
    if (!window.confirm(`[${name}] 회원의 위원회 가입을 승인하시겠습니까?`)) return;
    const rowButtons = button.closest('tr').querySelectorAll('button');
    rowButtons.forEach(function(item) { item.disabled = true; });
    button.textContent = '승인 중...';
    try {
      const { error } = await window.supabaseClient.rpc('decide_community_join_request', {
        p_request_id: getRequestField(request, ['request_id', 'id']),
        p_decision: 'approve',
        p_decision_note: null
      });
      if (error) throw error;
      await refreshManagedJoinRequests('가입신청을 승인했습니다.');
    } catch (error) {
      logSupabaseError('decide_community_join_request approve RPC', error);
      showManageJoinRequestMessage(getManageJoinRequestUserMessage(error), 'error');
      rowButtons.forEach(function(item) { item.disabled = false; });
      button.textContent = '승인';
    }
  }

  function openManagedJoinRequestReject(request) {
    rejectingManagedJoinRequest = request;
    committeeRejectNote.value = '';
    committeeRejectMessage.classList.add('hidden');
    committeeRejectModal.classList.remove('hidden');
    committeeRejectModal.classList.add('flex');
    committeeRejectNote.focus();
  }

  function closeManagedJoinRequestRejectModal() {
    if (committeeRequestDecisionSubmitting) return;
    committeeRejectModal.classList.add('hidden');
    committeeRejectModal.classList.remove('flex');
    rejectingManagedJoinRequest = null;
    committeeRejectForm.reset();
  }

  async function submitManagedJoinRequestReject(event) {
    event.preventDefault();
    if (committeeRequestDecisionSubmitting || !rejectingManagedJoinRequest) return;
    committeeRequestDecisionSubmitting = true;
    committeeRejectSubmit.disabled = true;
    committeeRejectClose.disabled = true;
    committeeRejectCancel.disabled = true;
    committeeRejectSubmit.textContent = '처리 중...';
    try {
      const { error } = await window.supabaseClient.rpc('decide_community_join_request', {
        p_request_id: getRequestField(rejectingManagedJoinRequest, ['request_id', 'id']),
        p_decision: 'reject',
        p_decision_note: committeeRejectNote.value.trim() || null
      });
      if (error) throw error;
      committeeRejectModal.classList.add('hidden');
      committeeRejectModal.classList.remove('flex');
      rejectingManagedJoinRequest = null;
      committeeRejectForm.reset();
      await refreshManagedJoinRequests('가입신청을 반려했습니다.');
    } catch (error) {
      logSupabaseError('decide_community_join_request reject RPC', error);
      committeeRejectMessage.textContent = getManageJoinRequestUserMessage(error);
      committeeRejectMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700';
    } finally {
      committeeRequestDecisionSubmitting = false;
      committeeRejectSubmit.disabled = false;
      committeeRejectClose.disabled = false;
      committeeRejectCancel.disabled = false;
      committeeRejectSubmit.textContent = '반려';
    }
  }

  committeeList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-committee-action]');
    if (!button) return;
    if (button.dataset.committeeAction === 'request-join') {
      const committee = availableCommittees.find(function(item) {
        return String(item.organization_id) === button.dataset.organizationId;
      });
      if (committee && canRequestCommitteeJoin(committee)) openCommitteeRequestModal(committee);
    }
    if (button.dataset.committeeAction === 'cancel-join-request') cancelCommitteeJoinRequest(button);
    if (button.dataset.committeeAction === 'request-leave') {
      const committee = availableCommittees.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; });
      if (committee) openCommunityLeaveModal('committee', committee);
    }
    if (button.dataset.committeeAction === 'cancel-leave-request') {
      const committee = availableCommittees.find(function(item) { return String(item.pending_leave_request_id) === button.dataset.requestId; });
      if (committee) cancelCommunityLeaveRequest('committee', committee, button);
    }
    if (button.dataset.committeeAction === 'manage-join-requests') {
      const committee = availableCommittees.find(function(item) {
        return String(item.organization_id) === button.dataset.organizationId;
      });
      if (committee) openManageableJoinRequests(committee);
    }
    if (button.dataset.committeeAction === 'manage-leave-requests') { const committee = availableCommittees.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; }); if (committee) openManagedLeaveRequests('committee', committee); }
  });
  committeeRequestForm.addEventListener('submit', submitCommitteeJoinRequest);
  committeeRequestClose.addEventListener('click', closeCommitteeRequestModal);
  committeeRequestCancel.addEventListener('click', closeCommitteeRequestModal);
  committeeRequestModal.addEventListener('click', function(event) {
    if (event.target === committeeRequestModal) closeCommitteeRequestModal();
  });
  smallGroupList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-small-group-action]');
    if (!button) return;
    if (button.dataset.smallGroupAction === 'request-join') {
      const group = availableSmallGroups.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; });
      if (group && canRequestSmallGroupJoin(group)) openSmallGroupRequestModal(group);
    }
    if (button.dataset.smallGroupAction === 'cancel-join-request') cancelSmallGroupJoinRequest(button);
    if (button.dataset.smallGroupAction === 'request-leave') {
      const group = availableSmallGroups.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; });
      if (group) openCommunityLeaveModal('small_group', group);
    }
    if (button.dataset.smallGroupAction === 'cancel-leave-request') {
      const group = availableSmallGroups.find(function(item) { return String(item.pending_leave_request_id) === button.dataset.requestId; });
      if (group) cancelCommunityLeaveRequest('small_group', group, button);
    }
    if (button.dataset.smallGroupAction === 'manage-join-requests') {
      const group = availableSmallGroups.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; });
      if (group) openSmallGroupJoinRequests(group);
    }
    if (button.dataset.smallGroupAction === 'manage-leave-requests') { const group = availableSmallGroups.find(function(item) { return String(item.organization_id) === button.dataset.organizationId; }); if (group) openManagedLeaveRequests('small_group', group); }
  });
  smallGroupRequestForm.addEventListener('submit', submitSmallGroupJoinRequest);
  smallGroupRequestClose.addEventListener('click', closeSmallGroupRequestModal);
  smallGroupRequestCancel.addEventListener('click', closeSmallGroupRequestModal);
  smallGroupRequestModal.addEventListener('click', function(event) {
    if (event.target === smallGroupRequestModal) closeSmallGroupRequestModal();
  });
  smallGroupRequestsClose.addEventListener('click', closeSmallGroupJoinRequests);
  smallGroupRequestsModal.addEventListener('click', function(event) { if (event.target === smallGroupRequestsModal) closeSmallGroupJoinRequests(); });
  smallGroupRequestsList.addEventListener('click', function(event) { const button = event.target.closest('[data-small-group-request-action]'); if (!button) return; if (button.dataset.smallGroupRequestAction === 'approve') approveSmallGroupJoinRequest(button); if (button.dataset.smallGroupRequestAction === 'reject') { const request = getSmallGroupManagedRequest(button.dataset.requestId); if (request) openSmallGroupRejectRequest(request); } });
  smallGroupRejectForm.addEventListener('submit', submitSmallGroupRejectRequest);
  smallGroupRejectClose.addEventListener('click', closeSmallGroupRejectRequest);
  smallGroupRejectCancel.addEventListener('click', closeSmallGroupRejectRequest);
  smallGroupRejectModal.addEventListener('click', function(event) { if (event.target === smallGroupRejectModal) closeSmallGroupRejectRequest(); });
  communityLeaveForm.addEventListener('submit', submitCommunityLeaveRequest);
  communityLeaveClose.addEventListener('click', closeCommunityLeaveModal);
  communityLeaveCancel.addEventListener('click', closeCommunityLeaveModal);
  communityLeaveModal.addEventListener('click', function(event) { if (event.target === communityLeaveModal) closeCommunityLeaveModal(); });
  managedLeaveRequestsClose.addEventListener('click', closeManagedLeaveRequests);
  managedLeaveRequestsModal.addEventListener('click', function(event) { if (event.target === managedLeaveRequestsModal) closeManagedLeaveRequests(); });
  managedLeaveRequestsList.addEventListener('click', function(event) { const button = event.target.closest('[data-managed-leave-action]'); if (!button) return; if (button.dataset.managedLeaveAction === 'approve') approveManagedLeaveRequest(button); if (button.dataset.managedLeaveAction === 'reject') { const request = getManagedLeaveRequest(button.dataset.requestId); if (request) openManagedLeaveReject(request); } });
  managedLeaveRejectForm.addEventListener('submit', submitManagedLeaveReject);
  managedLeaveRejectClose.addEventListener('click', closeManagedLeaveReject);
  managedLeaveRejectCancel.addEventListener('click', closeManagedLeaveReject);
  managedLeaveRejectModal.addEventListener('click', function(event) { if (event.target === managedLeaveRejectModal) closeManagedLeaveReject(); });
  committeeRequestsClose.addEventListener('click', closeManageableJoinRequestsModal);
  committeeRequestsModal.addEventListener('click', function(event) {
    if (event.target === committeeRequestsModal) closeManageableJoinRequestsModal();
  });
  committeeRequestsList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-managed-request-action]');
    if (!button) return;
    const request = getManagedJoinRequest(button.dataset.requestId);
    if (button.dataset.managedRequestAction === 'approve') approveManagedJoinRequest(button);
    if (button.dataset.managedRequestAction === 'reject' && request) openManagedJoinRequestReject(request);
  });
  committeeRejectForm.addEventListener('submit', submitManagedJoinRequestReject);
  committeeRejectClose.addEventListener('click', closeManagedJoinRequestRejectModal);
  committeeRejectCancel.addEventListener('click', closeManagedJoinRequestRejectModal);
  committeeRejectModal.addEventListener('click', function(event) {
    if (event.target === committeeRejectModal) closeManagedJoinRequestRejectModal();
  });

  dashboardNav.addEventListener('click', function(event) {
    const button = event.target.closest('[data-dashboard-view]');
    if (button) setDashboardView(button.dataset.dashboardView);
  });
  contentView.addEventListener('click', function(event) {
    const button = event.target.closest('[data-dashboard-view]');
    if (button) setDashboardView(button.dataset.dashboardView);
  });
  dashboardParticipateCommittee.addEventListener('click', function() { participateType = 'committee'; setDashboardView('participate'); });
  dashboardParticipateSmallGroup.addEventListener('click', function() { participateType = 'small_group'; setDashboardView('participate'); });
  dashboardParticipateAll.addEventListener('click', function() { participateShowAll = !participateShowAll; setDashboardView('participate'); });
  [dashboardHomeDivisionChange, dashboardActivityDivisionChange].forEach(function(button) {
    button.addEventListener('click', async function() { await setDashboardView('profile'); divisionChangeToggle.click(); });
  });

  function isRepresentativeRole(role) {
    return ['representative', 'owner', 'admin', '대표담당자'].includes(String(role || '').toLowerCase());
  }

  logoutButton.addEventListener('click', async function() {
    logoutButton.disabled = true;

    try {
      const { error } = await window.supabaseClient.auth.signOut();
      if (error) {
        console.error('로그아웃 실패:', {
          message: error.message,
          code: error.code,
          details: error.details
        });
        logoutButton.disabled = false;
        return;
      }

      window.location.href = 'index.html';
    } catch (error) {
      console.error('로그아웃 실패:', {
        message: error.message,
        code: error.code,
        details: error.details
      });
      logoutButton.disabled = false;
    }
  });

  function extractInviteToken(result) {
    if (typeof result === 'string') {
      return result;
    }
    return result && (result.invite_token || result.token || result.invitation_token);
  }

  function initializeInviteManagement(memberships, invites) {
    const memberList = document.querySelector('#organization-member-list');
    const pendingList = document.querySelector('#organization-pending-invite-list');
    const rowsBody = document.querySelector('#dashboard-invite-rows');
    const submitButton = document.querySelector('#dashboard-send-invites');
    const form = document.querySelector('#dashboard-invite-form');
    const message = document.querySelector('#dashboard-invite-message');
    const activeCount = memberships.length;
    const now = Date.now();
    const validPendingInvites = Array.isArray(invites)
      ? invites.filter(function(invite) {
        const expiresAt = Date.parse(invite.expires_at);
        return invite.status === 'pending'
          && invite.accepted_at == null
          && Number.isFinite(expiresAt)
          && expiresAt > now;
      })
      : [];
    const pendingCount = validPendingInvites.length;
    let remainingCount = Math.max(0, MAX_ORGANIZATION_MEMBERS - activeCount - pendingCount);
    let submitting = false;

    const capacitySummary = document.querySelector('#organization-capacity-summary');
    function updateCapacitySummary(currentPendingCount) {
      capacitySummary.textContent = `소속회원 ${activeCount}/5명 · 초대중 ${currentPendingCount}명 · 추가 가능 ${remainingCount}명`;
    }
    updateCapacitySummary(pendingCount);

    memberList.replaceChildren();
    memberships.forEach(function(membership) {
      const row = document.createElement('tr');
      [
        membership.name,
        membership.phone,
        membership.email,
        membership.role === 'representative' ? '대표담당자' : '활성회원',
        membership.role === 'representative' ? null : '소속 해제'
      ].forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = index === 3
          ? 'break-words px-2 py-4 text-sm font-medium text-green-700'
          : 'break-words px-2 py-4 text-sm text-gray-700';
        if (index === 4 && value) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'organization-management-placeholder rounded-lg border border-gray-300 px-2 py-2 text-xs font-medium text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700';
          button.dataset.action = 'remove-member';
          button.dataset.profileId = membership.profile_id == null ? '' : String(membership.profile_id);
          button.textContent = value;
          cell.appendChild(button);
        } else {
          cell.textContent = value || '';
        }
        row.appendChild(cell);
      });
      memberList.appendChild(row);
    });

    pendingList.replaceChildren();
    validPendingInvites.forEach(function(invite) {
      const row = document.createElement('tr');
      row.className = 'pending-invite-row';
      row.dataset.invitedEmail = String(invite.invited_email || '').toLowerCase();
      const inviteId = invite.invite_id == null && invite.id == null
        ? ''
        : String(invite.invite_id || invite.id);
      const nameCell = document.createElement('td');
      const phoneCell = document.createElement('td');
      const emailCell = document.createElement('td');
      const statusCell = document.createElement('td');
      const managementCell = document.createElement('td');
      const nameInput = document.createElement('input');
      const phoneInput = document.createElement('input');
      const emailInput = document.createElement('input');

      [nameCell, phoneCell, emailCell, statusCell, managementCell].forEach(function(cell) {
        cell.className = 'break-words px-2 py-4 text-sm text-gray-700';
      });

      nameInput.type = 'text';
      nameInput.value = invite.invited_name || '';
      nameInput.maxLength = 100;
      nameInput.dataset.field = 'pending-name';
      nameInput.className = 'min-w-0 w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100';

      phoneInput.type = 'tel';
      phoneInput.value = invite.invited_phone || '';
      phoneInput.inputMode = 'numeric';
      phoneInput.maxLength = 11;
      phoneInput.dataset.field = 'pending-phone';
      phoneInput.className = nameInput.className;
      phoneInput.addEventListener('input', function() {
        phoneInput.value = phoneInput.value.replace(/\D/g, '');
      });

      emailInput.type = 'email';
      emailInput.value = invite.invited_email || '';
      emailInput.readOnly = true;
      emailInput.className = 'min-w-0 w-full rounded-lg border border-gray-200 bg-gray-100 px-2 py-2 text-sm text-gray-600';

      const statusLabels = {
        sent: '초청메일 발송 · 수락 대기',
        failed: '이메일 발송 실패',
        not_sent: '초대 생성 · 미발송'
      };
      statusCell.textContent = statusLabels[invite.email_send_status] || '수락 대기';
      statusCell.className = invite.email_send_status === 'failed'
        ? 'break-words px-2 py-4 text-sm font-medium text-red-700'
        : 'break-words px-2 py-4 text-sm font-medium text-[#0066CC]';

      const saveButton = document.createElement('button');
      saveButton.type = 'button';
      saveButton.className = 'organization-management-placeholder rounded-lg border border-[#0066CC] px-2 py-2 text-xs font-medium text-[#0066CC] hover:bg-blue-50';
      saveButton.dataset.action = 'update-invite';
      saveButton.dataset.inviteId = inviteId;
      saveButton.textContent = '수정 저장';

      const cancelButton = document.createElement('button');
      cancelButton.type = 'button';
      cancelButton.className = 'organization-management-placeholder rounded-lg border border-gray-300 px-2 py-2 text-xs font-medium text-gray-600 hover:border-red-300 hover:bg-red-50 hover:text-red-700';
      cancelButton.dataset.action = 'cancel-invite';
      cancelButton.dataset.inviteId = inviteId;
      cancelButton.textContent = '초대 취소';

      managementCell.className = 'flex flex-wrap gap-1 px-2 py-4';
      managementCell.append(saveButton, cancelButton);
      nameCell.appendChild(nameInput);
      phoneCell.appendChild(phoneInput);
      emailCell.appendChild(emailInput);
      row.append(nameCell, phoneCell, emailCell, statusCell, managementCell);
      pendingList.appendChild(row);
    });

    function showMessage(text, type) {
      message.textContent = text;
      message.className = type === 'error'
        ? 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'
        : 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
    }

    function setRowStatus(row, text, type) {
      const status = row.querySelector('.invite-row-status');
      status.textContent = text;
      status.className = type === 'success'
        ? 'invite-row-status block text-sm font-medium text-green-700'
        : type === 'pending'
          ? 'invite-row-status block text-sm font-medium text-amber-700'
          : 'invite-row-status block text-sm font-medium text-red-700';
    }

    function updateSubmitButton() {
      const hasInput = Array.from(rowsBody.querySelectorAll('.dashboard-invite-row:not([data-capacity-disabled="true"])'))
        .some(function(row) {
          return Array.from(row.querySelectorAll('input')).some(function(input) {
            return input.value.trim() !== '';
          });
        });
      submitButton.disabled = submitting || remainingCount === 0 || !hasInput;
    }

    function createInputRow(index) {
      const row = document.createElement('tr');
      row.className = 'dashboard-invite-row align-top';
      row.innerHTML = `
        <td class="px-2 py-4"><label class="sr-only" for="dashboard-invite-name-${index}">이름</label><input id="dashboard-invite-name-${index}" data-field="name" type="text" maxlength="100" placeholder="이름" class="min-w-0 w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100"></td>
        <td class="px-2 py-4"><label class="sr-only" for="dashboard-invite-phone-${index}">휴대폰</label><input id="dashboard-invite-phone-${index}" data-field="phone" type="tel" inputmode="numeric" maxlength="11" placeholder="01012345678" class="min-w-0 w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100"></td>
        <td class="px-2 py-4"><label class="sr-only" for="dashboard-invite-email-${index}">이메일</label><input id="dashboard-invite-email-${index}" data-field="email" type="email" maxlength="254" placeholder="member@example.com" class="min-w-0 w-full rounded-lg border border-gray-300 px-2 py-2 text-sm outline-none focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100"></td>
        <td class="px-2 py-4"><span class="invite-row-status text-sm font-medium text-amber-700">입력중</span></td>
        <td class="flex flex-wrap gap-1 px-2 py-4"><button type="button" class="invite-dashboard-row rounded-lg border border-[#0066CC] px-2 py-2 text-xs font-medium text-[#0066CC] hover:bg-blue-50">초대</button><button type="button" class="clear-dashboard-invite-row rounded-lg border border-gray-300 px-2 py-2 text-xs text-gray-600 hover:bg-gray-50">비우기</button></td>`;

      const phoneInput = row.querySelector('[data-field="phone"]');
      phoneInput.addEventListener('input', function() {
        phoneInput.value = phoneInput.value.replace(/\D/g, '');
      });
      row.querySelectorAll('input').forEach(function(input) {
        input.addEventListener('input', function() {
          setRowStatus(row, '입력중', 'pending');
          updateSubmitButton();
        });
      });
      const clearButton = row.querySelector('.clear-dashboard-invite-row');
      clearButton.addEventListener('click', function() {
        if (!submitting) {
          row.querySelectorAll('input').forEach(function(input) { input.value = ''; });
          setRowStatus(row, '입력중', 'pending');
          updateSubmitButton();
        }
      });
      rowsBody.appendChild(row);
    }

    function collectInvites() {
      const emails = new Set();
      const collected = [];
      for (const row of rowsBody.querySelectorAll('.dashboard-invite-row')) {
        const nameInput = row.querySelector('[data-field="name"]');
        const phoneInput = row.querySelector('[data-field="phone"]');
        const emailInput = row.querySelector('[data-field="email"]');
        const name = nameInput.value.trim();
        const phone = phoneInput.value.trim();
        const email = emailInput.value.trim().toLowerCase();

        if (!name && !phone && !email) continue;

        if (!name || !phone || !email) {
          setRowStatus(row, '모든 정보를 입력해 주세요.', 'error');
          return null;
        }
        if (!PHONE_PATTERN.test(phone)) {
          setRowStatus(row, '휴대폰번호 형식을 확인해 주세요.', 'error');
          phoneInput.focus();
          return null;
        }
        if (!emailInput.checkValidity()) {
          setRowStatus(row, '이메일 형식을 확인해 주세요.', 'error');
          emailInput.focus();
          return null;
        }
        if (emails.has(email)) {
          setRowStatus(row, '같은 이메일을 중복 입력할 수 없습니다.', 'error');
          emailInput.focus();
          return null;
        }
        emails.add(email);
        collected.push({ row, name, phone, email });
      }
      return collected;
    }

    function collectSingleInvite(row) {
      const nameInput = row.querySelector('[data-field="name"]');
      const phoneInput = row.querySelector('[data-field="phone"]');
      const emailInput = row.querySelector('[data-field="email"]');
      const invite = {
        row,
        name: nameInput.value.trim(),
        phone: phoneInput.value.trim(),
        email: emailInput.value.trim().toLowerCase()
      };

      if (!invite.name || !invite.phone || !invite.email) {
        setRowStatus(row, '모든 정보를 입력해 주세요.', 'error');
        return null;
      }
      if (!PHONE_PATTERN.test(invite.phone)) {
        setRowStatus(row, '휴대폰번호 형식을 확인해 주세요.', 'error');
        phoneInput.focus();
        return null;
      }
      if (!emailInput.checkValidity()) {
        setRowStatus(row, '이메일 형식을 확인해 주세요.', 'error');
        emailInput.focus();
        return null;
      }
      return invite;
    }

    async function sendInviteEmail(invite, result) {
      const token = extractInviteToken(result);
      if (!token) {
        console.error('send-organization-invite 호출 실패:', {
          message: '생성된 초대 토큰을 확인할 수 없습니다.',
          email: invite.email
        });
        return false;
      }

      try {
        const { error } = await window.supabaseClient.functions.invoke(
          'send-organization-invite',
          { body: { inviteToken: token } }
        );
        if (error) throw error;
        return true;
      } catch (error) {
        console.error('send-organization-invite 호출 실패:', {
          message: error.message,
          code: error.code,
          details: error.details,
          email: invite.email
        });
        return false;
      }
    }

    function applyPendingEmailStatus(email, sent) {
      const pendingRow = Array.from(document.querySelectorAll('.pending-invite-row')).find(function(row) {
        return row.dataset.invitedEmail === email.toLowerCase();
      });
      if (!pendingRow) return;
      const statusCell = pendingRow.children[3];
      statusCell.textContent = sent ? '초청메일 발송 · 수락 대기' : '이메일 발송 실패';
      statusCell.className = sent
        ? 'break-words px-2 py-4 text-sm font-medium text-[#0066CC]'
        : 'break-words px-2 py-4 text-sm font-medium text-red-700';
    }

    function snapshotInputRows(excludedRow) {
      return Array.from(rowsBody.querySelectorAll('.dashboard-invite-row'))
        .filter(function(row) { return row !== excludedRow; })
        .map(function(row) {
          return {
            name: row.querySelector('[data-field="name"]').value,
            phone: row.querySelector('[data-field="phone"]').value,
            email: row.querySelector('[data-field="email"]').value
          };
        })
        .filter(function(values) { return values.name || values.phone || values.email; });
    }

    function restoreInputRows(valuesList) {
      const inputRows = Array.from(document.querySelectorAll('#dashboard-invite-rows .dashboard-invite-row'));
      valuesList.slice(0, inputRows.length).forEach(function(values, index) {
        const row = inputRows[index];
        row.querySelector('[data-field="name"]').value = values.name || '';
        row.querySelector('[data-field="phone"]').value = values.phone || '';
        const emailInput = row.querySelector('[data-field="email"]');
        emailInput.value = values.email || '';
        emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      });
    }

    form.onclick = async function(event) {
      const individualInviteButton = event.target.closest('.invite-dashboard-row');
      if (individualInviteButton) {
        const row = individualInviteButton.closest('.dashboard-invite-row');
        const invite = collectSingleInvite(row);
        if (!invite) return;

        const preservedInputs = snapshotInputRows(row);
        row.querySelectorAll('input, button').forEach(function(element) { element.disabled = true; });
        setRowStatus(row, '초대 생성 중', 'pending');

        const { data, error } = await window.supabaseClient.rpc('create_organization_member_invite', {
          p_name: invite.name,
          p_phone: invite.phone,
          p_email: invite.email
        });

        if (error) {
          logSupabaseError('create_organization_member_invite RPC', error);
          showMessage(`초대 생성에 실패했습니다: ${error.message}`, 'error');
          row.querySelectorAll('input, button').forEach(function(element) { element.disabled = false; });
          setRowStatus(row, '입력중', 'pending');
          return;
        }

        const result = typeof data === 'object' && data !== null
          ? (Array.isArray(data) ? data[0] : data)
          : { invite_token: data, name: invite.name, email: invite.email };
        const sent = await sendInviteEmail(invite, result);
        await showOrganizationManagement();
        restoreInputRows(preservedInputs);
        applyPendingEmailStatus(invite.email, sent);
        showMessage(
          sent
            ? '1명의 초청 이메일을 발송했습니다.'
            : '초대는 생성되었지만 이메일 발송에 실패했습니다.',
          sent ? 'success' : 'error'
        );
        return;
      }

      const actionButton = event.target.closest('.organization-management-placeholder');
      if (!actionButton) return;

      const action = actionButton.dataset.action;
      const isRemoveMember = action === 'remove-member';
      const isUpdateInvite = action === 'update-invite';
      const targetId = isRemoveMember ? actionButton.dataset.profileId : actionButton.dataset.inviteId;
      const preservedInputs = snapshotInputRows();
      let cancelledInviteValues = null;

      if (!targetId) {
        showMessage('처리할 대상 정보를 확인할 수 없습니다.', 'error');
        return;
      }

      let rpcName;
      let rpcArguments;
      let operationLabel;

      if (isUpdateInvite) {
        const row = actionButton.closest('tr');
        const name = row.querySelector('[data-field="pending-name"]').value.trim();
        const phone = row.querySelector('[data-field="pending-phone"]').value.trim();

        if (!name || !PHONE_PATTERN.test(phone)) {
          showMessage('초대 회원의 이름과 휴대폰번호 형식을 확인해 주세요.', 'error');
          return;
        }

        rpcName = 'update_my_organization_invite';
        rpcArguments = {
          p_invite_id: targetId,
          p_name: name,
          p_phone: phone
        };
        operationLabel = '초대정보 수정';
      } else {
        if (!isRemoveMember) {
          const pendingRow = actionButton.closest('tr');
          cancelledInviteValues = {
            name: pendingRow.querySelector('[data-field="pending-name"]').value,
            phone: pendingRow.querySelector('[data-field="pending-phone"]').value,
            email: pendingRow.querySelector('input[type="email"]').value
          };
        }
        const confirmed = window.confirm(
          isRemoveMember
            ? '이 회원의 기관 소속을 해제하시겠습니까?'
            : '이 초대를 취소하시겠습니까?'
        );
        if (!confirmed) return;

        rpcName = isRemoveMember
          ? 'remove_my_organization_member'
          : 'cancel_my_organization_invite';
        rpcArguments = isRemoveMember
          ? { p_profile_id: targetId }
          : { p_invite_id: targetId };
        operationLabel = isRemoveMember ? '소속 해제' : '초대 취소';
      }

      actionButton.disabled = true;
      try {
        const { error } = await window.supabaseClient.rpc(rpcName, rpcArguments);

        if (error) {
          throw error;
        }

        await showOrganizationManagement();
        restoreInputRows(cancelledInviteValues
          ? [cancelledInviteValues].concat(preservedInputs)
          : preservedInputs);
        showMessage(
          isUpdateInvite
            ? '초대정보를 수정했습니다.'
            : isRemoveMember
              ? '기관 소속을 해제했습니다.'
              : '초대를 취소했습니다.',
          'success'
        );
      } catch (error) {
        logSupabaseError(`${rpcName} RPC`, error);
        showMessage(
          `${operationLabel}에 실패했습니다: ${error.message}`,
          'error'
        );
        actionButton.disabled = false;
      }
    };

    form.onsubmit = async function(event) {
      event.preventDefault();
      message.classList.add('hidden');
      const collected = collectInvites();
      if (!collected || collected.length === 0) {
        showMessage('초대할 회원 정보를 한 명 이상 입력해 주세요.', 'error');
        return;
      }
      if (collected.length > remainingCount) {
        showMessage(`현재 추가로 초대할 수 있는 인원은 ${remainingCount}명입니다.`, 'error');
        return;
      }

      submitting = true;
      rowsBody.querySelectorAll('input, button').forEach(function(element) { element.disabled = true; });
      submitButton.textContent = '초대 생성 중...';
      updateSubmitButton();

      const rpcName = 'create_organization_member_invites_bulk';
      const rpcArguments = {
        p_invites: collected.map(function(invite) {
          return { name: invite.name, phone: invite.phone, email: invite.email };
        })
      };
      const { data, error } = await window.supabaseClient.rpc(rpcName, rpcArguments);

      if (error) {
        logSupabaseError(`${rpcName} RPC`, error);
        showMessage(`초대 생성에 실패했습니다: ${error.message}`, 'error');
        submitting = false;
        rowsBody.querySelectorAll('input, button').forEach(function(element) { element.disabled = false; });
        submitButton.textContent = '입력한 회원 모두 초대';
        updateSubmitButton();
        return;
      }

      const rawResults = Array.isArray(data) ? data : [data];
      const inviteResults = collected.map(function(invite, index) {
        const matched = rawResults.find(function(result) {
          return result && typeof result === 'object' && String(result.email || '').toLowerCase() === invite.email;
        });
        const result = matched || rawResults[index];
        const normalizedResult = typeof result === 'object' && result !== null
          ? result
          : { invite_token: result, name: invite.name, email: invite.email };
        return {
          invite,
          result: normalizedResult,
          token: extractInviteToken(normalizedResult)
        };
      });

      remainingCount -= collected.length;
      updateCapacitySummary(pendingCount + collected.length);
      submitButton.textContent = '이메일 발송 중...';

      const emailResults = await Promise.all(inviteResults.map(async function(item) {
        return {
          item,
          success: await sendInviteEmail(item.invite, item.result)
        };
      }));

      await showOrganizationManagement();
      emailResults.forEach(function(emailResult) {
        applyPendingEmailStatus(emailResult.item.invite.email, emailResult.success);
      });

      const sentCount = emailResults.filter(function(result) { return result.success; }).length;
      if (sentCount === emailResults.length) {
        showMessage(`${sentCount}명의 초청 이메일을 발송했습니다.`, 'success');
      } else {
        showMessage('초대는 생성되었지만 이메일 발송에 실패했습니다.', 'error');
      }
      submitButton.textContent = '입력한 회원 모두 초대';
    };

    rowsBody.replaceChildren();
    for (let index = 1; index <= Math.min(MAX_INVITE_ROWS, remainingCount); index += 1) {
      createInputRow(index);
    }
    updateSubmitButton();
    if (remainingCount === 0) {
      showMessage('활성 소속회원과 대기 중인 초대를 포함해 기관 정원 5명이 모두 찼습니다.', 'error');
    }
  }

  function formatHistoryDate(value) {
    if (value == null) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    return new Intl.DateTimeFormat('ko-KR', {
      dateStyle: 'short',
      timeStyle: 'short'
    }).format(date);
  }

  function getHistoryRows(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.rows)) return data.rows;
    return [];
  }

  async function loadOrganizationMemberHistory(reset) {
    if (reset) {
      historyRequestVersion += 1;
      historyDisplayedCount = 0;
      historyTotalCount = 0;
      historyList.replaceChildren();
      historyEmpty.classList.add('hidden');
      historyMoreButton.classList.add('hidden');
    } else if (historyLoading) {
      return;
    }

    const requestVersion = historyRequestVersion;
    historyLoading = true;
    historyMoreButton.disabled = true;

    const offset = reset ? 0 : historyDisplayedCount;
    const { data, error } = await window.supabaseClient.rpc(
      'get_my_organization_member_history',
      { p_limit: HISTORY_PAGE_SIZE, p_offset: offset }
    );

    if (requestVersion !== historyRequestVersion) {
      return;
    }

    if (error) {
      logSupabaseError('get_my_organization_member_history RPC', error);
      historyMoreButton.classList.add('hidden');
      historyLoading = false;
      return;
    }

    const rows = getHistoryRows(data);
    rows.forEach(function(history) {
      const row = document.createElement('tr');
      [
        formatHistoryDate(history.event_at),
        history.person_name,
        history.person_email,
        history.event_status
      ].forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = index === 3
          ? 'break-words px-3 py-4 text-sm font-medium text-[#0066CC]'
          : 'break-words px-3 py-4 text-sm text-gray-700';
        cell.textContent = value == null ? '-' : String(value);
        row.appendChild(cell);
      });
      historyList.appendChild(row);
    });

    historyDisplayedCount += rows.length;
    const responseTotal = data && !Array.isArray(data) ? data.total_count : null;
    historyTotalCount = Number(responseTotal ?? rows[0]?.total_count ?? historyDisplayedCount);
    historyEmpty.classList.toggle('hidden', historyDisplayedCount > 0);
    historyMoreButton.classList.toggle('hidden', historyDisplayedCount >= historyTotalCount);
    historyMoreButton.disabled = false;
    historyLoading = false;
  }

  historyMoreButton.addEventListener('click', async function() {
    await loadOrganizationMemberHistory(false);
  });

  async function showOrganizationManagement() {
    const managementCard = document.querySelector('#organization-management-card');
    managementCard.classList.remove('hidden');

    const [membersResult, invitesResult] = await Promise.all([
      window.supabaseClient.rpc('get_my_organization_members'),
      window.supabaseClient.rpc('get_my_organization_invites')
    ]);

    const memberships = membersResult.data;
    const membershipsError = membersResult.error;

    if (membershipsError) {
      logSupabaseError('get_my_organization_members RPC', membershipsError);
      return;
    }

    if (invitesResult.error) {
      logSupabaseError('get_my_organization_invites RPC', invitesResult.error);
      document.querySelector('#dashboard-invite-management').classList.add('hidden');
    }

    if (!invitesResult.error) {
      initializeInviteManagement(memberships, invitesResult.data);
    }
    await loadOrganizationMemberHistory(true);
  }

  const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
  if (sessionError || !sessionData.session) {
    window.location.replace('login.html');
    return;
  }

  const user = sessionData.session.user;

  try {
    const { data: profile, error: profileError } = await window.supabaseClient
      .from('profiles')
      .select('id, name, email, member_number, member_type_id')
      .eq('auth_user_id', user.id)
      .single();

    if (profileError) {
      logSupabaseError('profiles', profileError);
      throw profileError;
    }

    currentProfileId = profile.id;
    setText('#welcome-name', profile.name);
    setText('#profile-name', profile.name);
    setText('#profile-email', profile.email || user.email);
    setText('#profile-member-number', profile.member_number);

    const [memberTypeResult, divisionResult, organizationMemberResult] = await Promise.all([
      profile.member_type_id
        ? window.supabaseClient.from('member_types').select('name').eq('id', profile.member_type_id).single()
        : Promise.resolve({ data: null, error: null }),
      window.supabaseClient
        .from('member_divisions')
        .select('division_id')
        .eq('member_id', profile.id)
        .eq('is_primary', true)
        .maybeSingle(),
      window.supabaseClient
        .from('organization_members')
        .select('organization_id, role')
        .eq('profile_id', profile.id)
        .is('ended_at', null)
        .maybeSingle()
    ]);

    let memberTypeName = null;
    if (memberTypeResult.error) {
      logSupabaseError('member_types', memberTypeResult.error);
    } else if (memberTypeResult.data) {
      memberTypeName = memberTypeResult.data.name;
    }

    let divisionName = null;
    if (divisionResult.error) {
      logSupabaseError('member_divisions', divisionResult.error);
    } else if (divisionResult.data) {
      const { data, error } = await window.supabaseClient
        .from('divisions')
        .select('id, name, description')
        .eq('id', divisionResult.data.division_id)
        .single();
      if (error) {
        logSupabaseError('divisions', error);
      } else {
        currentDivisionId = data.id;
        currentDivisionName = data.name;
        divisionName = data.name;
      }
    }

    if (organizationMemberResult.error) {
      logSupabaseError('organization_members', organizationMemberResult.error);
    }

    setText('#profile-member-type', memberTypeName);
    setText('#profile-division', divisionName);

    if (!organizationMemberResult.error && organizationMemberResult.data) {
      const membership = organizationMemberResult.data;
      const [organizationResult, organizationStatusResult] = await Promise.all([
        window.supabaseClient
          .from('organizations')
          .select('name, member_number')
          .eq('id', membership.organization_id)
          .single(),
        window.supabaseClient.rpc('get_member_organization_status', {
          p_profile_id: profile.id,
          p_year: new Date().getFullYear()
        })
      ]);

      if (organizationResult.error) {
        logSupabaseError('organizations', organizationResult.error);
      }
      if (organizationStatusResult.error) {
        logSupabaseError('get_member_organization_status RPC', organizationStatusResult.error);
      }

      const organization = organizationResult.data;
      const organizationStatus = Array.isArray(organizationStatusResult.data)
        ? organizationStatusResult.data[0]
        : organizationStatusResult.data;
      const isRepresentative = membership.role === 'representative';

      setText('#organization-name', organizationStatus?.organization_name ?? organization?.name);
      setText(
        '#organization-member-number',
        organizationStatus?.organization_number
          ?? organizationStatus?.organization_member_number
          ?? organization?.member_number
      );
      setText(
        '#organization-role',
        organizationStatus?.organization_role_label
          ?? (isRepresentative ? '대표담당자' : '소속회원')
      );
      setText('#organization-status', organizationStatus?.organization_status);
      setText('#organization-member-status', organizationStatus?.organization_member_status);
      document.querySelector('#organization-card').classList.remove('hidden');
      dashboardOrganizationManagement.dataset.available = isRepresentative ? 'true' : 'false';

      if (isRepresentative) {
        await showOrganizationManagement();
      }
    } else if (!organizationMemberResult.error) {
      document.querySelector('#organization-signup-entry-card').classList.remove('hidden');
      dashboardOrganizationSignup.dataset.available = 'true';
    }

    await loadAvailableCommittees();
    await loadAvailableSmallGroups();
    loadingView.classList.add('hidden');
    contentView.classList.remove('hidden');
    await setDashboardView('home');
  } catch (error) {
    console.error('회원 대시보드 처리 실패:', error);
    showError('회원정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
  }
});
