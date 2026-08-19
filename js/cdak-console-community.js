document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#community-console-loading');
  const contentView = document.querySelector('#community-console-content');
  const deniedView = document.querySelector('#community-console-denied');
  const logoutButton = document.querySelector('#community-console-logout-button');
  const deniedLogoutButton = document.querySelector('#community-denied-logout-button');
  const pageMessage = document.querySelector('#community-message');
  const divisionTab = document.querySelector('#community-tab-division');
  const committeeTab = document.querySelector('#community-tab-committee');
  const smallGroupTab = document.querySelector('#community-tab-small-group');
  const divisionPanel = document.querySelector('#community-division-panel');
  const committeePanel = document.querySelector('#community-committee-panel');
  const smallGroupPanel = document.querySelector('#community-small-group-panel');
  const divisionCount = document.querySelector('#community-division-count');
  const divisionList = document.querySelector('#community-division-list');
  const divisionEmpty = document.querySelector('#community-division-empty');
  const statusFilter = document.querySelector('#community-status-filter');
  const addDivisionButton = document.querySelector('#community-add-division-button');

  const committeeCount = document.querySelector('#community-committee-count');
  const committeeList = document.querySelector('#community-committee-list');
  const committeeEmpty = document.querySelector('#community-committee-empty');
  const committeeStatusFilter = document.querySelector('#community-committee-status-filter');
  const addCommitteeButton = document.querySelector('#community-add-committee-button');
  const smallGroupCount = document.querySelector('#community-small-group-count');
  const smallGroupList = document.querySelector('#community-small-group-list');
  const smallGroupEmpty = document.querySelector('#community-small-group-empty');
  const smallGroupStatusFilter = document.querySelector('#community-small-group-status-filter');
  const addSmallGroupButton = document.querySelector('#community-add-small-group-button');
  const smallGroupFormModal = document.querySelector('#community-small-group-form-modal');
  const smallGroupForm = document.querySelector('#community-small-group-form');
  const smallGroupFormTitle = document.querySelector('#community-small-group-form-title');
  const smallGroupNameInput = document.querySelector('#community-small-group-name');
  const smallGroupDescriptionInput = document.querySelector('#community-small-group-description');
  const smallGroupStartDateInput = document.querySelector('#community-small-group-start-date');
  const smallGroupEndDateInput = document.querySelector('#community-small-group-end-date');
  const smallGroupFormMessage = document.querySelector('#community-small-group-form-message');
  const smallGroupFormSubmit = document.querySelector('#community-small-group-form-submit');
  const smallGroupFormClose = document.querySelector('#community-small-group-form-close');
  const smallGroupFormCancel = document.querySelector('#community-small-group-form-cancel');
  const closeSmallGroupModal = document.querySelector('#community-close-small-group-modal');
  const closeSmallGroupForm = document.querySelector('#community-close-small-group-form');
  const closeSmallGroupModalTitle = document.querySelector('#community-close-small-group-title');
  const closeSmallGroupReasonInput = document.querySelector('#community-close-small-group-reason');
  const closeSmallGroupMessage = document.querySelector('#community-close-small-group-message');
  const closeSmallGroupSubmit = document.querySelector('#community-close-small-group-submit');
  const closeSmallGroupModalClose = document.querySelector('#community-close-small-group-close');
  const closeSmallGroupCancel = document.querySelector('#community-close-small-group-cancel');
  const smallGroupMembersModal = document.querySelector('#community-small-group-members-modal');
  const smallGroupMembersModalClose = document.querySelector('#community-small-group-members-close');
  const smallGroupMembersName = document.querySelector('#community-small-group-members-name');
  const smallGroupMembersCount = document.querySelector('#community-small-group-members-count');
  const smallGroupMembersMessage = document.querySelector('#community-small-group-members-message');
  const smallGroupCurrentSearchType = document.querySelector('#community-small-group-current-members-search-type');
  const smallGroupCurrentSearchInput = document.querySelector('#community-small-group-current-members-search');
  const smallGroupCurrentResultCount = document.querySelector('#community-small-group-current-members-result-count');
  const smallGroupCurrentTableWrap = document.querySelector('#community-small-group-current-members-table-wrap');
  const smallGroupCurrentList = document.querySelector('#community-small-group-current-members-list');
  const smallGroupCurrentEmpty = document.querySelector('#community-small-group-current-members-empty');
  const addSmallGroupMemberSection = document.querySelector('#community-add-small-group-member-section');
  const addSmallGroupMemberDisabled = document.querySelector('#community-add-small-group-member-disabled');
  const smallGroupMemberSearchForm = document.querySelector('#community-small-group-member-search-form');
  const smallGroupMemberSearchType = document.querySelector('#community-small-group-member-search-type');
  const smallGroupMemberSearchInput = document.querySelector('#community-small-group-member-search');
  const smallGroupMemberSearchSubmit = document.querySelector('#community-small-group-member-search-submit');
  const smallGroupMemberSearchResultWrap = document.querySelector('#community-small-group-member-search-result-wrap');
  const smallGroupMemberSearchResultList = document.querySelector('#community-small-group-member-search-result-list');
  const smallGroupMemberSearchEmpty = document.querySelector('#community-small-group-member-search-empty');
  const smallGroupLeaderModal = document.querySelector('#community-small-group-leader-modal');
  const smallGroupLeaderClose = document.querySelector('#community-small-group-leader-close');
  const smallGroupLeaderCancel = document.querySelector('#community-small-group-leader-cancel');
  const smallGroupLeaderSubmit = document.querySelector('#community-small-group-leader-submit');
  const smallGroupLeaderName = document.querySelector('#community-small-group-leader-name');
  const smallGroupLeaderTitle = document.querySelector('#community-small-group-leader-title');
  const smallGroupLeaderMessage = document.querySelector('#community-small-group-leader-message');
  const smallGroupLeaderSearchType = document.querySelector('#community-small-group-leader-search-type');
  const smallGroupLeaderSearchInput = document.querySelector('#community-small-group-leader-search');
  const smallGroupLeaderCount = document.querySelector('#community-small-group-leader-count');
  const smallGroupLeaderList = document.querySelector('#community-small-group-leader-list');
  const smallGroupLeaderEmpty = document.querySelector('#community-small-group-leader-empty');
  const smallGroupLeaderPosition = document.querySelector('#community-small-group-leader-position');
  const smallGroupCoManagerModal = document.querySelector('#community-small-group-co-manager-modal');
  const smallGroupCoManagerClose = document.querySelector('#community-small-group-co-manager-close');
  const smallGroupCoManagerCancel = document.querySelector('#community-small-group-co-manager-cancel');
  const smallGroupCoManagerForm = document.querySelector('#community-small-group-co-manager-form');
  const smallGroupCoManagerSubmit = document.querySelector('#community-small-group-co-manager-submit');
  const smallGroupCoManagerName = document.querySelector('#community-small-group-co-manager-member-name');
  const smallGroupCoManagerEmail = document.querySelector('#community-small-group-co-manager-member-email');
  const smallGroupCoManagerPosition = document.querySelector('#community-small-group-co-manager-position');
  const smallGroupCoManagerMessage = document.querySelector('#community-small-group-co-manager-message');
  const committeeFormModal = document.querySelector('#community-committee-form-modal');
  const committeeForm = document.querySelector('#community-committee-form');
  const committeeFormTitle = document.querySelector('#community-committee-form-title');
  const committeeNameInput = document.querySelector('#community-committee-name');
  const committeeDescriptionInput = document.querySelector('#community-committee-description');
  const committeeStartDateInput = document.querySelector('#community-committee-start-date');
  const committeeEndDateInput = document.querySelector('#community-committee-end-date');
  const committeeFormMessage = document.querySelector('#community-committee-form-message');
  const committeeFormSubmit = document.querySelector('#community-committee-form-submit');
  const committeeFormClose = document.querySelector('#community-committee-form-close');
  const committeeFormCancel = document.querySelector('#community-committee-form-cancel');
  const closeCommitteeModal = document.querySelector('#community-close-committee-modal');
  const closeCommitteeForm = document.querySelector('#community-close-committee-form');
  const closeCommitteeModalTitle = document.querySelector('#community-close-committee-title');
  const closeCommitteeReasonInput = document.querySelector('#community-close-committee-reason');
  const closeCommitteeMessage = document.querySelector('#community-close-committee-message');
  const closeCommitteeSubmit = document.querySelector('#community-close-committee-submit');
  const closeCommitteeModalClose = document.querySelector('#community-close-committee-close');
  const closeCommitteeCancel = document.querySelector('#community-close-committee-cancel');
  const committeeMembersModal = document.querySelector('#community-committee-members-modal');
  const committeeMembersModalClose = document.querySelector('#community-committee-members-close');
  const committeeMembersName = document.querySelector('#community-committee-members-name');
  const committeeMembersCount = document.querySelector('#community-committee-members-count');
  const committeeMembersMessage = document.querySelector('#community-committee-members-message');
  const currentMembersSearchType = document.querySelector('#community-current-members-search-type');
  const currentMembersSearchInput = document.querySelector('#community-current-members-search');
  const currentMembersResultCount = document.querySelector('#community-current-members-result-count');
  const currentMembersTableWrap = document.querySelector('#community-current-members-table-wrap');
  const currentMembersList = document.querySelector('#community-current-members-list');
  const currentMembersEmpty = document.querySelector('#community-current-members-empty');
  const addCommitteeMemberSection = document.querySelector('#community-add-committee-member-section');
  const addCommitteeMemberDisabled = document.querySelector('#community-add-committee-member-disabled');
  const committeeMemberSearchForm = document.querySelector('#community-committee-member-search-form');
  const committeeMemberSearchType = document.querySelector('#community-committee-member-search-type');
  const committeeMemberSearchInput = document.querySelector('#community-committee-member-search');
  const committeeMemberSearchSubmit = document.querySelector('#community-committee-member-search-submit');
  const committeeMemberSearchResultWrap = document.querySelector('#community-committee-member-search-result-wrap');
  const committeeMemberSearchResultList = document.querySelector('#community-committee-member-search-result-list');
  const committeeMemberSearchEmpty = document.querySelector('#community-committee-member-search-empty');
  const committeeLeaderModal = document.querySelector('#community-committee-leader-modal');
  const committeeLeaderClose = document.querySelector('#community-committee-leader-close');
  const committeeLeaderCancel = document.querySelector('#community-committee-leader-cancel');
  const committeeLeaderSubmit = document.querySelector('#community-committee-leader-submit');
  const committeeLeaderName = document.querySelector('#community-committee-leader-name');
  const committeeLeaderTitle = document.querySelector('#community-committee-leader-title');
  const committeeLeaderMessage = document.querySelector('#community-committee-leader-message');
  const committeeLeaderSearch = document.querySelector('#community-committee-leader-search');
  const committeeLeaderSearchType = document.querySelector('#community-committee-leader-search-type');
  const committeeLeaderSearchInput = document.querySelector('#community-committee-leader-search-input');
  const committeeLeaderCount = document.querySelector('#community-committee-leader-count');
  const committeeLeaderTableWrap = document.querySelector('#community-committee-leader-table-wrap');
  const committeeLeaderList = document.querySelector('#community-committee-leader-list');
  const committeeLeaderEmpty = document.querySelector('#community-committee-leader-empty');
  const committeeLeaderPositionInput = document.querySelector('#community-committee-leader-position');
  const coManagerModal = document.querySelector('#community-co-manager-modal');
  const coManagerClose = document.querySelector('#community-co-manager-close');
  const coManagerCancel = document.querySelector('#community-co-manager-cancel');
  const coManagerForm = document.querySelector('#community-co-manager-form');
  const coManagerSubmit = document.querySelector('#community-co-manager-submit');
  const coManagerMemberName = document.querySelector('#community-co-manager-member-name');
  const coManagerMemberEmail = document.querySelector('#community-co-manager-member-email');
  const coManagerCurrentPositionWrap = document.querySelector('#community-co-manager-current-position-wrap');
  const coManagerCurrentPosition = document.querySelector('#community-co-manager-current-position');
  const coManagerPositionInput = document.querySelector('#community-co-manager-position');
  const coManagerMessage = document.querySelector('#community-co-manager-message');
  const joinRequestsModal = document.querySelector('#community-join-requests-modal');
  const joinRequestsClose = document.querySelector('#community-join-requests-close');
  const joinRequestsName = document.querySelector('#community-join-requests-name');
  const joinRequestsTitle = document.querySelector('#community-join-requests-title');
  const joinRequestsStatusNotice = document.querySelector('#community-join-requests-status-notice');
  const joinRequestsMessage = document.querySelector('#community-join-requests-message');
  const joinRequestsTableWrap = document.querySelector('#community-join-requests-table-wrap');
  const joinRequestsList = document.querySelector('#community-join-requests-list');
  const joinRequestsEmpty = document.querySelector('#community-join-requests-empty');
  const rejectJoinRequestModal = document.querySelector('#community-reject-join-request-modal');
  const rejectJoinRequestClose = document.querySelector('#community-reject-join-request-close');
  const rejectJoinRequestCancel = document.querySelector('#community-reject-join-request-cancel');
  const rejectJoinRequestForm = document.querySelector('#community-reject-join-request-form');
  const rejectJoinRequestNote = document.querySelector('#community-reject-join-request-note');
  const rejectJoinRequestMessage = document.querySelector('#community-reject-join-request-message');
  const rejectJoinRequestSubmit = document.querySelector('#community-reject-join-request-submit');
  const leaveRequestsModal = document.querySelector('#community-leave-requests-modal');
  const leaveRequestsClose = document.querySelector('#community-leave-requests-close');
  const leaveRequestsName = document.querySelector('#community-leave-requests-name');
  const leaveRequestsMessage = document.querySelector('#community-leave-requests-message');
  const leaveRequestsTableWrap = document.querySelector('#community-leave-requests-table-wrap');
  const leaveRequestsList = document.querySelector('#community-leave-requests-list');
  const leaveRequestsEmpty = document.querySelector('#community-leave-requests-empty');
  const rejectLeaveRequestModal = document.querySelector('#community-reject-leave-request-modal');
  const rejectLeaveRequestClose = document.querySelector('#community-reject-leave-request-close');
  const rejectLeaveRequestCancel = document.querySelector('#community-reject-leave-request-cancel');
  const rejectLeaveRequestForm = document.querySelector('#community-reject-leave-request-form');
  const rejectLeaveRequestNote = document.querySelector('#community-reject-leave-request-note');
  const rejectLeaveRequestMessage = document.querySelector('#community-reject-leave-request-message');
  const rejectLeaveRequestSubmit = document.querySelector('#community-reject-leave-request-submit');
  const leaderTitleModal = document.querySelector('#community-leader-title-modal');
  const leaderTitleClose = document.querySelector('#community-leader-title-close');
  const leaderTitleCancel = document.querySelector('#community-leader-title-cancel');
  const leaderTitleForm = document.querySelector('#community-leader-title-form');
  const leaderTitleType = document.querySelector('#community-leader-title-type');
  const leaderTitleName = document.querySelector('#community-leader-title-name');
  const leaderTitleEmail = document.querySelector('#community-leader-title-email');
  const leaderTitleCurrent = document.querySelector('#community-leader-title-current');
  const leaderTitleInput = document.querySelector('#community-leader-title-input');
  const leaderTitleMessage = document.querySelector('#community-leader-title-message');
  const leaderTitleSubmit = document.querySelector('#community-leader-title-submit');

  const divisionFormModal = document.querySelector('#community-division-form-modal');
  const divisionForm = document.querySelector('#community-division-form');
  const divisionFormTitle = document.querySelector('#community-division-form-title');
  const divisionNameInput = document.querySelector('#community-division-name');
  const divisionDescriptionInput = document.querySelector('#community-division-description');
  const divisionFormMessage = document.querySelector('#community-division-form-message');
  const divisionFormSubmit = document.querySelector('#community-division-form-submit');
  const divisionFormClose = document.querySelector('#community-division-form-close');
  const divisionFormCancel = document.querySelector('#community-division-form-cancel');

  const closeModal = document.querySelector('#community-close-division-modal');
  const closeForm = document.querySelector('#community-close-division-form');
  const closeModalTitle = document.querySelector('#community-close-division-title');
  const closeMemberCount = document.querySelector('#community-close-member-count');
  const closeTargetSelect = document.querySelector('#community-close-target');
  const closeReasonInput = document.querySelector('#community-close-reason');
  const closeMessage = document.querySelector('#community-close-message');
  const closeSubmit = document.querySelector('#community-close-submit');
  const closeModalClose = document.querySelector('#community-close-division-close');
  const closeCancel = document.querySelector('#community-close-cancel');

  const leaderModal = document.querySelector('#community-leader-modal');
  const leaderModalClose = document.querySelector('#community-leader-modal-close');
  const leaderCancel = document.querySelector('#community-leader-cancel');
  const leaderSubmit = document.querySelector('#community-leader-submit');
  const leaderDivisionName = document.querySelector('#community-leader-division-name');
  const leaderModalTitle = document.querySelector('#community-leader-modal-title');
  const leaderMessage = document.querySelector('#community-leader-message');
  const candidateTableWrap = document.querySelector('#community-candidate-table-wrap');
  const candidateList = document.querySelector('#community-candidate-list');
  const candidateEmpty = document.querySelector('#community-candidate-empty');
  const candidateSearch = document.querySelector('#community-candidate-search');
  const candidateSearchType = document.querySelector('#community-candidate-search-type');
  const candidateSearchInput = document.querySelector('#community-candidate-search-input');
  const candidateCount = document.querySelector('#community-candidate-count');

  const STATUS_LABELS = {
    active: '운영중',
    inactive: '비활성',
    closed: '폐지',
    expired: '기간종료'
  };
  const STATUS_CLASSES = {
    active: 'bg-emerald-50 text-emerald-700',
    inactive: 'bg-amber-50 text-amber-700',
    closed: 'bg-slate-200 text-slate-700',
    expired: 'bg-slate-100 text-slate-600'
  };

  let divisions = [];
  let committees = [];
  let smallGroups = [];
  let currentDivision = null;
  let currentCandidates = [];
  let selectedProfileId = null;
  let editingDivision = null;
  let editingCommittee = null;
  let editingSmallGroup = null;
  let closingSmallGroup = null;
  let managedSmallGroup = null;
  let smallGroupMembers = [];
  let smallGroupMemberCandidates = [];
  let leaderManagedSmallGroup = null;
  let selectedSmallGroupLeaderProfileId = null;
  let smallGroupCoManagerMember = null;
  let closingCommittee = null;
  let managedCommittee = null;
  let committeeMembers = [];
  let committeeMemberCandidates = [];
  let leaderManagedCommittee = null;
  let committeeLeaderCandidates = [];
  let selectedCommitteeLeaderProfileId = null;
  let coManagerMember = null;
  let joinRequestOrganization = null;
  let joinRequests = [];
  let rejectingJoinRequest = null;
  let leaveRequestOrganization = null;
  let manageableLeaveRequests = [];
  let rejectingLeaveRequest = null;
  let leaveRequestSubmitting = false;
  let leaderTitleContext = null;
  let closingDivision = null;
  let isSaving = false;

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  function setMessage(element, message, type) {
    if (!message) {
      element.textContent = '';
      element.classList.add('hidden');
      return;
    }
    const styles = {
      success: 'rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700',
      error: 'rounded-lg bg-red-50 p-4 text-sm text-red-700',
      info: 'rounded-lg bg-blue-50 p-4 text-sm text-blue-700'
    };
    element.textContent = message;
    element.className = styles[type] || styles.info;
  }

  function normalizeId(value) {
    return value == null ? '' : String(value);
  }

  function getStatus(division) {
    const status = String(division.status || '').toLowerCase();
    if (Object.prototype.hasOwnProperty.call(STATUS_LABELS, status)) return status;
    if (division.active === true) return 'active';
    if (division.active === false) return 'inactive';
    return status || 'inactive';
  }

  function getDivisionId(division) {
    return division.division_id == null ? null : division.division_id;
  }

  function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(date).replace(/\. /g, '.').replace(/\.$/, '');
  }

  function formatDateTime(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return new Intl.DateTimeFormat('ko-KR', {
      year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false
    }).format(date).replace(/\. /g, '.').replace(/\.$/, '');
  }

  function formatOperationPeriod(startDate, endDate) {
    if (!startDate && !endDate) return '-';
    if (!startDate) return `~ ${formatDate(endDate)}`;
    return `${formatDate(startDate)} ~${endDate ? ` ${formatDate(endDate)}` : ''}`;
  }

  function formatSmallGroupOperationPeriod(startDate, endDate) {
    if (!startDate || !endDate) return '-';
    return `${formatDate(startDate)} ~ ${formatDate(endDate)}`;
  }

  function toDateInputValue(value) {
    if (!value) return '';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function getTodayDateValue() {
    return toDateInputValue(new Date());
  }

  function getUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Division name already exists')) {
      return '이미 같은 이름의 분과가 있습니다.';
    }
    if (message.includes('Target division must be active')) {
      return '회원 이관 대상은 현재 운영 중인 분과만 선택할 수 있습니다.';
    }
    if (message.includes('Closed division cannot be reactivated')) {
      return '폐지된 분과는 재활성화할 수 없습니다.';
    }
    return '분과 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getCommitteeUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Committee name already exists')) {
      return '이미 같은 이름의 위원회가 있습니다.';
    }
    if (message.includes('Invalid operation period')) {
      return '운영 종료일은 시작일보다 빠를 수 없습니다.';
    }
    if (message.includes('Closed committee cannot be modified')) {
      return '폐지된 위원회는 수정할 수 없습니다.';
    }
    return '위원회 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getSmallGroupUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Small group name is required')) return '소모임명을 입력해 주세요.';
    if (message.includes('Small group operation period is required')) return '운영 시작일과 종료일을 모두 입력해 주세요.';
    if (message.includes('Invalid operation period')) return '운영 종료일은 시작일보다 빠를 수 없습니다.';
    if (message.includes('Small group name already exists')) return '이미 같은 이름의 소모임이 있습니다.';
    if (message.includes('Small group not found')) return '소모임을 찾을 수 없습니다.';
    if (message.includes('Closed small group cannot be modified')) return '폐지된 소모임은 수정할 수 없습니다.';
    return '소모임 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getSmallGroupStatusUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Invalid action')) return '처리할 수 없는 요청입니다.';
    if (message.includes('Small group not found')) return '소모임을 찾을 수 없습니다.';
    if (message.includes('Closed small group cannot be deactivated')) return '폐지된 소모임은 비활성화할 수 없습니다.';
    if (message.includes('Expired small group cannot be deactivated')) return '기간종료 소모임은 비활성화할 수 없습니다.';
    if (message.includes('Closed small group cannot be reactivated')) return '폐지된 소모임은 다시 활성화할 수 없습니다.';
    if (message.includes('Small group operation period is required')) return '운영기간 정보가 필요합니다.';
    if (message.includes('Small group operation period has ended')) return '운영 종료일을 연장한 뒤 다시 활성화해 주세요.';
    if (message.includes('Small group is already closed')) return '이미 폐지된 소모임입니다.';
    return '소모임 상태 변경 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getCommitteeStatusMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Invalid action')) return '처리할 수 없는 요청입니다.';
    if (message.includes('Committee not found')) return '위원회를 찾을 수 없습니다.';
    if (message.includes('Closed committee cannot be deactivated')) return '폐지된 위원회는 비활성화할 수 없습니다.';
    if (message.includes('Closed committee cannot be reactivated')) return '폐지된 위원회는 다시 활성화할 수 없습니다.';
    return '위원회 상태 변경 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getCommitteeMemberMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Committee not found')) return '위원회를 찾을 수 없습니다.';
    if (message.includes('Active committee not found') || message.includes('Committee is not active')) {
      return '운영 중인 위원회에만 새 위원을 추가할 수 있습니다.';
    }
    if (message.includes('Profile not found')) return '회원을 찾을 수 없습니다.';
    if (message.includes('Member already exists')) return '이미 이 위원회에 소속된 회원입니다.';
    if (message.includes('Active committee member not found')) return '현재 위원 정보를 찾을 수 없습니다.';
    if (message.includes('Current leader cannot be removed')) return '현재 위원장은 바로 제외할 수 없습니다. 먼저 위원장을 변경해 주세요.';
    if (message.includes('Invalid search type')) return '검색 기준이 올바르지 않습니다.';
    if (message.includes('Search query is required')) return '검색어를 입력해 주세요.';
    return '위원 관리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  async function loadLeaderCandidates(organizationId) {
    const { data, error } = await window.supabaseClient.rpc(
      'get_admin_community_leader_candidates',
      { p_organization_id: organizationId }
    );
    if (error) throw error;
    return data || [];
  }

  function createMetric(label, value, detail) {
    const wrapper = document.createElement('div');
    wrapper.className = 'rounded-lg bg-slate-50 p-4';
    const labelElement = document.createElement('p');
    labelElement.className = 'text-xs font-semibold text-slate-500';
    labelElement.textContent = label;
    const valueElement = document.createElement('p');
    valueElement.className = 'mt-1 font-semibold text-slate-900';
    valueElement.textContent = value;
    wrapper.append(labelElement, valueElement);
    if (detail) {
      const detailElement = document.createElement('p');
      detailElement.className = 'mt-1 text-xs text-slate-500';
      detailElement.textContent = detail;
      wrapper.appendChild(detailElement);
    }
    return wrapper;
  }

  function createActionButton(label, action, division, style) {
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.action = action;
    button.dataset.organizationId = normalizeId(division.id);
    button.className = style;
    button.textContent = label;
    return button;
  }

  function renderDivisions() {
    divisionList.replaceChildren();
    const selectedStatus = statusFilter.value;
    const filteredDivisions = divisions.filter(function(division) {
      return selectedStatus === 'all' || division.currentStatus === selectedStatus;
    });
    divisionCount.textContent = `${filteredDivisions.length.toLocaleString('ko-KR')}개`;

    if (filteredDivisions.length === 0) {
      divisionList.classList.add('hidden');
      divisionEmpty.textContent = selectedStatus === 'all'
        ? '등록된 분과가 없습니다.'
        : '선택한 상태의 분과가 없습니다.';
      divisionEmpty.classList.remove('hidden');
      return;
    }

    divisionEmpty.classList.add('hidden');
    divisionList.classList.remove('hidden');
    filteredDivisions.forEach(function(division) {
      const card = document.createElement('article');
      card.className = 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm';

      const header = document.createElement('div');
      header.className = 'flex items-start justify-between gap-4';
      const headingWrap = document.createElement('div');
      const headingRow = document.createElement('div');
      headingRow.className = 'flex flex-wrap items-center gap-2';
      const heading = document.createElement('h4');
      heading.className = 'text-xl font-bold';
      heading.textContent = division.name || '-';
      const statusBadge = document.createElement('span');
      statusBadge.className = `rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLASSES[division.currentStatus] || STATUS_CLASSES.expired}`;
      statusBadge.textContent = STATUS_LABELS[division.currentStatus] || division.currentStatus || '-';
      headingRow.append(heading, statusBadge);
      const description = document.createElement('p');
      description.className = 'mt-2 text-sm leading-6 text-slate-500';
      description.textContent = division.description || '등록된 설명이 없습니다.';
      headingWrap.append(headingRow, description);
      header.appendChild(headingWrap);

      const leaderName = division.leader && division.leader.profile
        ? division.leader.profile.name || '-'
        : '미지정';
      const leaderTitle = division.leader
        ? division.leader.position_title || '분과장'
        : '';
      const metrics = document.createElement('div');
      metrics.className = 'mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4';
      metrics.append(
        createMetric('현재 소속회원', `${division.memberCount.toLocaleString('ko-KR')}명`),
        createMetric('현재 분과장', leaderName, leaderTitle),
        createMetric('공동운영자', `${division.coManagerCount.toLocaleString('ko-KR')}명`),
        createMetric('운영 시작일', formatDate(division.started_at))
      );

      const actions = document.createElement('div');
      actions.className = 'mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4';
      if (division.currentStatus === 'active') {
        actions.append(
          createActionButton(division.leader ? '분과장 변경' : '분과장 지정', 'leader', division, 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-blue-50'),
          createActionButton('수정', 'edit', division, 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50'),
          createActionButton('비활성화', 'deactivate', division, 'rounded-lg border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50'),
          createActionButton('폐지', 'close', division, 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50')
        );
        if (division.leader) {
          actions.append(
            createActionButton('직책명 수정', 'edit-leader-title', division, 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50'),
            createActionButton('지정 해제', 'unset-leader', division, 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50')
          );
        }
      } else if (division.currentStatus === 'inactive') {
        actions.append(
          createActionButton('수정', 'edit', division, 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50'),
          createActionButton('재활성화', 'reactivate', division, 'rounded-lg border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50'),
          createActionButton('폐지', 'close', division, 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50')
        );
      }

      card.append(header, metrics);
      if (actions.childElementCount > 0) card.appendChild(actions);
      divisionList.appendChild(card);
    });
  }

  async function loadDivisions() {
    setMessage(pageMessage, '분과 정보를 불러오고 있습니다.', 'info');
    divisionList.classList.add('hidden');
    divisionEmpty.classList.add('hidden');
    try {
      const { data: divisionRows, error: divisionError } = await window.supabaseClient.rpc(
        'get_admin_community_divisions'
      );
      if (divisionError) throw divisionError;

      divisions = (divisionRows || []).map(function(division) {
        const parsedMemberCount = Number(division.current_member_count);
        const parsedCoManagerCount = Number(division.co_manager_count);
        const leader = division.leader_profile_id == null
          ? null
          : {
              profile_id: division.leader_profile_id,
              position_title: division.leader_position_title,
              profile: {
                id: division.leader_profile_id,
                member_number: division.leader_member_number,
                name: division.leader_name
              }
            };
        return {
          id: division.organization_id,
          division_id: division.division_id,
          name: division.division_name,
          description: division.description,
          status: division.organization_status,
          currentStatus: division.organization_status,
          active: division.active,
          started_at: division.operation_start_date,
          ended_at: division.operation_end_date,
          memberCount: Number.isFinite(parsedMemberCount) ? Math.max(0, parsedMemberCount) : 0,
          leader,
          coManagerCount: Number.isFinite(parsedCoManagerCount) ? Math.max(0, parsedCoManagerCount) : 0
        };
      });
      renderDivisions();
      setMessage(pageMessage, '', 'info');
    } catch (error) {
      logError('분과 목록 조회', error);
      divisions = [];
      divisionList.replaceChildren();
      divisionList.classList.add('hidden');
      divisionEmpty.classList.add('hidden');
      divisionCount.textContent = '-';
      setMessage(pageMessage, '분과 정보를 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
    }
  }

  function findCommittee(organizationId) {
    return committees.find(function(committee) {
      return normalizeId(committee.id) === normalizeId(organizationId);
    }) || null;
  }

  function renderCommittees() {
    committeeList.replaceChildren();
    const selectedStatus = committeeStatusFilter.value;
    const filteredCommittees = committees.filter(function(committee) {
      return selectedStatus === 'all' || committee.currentStatus === selectedStatus;
    });
    committeeCount.textContent = `${filteredCommittees.length.toLocaleString('ko-KR')}개`;

    if (filteredCommittees.length === 0) {
      committeeList.classList.add('hidden');
      committeeEmpty.textContent = selectedStatus === 'all'
        ? '등록된 위원회가 없습니다.'
        : '선택한 상태의 위원회가 없습니다.';
      committeeEmpty.classList.remove('hidden');
      return;
    }

    committeeEmpty.classList.add('hidden');
    committeeList.classList.remove('hidden');
    filteredCommittees.forEach(function(committee) {
      const card = document.createElement('article');
      card.className = 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm';
      const header = document.createElement('div');
      header.className = 'flex flex-wrap items-start justify-between gap-4';
      const headingWrap = document.createElement('div');
      const headingRow = document.createElement('div');
      headingRow.className = 'flex flex-wrap items-center gap-2';
      const heading = document.createElement('h4');
      heading.className = 'text-xl font-bold';
      heading.textContent = committee.name || '-';
      const statusBadge = document.createElement('span');
      statusBadge.className = `rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLASSES[committee.currentStatus] || STATUS_CLASSES.expired}`;
      statusBadge.textContent = STATUS_LABELS[committee.currentStatus] || committee.currentStatus || '-';
      headingRow.append(heading, statusBadge);
      const description = document.createElement('p');
      description.className = 'mt-2 text-sm leading-6 text-slate-500';
      description.textContent = committee.description || '등록된 설명이 없습니다.';
      headingWrap.append(headingRow, description);
      header.appendChild(headingWrap);

      const leaderName = committee.leader && committee.leader.profile
        ? committee.leader.profile.name || '-'
        : '미지정';
      const leaderTitle = committee.leader
        ? committee.leader.position_title || '위원장'
        : '';
      const metrics = document.createElement('div');
      metrics.className = 'mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4';
      metrics.append(
        createMetric('운영기간', formatOperationPeriod(committee.operationStartDate, committee.operationEndDate)),
        createMetric('현재 위원 수', `${committee.memberCount.toLocaleString('ko-KR')}명`),
        createMetric('현재 위원장', leaderName, leaderTitle),
        createMetric('공동운영자', `${committee.coManagerCount.toLocaleString('ko-KR')}명`)
      );
      card.append(header, metrics);

      if (committee.currentStatus !== 'closed') {
        const actions = document.createElement('div');
        actions.className = 'mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4';
        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.dataset.committeeAction = 'edit';
        editButton.dataset.organizationId = normalizeId(committee.id);
        editButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50';
        editButton.textContent = '수정';
        const leaderButton = document.createElement('button');
        leaderButton.type = 'button';
        leaderButton.dataset.committeeAction = 'leader';
        leaderButton.dataset.organizationId = normalizeId(committee.id);
        leaderButton.className = 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-blue-50';
        leaderButton.textContent = committee.leader ? '위원장 변경' : '위원장 지정';
        const editLeaderTitleButton = document.createElement('button');
        editLeaderTitleButton.type = 'button'; editLeaderTitleButton.dataset.committeeAction = 'edit-leader-title'; editLeaderTitleButton.dataset.organizationId = normalizeId(committee.id);
        editLeaderTitleButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50'; editLeaderTitleButton.textContent = '직책명 수정';
        const unsetLeaderButton = document.createElement('button');
        unsetLeaderButton.type = 'button'; unsetLeaderButton.dataset.committeeAction = 'unset-leader'; unsetLeaderButton.dataset.organizationId = normalizeId(committee.id);
        unsetLeaderButton.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50'; unsetLeaderButton.textContent = '지정 해제';
        const manageMembersButton = document.createElement('button');
        manageMembersButton.type = 'button';
        manageMembersButton.dataset.committeeAction = 'members';
        manageMembersButton.dataset.organizationId = normalizeId(committee.id);
        manageMembersButton.className = 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-blue-50';
        manageMembersButton.textContent = '위원 관리';
        const joinRequestsButton = document.createElement('button');
        joinRequestsButton.type = 'button';
        joinRequestsButton.dataset.committeeAction = 'join-requests';
        joinRequestsButton.dataset.organizationId = normalizeId(committee.id);
        joinRequestsButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50';
        const leaveRequestsButton = document.createElement('button');
        leaveRequestsButton.type = 'button';
        leaveRequestsButton.dataset.committeeAction = 'leave-requests';
        leaveRequestsButton.dataset.organizationId = normalizeId(committee.id);
        leaveRequestsButton.className = 'rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50';
        leaveRequestsButton.textContent = '탈퇴신청';
        joinRequestsButton.textContent = '가입신청 관리';
        const statusButton = document.createElement('button');
        statusButton.type = 'button';
        statusButton.dataset.committeeAction = committee.currentStatus === 'active' ? 'deactivate' : 'reactivate';
        statusButton.dataset.organizationId = normalizeId(committee.id);
        statusButton.className = committee.currentStatus === 'active'
          ? 'rounded-lg border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50'
          : 'rounded-lg border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50';
        statusButton.textContent = committee.currentStatus === 'active' ? '비활성화' : '재활성화';
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.dataset.committeeAction = 'close';
        closeButton.dataset.organizationId = normalizeId(committee.id);
        closeButton.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50';
        closeButton.textContent = '폐지';
        actions.append(editButton, leaderButton);
        if (committee.leader) actions.append(editLeaderTitleButton, unsetLeaderButton);
        actions.append(manageMembersButton, joinRequestsButton, leaveRequestsButton, statusButton, closeButton);
        card.appendChild(actions);
      }
      committeeList.appendChild(card);
    });
  }

  async function loadCommittees() {
    setMessage(pageMessage, '위원회 정보를 불러오고 있습니다.', 'info');
    committeeList.classList.add('hidden');
    committeeEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_admin_community_committees');
      if (error) throw error;
      committees = (data || []).map(function(committee) {
        const memberCount = Number(committee.current_member_count);
        const coManagerCount = Number(committee.co_manager_count);
        const leader = committee.leader_profile_id == null
          ? null
          : {
              profile_id: committee.leader_profile_id,
              position_title: committee.leader_position_title,
              profile: {
                member_number: committee.leader_member_number,
                name: committee.leader_name
              }
            };
        return {
          id: committee.organization_id,
          name: committee.committee_name,
          description: committee.description,
          currentStatus: committee.organization_status,
          active: committee.active,
          operationStartDate: committee.operation_start_date,
          operationEndDate: committee.operation_end_date,
          memberCount: Number.isFinite(memberCount) ? Math.max(0, memberCount) : 0,
          leader,
          coManagerCount: Number.isFinite(coManagerCount) ? Math.max(0, coManagerCount) : 0
        };
      });
      renderCommittees();
      setMessage(pageMessage, '', 'info');
    } catch (error) {
      logError('위원회 목록 조회', error);
      committees = [];
      committeeList.replaceChildren();
      committeeList.classList.add('hidden');
      committeeEmpty.classList.add('hidden');
      committeeCount.textContent = '-';
      setMessage(pageMessage, '위원회 정보를 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
    }
  }

  function openCreateCommittee() {
    editingCommittee = null;
    committeeForm.reset();
    committeeStartDateInput.value = getTodayDateValue();
    committeeFormTitle.textContent = '위원회 추가';
    committeeFormSubmit.textContent = '추가';
    setMessage(committeeFormMessage, '', 'info');
    showModal(committeeFormModal);
    committeeNameInput.focus();
  }

  function openEditCommittee(committee) {
    editingCommittee = committee;
    committeeNameInput.value = committee.name || '';
    committeeDescriptionInput.value = committee.description || '';
    committeeStartDateInput.value = toDateInputValue(committee.operationStartDate);
    committeeEndDateInput.value = toDateInputValue(committee.operationEndDate);
    committeeFormTitle.textContent = '위원회 수정';
    committeeFormSubmit.textContent = '수정 저장';
    setMessage(committeeFormMessage, '', 'info');
    showModal(committeeFormModal);
    committeeNameInput.focus();
  }

  function closeCommitteeFormModal() {
    if (isSaving) return;
    hideModal(committeeFormModal);
    editingCommittee = null;
    committeeForm.reset();
  }

  async function submitCommitteeForm(event) {
    event.preventDefault();
    if (isSaving) return;
    const name = committeeNameInput.value.trim();
    const description = committeeDescriptionInput.value.trim();
    const startDate = committeeStartDateInput.value;
    const endDate = committeeEndDateInput.value;
    if (!name || !startDate) {
      setMessage(committeeFormMessage, '위원회명과 운영 시작일을 입력해 주세요.', 'error');
      return;
    }
    if (endDate && endDate < startDate) {
      setMessage(committeeFormMessage, '운영 종료일은 시작일보다 빠를 수 없습니다.', 'error');
      return;
    }
    const wasEditing = Boolean(editingCommittee);
    if (wasEditing && !editingCommittee.id) {
      setMessage(committeeFormMessage, '위원회 정보를 확인할 수 없습니다.', 'error');
      return;
    }

    isSaving = true;
    committeeFormSubmit.disabled = true;
    committeeFormClose.disabled = true;
    committeeFormCancel.disabled = true;
    committeeFormSubmit.textContent = '저장 중...';
    try {
      const rpcName = wasEditing ? 'update_admin_committee' : 'create_admin_committee';
      const params = wasEditing
        ? {
            p_organization_id: editingCommittee.id,
            p_name: name,
            p_description: description || null,
            p_operation_start_date: startDate,
            p_operation_end_date: endDate || null
          }
        : {
            p_name: name,
            p_description: description || null,
            p_operation_start_date: startDate,
            p_operation_end_date: endDate || null
          };
      const { error } = await window.supabaseClient.rpc(rpcName, params);
      if (error) throw error;
      hideModal(committeeFormModal);
      editingCommittee = null;
      committeeForm.reset();
      await loadCommittees();
      setMessage(pageMessage, wasEditing ? '위원회 정보가 수정되었습니다.' : '위원회가 추가되었습니다.', 'success');
    } catch (error) {
      logError(wasEditing ? 'update_admin_committee RPC' : 'create_admin_committee RPC', error);
      setMessage(committeeFormMessage, getCommitteeUserMessage(error), 'error');
    } finally {
      isSaving = false;
      committeeFormSubmit.disabled = false;
      committeeFormClose.disabled = false;
      committeeFormCancel.disabled = false;
      committeeFormSubmit.textContent = wasEditing ? '수정 저장' : '추가';
    }
  }

  async function changeCommitteeStatus(committee, action, button) {
    const confirmation = action === 'deactivate'
      ? '이 위원회를 비활성화하시겠습니까?\n현재 위원과 활동 이력은 유지됩니다.'
      : '이 위원회를 다시 활성화하시겠습니까?';
    if (!window.confirm(confirmation)) return;

    button.disabled = true;
    const originalLabel = button.textContent;
    button.textContent = '처리 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_committee_status', {
        p_organization_id: committee.id,
        p_action: action,
        p_close_reason: null
      });
      if (error) throw error;
      await loadCommittees();
      setMessage(
        pageMessage,
        action === 'deactivate' ? '위원회가 비활성화되었습니다.' : '위원회가 활성화되었습니다.',
        'success'
      );
    } catch (error) {
      logError('set_admin_committee_status RPC', error);
      setMessage(pageMessage, getCommitteeStatusMessage(error), 'error');
      button.disabled = false;
      button.textContent = originalLabel;
    }
  }

  function openCloseCommittee(committee) {
    closingCommittee = committee;
    closeCommitteeModalTitle.textContent = `${committee.name || '위원회'} 폐지`;
    closeCommitteeReasonInput.value = '';
    setMessage(closeCommitteeMessage, '', 'info');
    showModal(closeCommitteeModal);
  }

  function closeCloseCommitteeModal() {
    if (isSaving) return;
    hideModal(closeCommitteeModal);
    closingCommittee = null;
    closeCommitteeForm.reset();
  }

  async function submitCloseCommittee(event) {
    event.preventDefault();
    if (isSaving || !closingCommittee) return;
    if (!window.confirm(`'${closingCommittee.name || '위원회'}'를 폐지하시겠습니까?\n\n이 작업은 일반 화면에서 되돌릴 수 없습니다.`)) return;

    isSaving = true;
    closeCommitteeSubmit.disabled = true;
    closeCommitteeModalClose.disabled = true;
    closeCommitteeCancel.disabled = true;
    closeCommitteeSubmit.textContent = '처리 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_committee_status', {
        p_organization_id: closingCommittee.id,
        p_action: 'close',
        p_close_reason: closeCommitteeReasonInput.value.trim() || null
      });
      if (error) throw error;
      hideModal(closeCommitteeModal);
      closingCommittee = null;
      closeCommitteeForm.reset();
      await loadCommittees();
      setMessage(pageMessage, '위원회가 폐지되었습니다.', 'success');
    } catch (error) {
      logError('set_admin_committee_status close RPC', error);
      setMessage(closeCommitteeMessage, getCommitteeStatusMessage(error), 'error');
    } finally {
      isSaving = false;
      closeCommitteeModalClose.disabled = false;
      closeCommitteeCancel.disabled = false;
      closeCommitteeSubmit.disabled = false;
      closeCommitteeSubmit.textContent = '위원회 폐지';
    }
  }

  function getCommitteeMemberRole(member) {
    if (member.is_current_leader === true || member.organization_role === 'leader' || member.role === 'leader') return 'leader';
    if (member.organization_role === 'co_manager' || member.role === 'co_manager') return 'co_manager';
    return 'member';
  }

  function getCommitteeMemberRoleLabel(member) {
    const labels = { leader: '위원장', co_manager: '공동운영자', member: '위원' };
    const roleLabel = labels[getCommitteeMemberRole(member)];
    const title = member.position_title || '';
    return title && title !== roleLabel ? `${roleLabel} · ${title}` : roleLabel;
  }

  function getMemberStartDate(member) {
    return member.participation_start_date || member.joined_at || member.started_at || member.member_started_at || null;
  }

  function updateCurrentMemberSearchPlaceholder() {
    currentMembersSearchInput.placeholder = currentMembersSearchType.value === 'email'
      ? '이메일을 입력하세요'
      : '성명을 입력하세요';
  }

  function getFilteredCommitteeMembers() {
    const keyword = currentMembersSearchInput.value.trim().toLocaleLowerCase('ko-KR');
    if (!keyword) return committeeMembers;
    const field = currentMembersSearchType.value === 'email' ? 'email' : 'name';
    return committeeMembers.filter(function(member) {
      return String(member[field] || '').toLocaleLowerCase('ko-KR').includes(keyword);
    });
  }

  function renderCurrentCommitteeMembers() {
    currentMembersList.replaceChildren();
    const filteredMembers = getFilteredCommitteeMembers();
    const isSearching = Boolean(currentMembersSearchInput.value.trim());
    committeeMembersCount.textContent = `현재 위원 ${committeeMembers.length.toLocaleString('ko-KR')}명`;
    currentMembersResultCount.textContent = isSearching
      ? `검색 결과 ${filteredMembers.length.toLocaleString('ko-KR')}명`
      : `현재 위원 ${committeeMembers.length.toLocaleString('ko-KR')}명`;

    if (filteredMembers.length === 0) {
      currentMembersTableWrap.classList.add('hidden');
      currentMembersEmpty.textContent = committeeMembers.length === 0
        ? '현재 위원이 없습니다.'
        : '검색 조건에 해당하는 위원이 없습니다.';
      currentMembersEmpty.classList.remove('hidden');
      return;
    }

    currentMembersEmpty.classList.add('hidden');
    currentMembersTableWrap.classList.remove('hidden');
    filteredMembers.forEach(function(member) {
      const row = document.createElement('tr');
      const values = [
        member.member_number || '-',
        member.name || '-',
        member.email || '-',
        member.affiliation || '-',
        getCommitteeMemberRoleLabel(member),
        formatDate(getMemberStartDate(member))
      ];
      values.forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`;
        cell.textContent = value;
        row.appendChild(cell);
      });
      const actionCell = document.createElement('td');
      actionCell.className = 'px-3 py-3 text-sm';
      const role = getCommitteeMemberRole(member);
      if (role === 'leader') {
        const notice = document.createElement('span');
        notice.className = 'text-xs text-slate-500';
        notice.textContent = '위원장 변경 후 제외 가능';
        actionCell.appendChild(notice);
      } else {
        if (role === 'co_manager') {
          const unsetButton = document.createElement('button');
          unsetButton.type = 'button';
          unsetButton.dataset.committeeMemberAction = 'unset-co-manager';
          unsetButton.dataset.profileId = normalizeId(member.profile_id);
          unsetButton.className = 'mr-2 rounded-lg border border-amber-300 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50';
          unsetButton.textContent = '공동운영자 해제';
          actionCell.appendChild(unsetButton);
        } else {
          const setButton = document.createElement('button');
          setButton.type = 'button';
          setButton.dataset.committeeMemberAction = 'set-co-manager';
          setButton.dataset.profileId = normalizeId(member.profile_id);
          setButton.className = 'mr-2 rounded-lg border border-[#0066CC] px-3 py-1.5 text-xs font-semibold text-[#0066CC] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50';
          setButton.textContent = '공동운영자 지정';
          actionCell.appendChild(setButton);
        }
        const removeButton = document.createElement('button');
        removeButton.type = 'button';
        removeButton.dataset.committeeMemberAction = 'remove';
        removeButton.dataset.profileId = normalizeId(member.profile_id);
        removeButton.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50';
        removeButton.textContent = '제외';
        actionCell.appendChild(removeButton);
      }
      row.appendChild(actionCell);
      currentMembersList.appendChild(row);
    });
  }

  function renderCommitteeMemberCandidates() {
    committeeMemberSearchResultList.replaceChildren();
    if (committeeMemberCandidates.length === 0) {
      committeeMemberSearchResultWrap.classList.add('hidden');
      committeeMemberSearchEmpty.textContent = '검색 조건에 해당하는 추가 가능 회원이 없습니다.';
      committeeMemberSearchEmpty.classList.remove('hidden');
      return;
    }
    committeeMemberSearchEmpty.classList.add('hidden');
    committeeMemberSearchResultWrap.classList.remove('hidden');
    committeeMemberCandidates.forEach(function(candidate) {
      const row = document.createElement('tr');
      [candidate.member_number || '-', candidate.name || '-', candidate.email || '-', candidate.affiliation || '-'].forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`;
        cell.textContent = value;
        row.appendChild(cell);
      });
      const positionCell = document.createElement('td');
      positionCell.className = 'px-3 py-3';
      const positionInput = document.createElement('input');
      positionInput.type = 'text';
      positionInput.maxLength = 100;
      positionInput.dataset.positionTitle = 'true';
      positionInput.className = 'w-36 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-[#0066CC] focus:outline-none';
      positionInput.placeholder = '예: 홍보위원';
      positionCell.appendChild(positionInput);
      const actionCell = document.createElement('td');
      actionCell.className = 'px-3 py-3';
      const addButton = document.createElement('button');
      addButton.type = 'button';
      addButton.dataset.committeeMemberAction = 'add';
      addButton.dataset.profileId = normalizeId(candidate.profile_id);
      addButton.className = 'rounded-lg border border-[#0066CC] px-3 py-1.5 text-xs font-semibold text-[#0066CC] hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50';
      addButton.textContent = '추가';
      actionCell.appendChild(addButton);
      row.append(positionCell, actionCell);
      committeeMemberSearchResultList.appendChild(row);
    });
  }

  async function loadCommitteeMembers() {
    if (!managedCommittee) return;
    currentMembersTableWrap.classList.add('hidden');
    currentMembersEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_admin_committee_members', {
        p_organization_id: managedCommittee.id
      });
      if (error) throw error;
      committeeMembers = data || [];
      renderCurrentCommitteeMembers();
    } catch (error) {
      logError('get_admin_committee_members RPC', error);
      committeeMembers = [];
      currentMembersList.replaceChildren();
      currentMembersTableWrap.classList.add('hidden');
      currentMembersEmpty.textContent = '현재 위원 정보를 불러오지 못했습니다. 다시 시도해 주세요.';
      currentMembersEmpty.classList.remove('hidden');
      setMessage(committeeMembersMessage, getCommitteeMemberMessage(error), 'error');
    }
  }

  function openCommitteeMembers(committee) {
    if (committee.currentStatus === 'closed') return;
    managedCommittee = committee;
    committeeMembers = [];
    committeeMemberCandidates = [];
    committeeMembersName.textContent = committee.name || '-';
    committeeMembersCount.textContent = '현재 위원 0명';
    currentMembersSearchType.value = 'name';
    currentMembersSearchInput.value = '';
    updateCurrentMemberSearchPlaceholder();
    currentMembersResultCount.textContent = '';
    currentMembersList.replaceChildren();
    currentMembersEmpty.classList.add('hidden');
    committeeMemberSearchForm.reset();
    committeeMemberSearchType.value = 'name';
    committeeMemberSearchInput.placeholder = '성명을 입력하세요';
    committeeMemberSearchResultList.replaceChildren();
    committeeMemberSearchResultWrap.classList.add('hidden');
    committeeMemberSearchEmpty.classList.add('hidden');
    const canAddMembers = committee.currentStatus === 'active';
    addCommitteeMemberSection.classList.toggle('hidden', !canAddMembers);
    addCommitteeMemberDisabled.classList.toggle('hidden', canAddMembers);
    setMessage(committeeMembersMessage, '', 'info');
    showModal(committeeMembersModal);
    loadCommitteeMembers();
  }

  function closeCommitteeMembersModal() {
    if (isSaving) return;
    hideModal(committeeMembersModal);
    managedCommittee = null;
    committeeMembers = [];
    committeeMemberCandidates = [];
    currentMembersList.replaceChildren();
    committeeMemberSearchResultList.replaceChildren();
    setMessage(committeeMembersMessage, '', 'info');
  }

  async function searchCommitteeMemberCandidates(event) {
    event.preventDefault();
    if (!managedCommittee) return;
    const query = committeeMemberSearchInput.value.trim();
    if (!query) {
      setMessage(committeeMembersMessage, '검색어를 입력해 주세요.', 'error');
      committeeMemberSearchInput.focus();
      return;
    }
    committeeMemberSearchSubmit.disabled = true;
    committeeMemberSearchSubmit.textContent = '검색 중...';
    try {
      const { data, error } = await window.supabaseClient.rpc('search_admin_committee_member_candidates', {
        p_organization_id: managedCommittee.id,
        p_search_type: committeeMemberSearchType.value,
        p_search_query: query
      });
      if (error) throw error;
      committeeMemberCandidates = data || [];
      renderCommitteeMemberCandidates();
      setMessage(committeeMembersMessage, '', 'info');
    } catch (error) {
      logError('search_admin_committee_member_candidates RPC', error);
      committeeMemberCandidates = [];
      renderCommitteeMemberCandidates();
      setMessage(committeeMembersMessage, getCommitteeMemberMessage(error), 'error');
    } finally {
      committeeMemberSearchSubmit.disabled = false;
      committeeMemberSearchSubmit.textContent = '검색';
    }
  }

  async function addCommitteeMember(button) {
    if (!managedCommittee || managedCommittee.currentStatus !== 'active') return;
    const profileId = button.dataset.profileId;
    const candidate = committeeMemberCandidates.find(function(item) {
      return normalizeId(item.profile_id) === normalizeId(profileId);
    });
    if (!candidate) return;
    const positionInput = button.closest('tr').querySelector('input[data-position-title]');
    button.disabled = true;
    button.textContent = '추가 중...';
    try {
      const { error } = await window.supabaseClient.rpc('add_admin_committee_member', {
        p_organization_id: managedCommittee.id,
        p_profile_id: candidate.profile_id,
        p_position_title: positionInput.value.trim() || null
      });
      if (error) throw error;
      committeeMemberCandidates = committeeMemberCandidates.filter(function(item) {
        return normalizeId(item.profile_id) !== normalizeId(candidate.profile_id);
      });
      renderCommitteeMemberCandidates();
      await loadCommitteeMembers();
      await loadCommittees();
      setMessage(committeeMembersMessage, '위원이 추가되었습니다.', 'success');
    } catch (error) {
      logError('add_admin_committee_member RPC', error);
      setMessage(committeeMembersMessage, getCommitteeMemberMessage(error), 'error');
      button.disabled = false;
      button.textContent = '추가';
    }
  }

  async function removeCommitteeMember(button) {
    if (!managedCommittee) return;
    const profileId = button.dataset.profileId;
    const member = committeeMembers.find(function(item) {
      return normalizeId(item.profile_id) === normalizeId(profileId);
    });
    if (!member) return;
    const role = getCommitteeMemberRole(member);
    if (role === 'leader') {
      setMessage(committeeMembersMessage, '현재 위원장은 바로 제외할 수 없습니다. 먼저 위원장을 변경해 주세요.', 'error');
      return;
    }
    const confirmation = role === 'co_manager'
      ? '이 공동운영자를 위원회에서 제외하시겠습니까?\n공동운영자 직책 이력도 종료됩니다.'
      : '이 위원을 위원회에서 제외하시겠습니까?';
    if (!window.confirm(confirmation)) return;
    button.disabled = true;
    button.textContent = '제외 중...';
    try {
      const { error } = await window.supabaseClient.rpc('remove_admin_committee_member', {
        p_organization_id: managedCommittee.id,
        p_profile_id: member.profile_id
      });
      if (error) throw error;
      await loadCommitteeMembers();
      await loadCommittees();
      setMessage(committeeMembersMessage, '위원이 제외되었습니다.', 'success');
    } catch (error) {
      logError('remove_admin_committee_member RPC', error);
      setMessage(committeeMembersMessage, getCommitteeMemberMessage(error), 'error');
      button.disabled = false;
      button.textContent = '제외';
    }
  }

  function getCoManagerUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Organization not found')) return '위원회를 찾을 수 없습니다.';
    if (message.includes('Closed organization cannot be modified')) return '폐지된 위원회는 변경할 수 없습니다.';
    if (message.includes('Candidate is not a current organization member')) return '현재 위원회 소속 위원만 공동운영자로 지정할 수 있습니다.';
    if (message.includes('Current leader cannot be co-manager')) return '현재 위원장은 공동운영자로 지정할 수 없습니다.';
    if (message.includes('Active organization member not found')) return '현재 위원 정보를 찾을 수 없습니다.';
    if (message.includes('Member is not a co-manager')) return '현재 공동운영자가 아닙니다.';
    if (message.includes('Admin permission required')) return '관리자 권한이 필요합니다.';
    return '공동운영자 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function openCoManagerModal(member) {
    if (!managedCommittee || getCommitteeMemberRole(member) === 'leader') return;
    coManagerMember = member;
    coManagerMemberName.textContent = member.name || '-';
    coManagerMemberEmail.textContent = member.email || '-';
    const hasPosition = Boolean(member.position_title);
    coManagerCurrentPositionWrap.classList.toggle('hidden', !hasPosition);
    coManagerCurrentPosition.textContent = hasPosition ? member.position_title : '';
    coManagerPositionInput.value = '공동운영자';
    setMessage(coManagerMessage, '', 'info');
    showModal(coManagerModal);
    coManagerPositionInput.focus();
  }

  function closeCoManagerModal() {
    if (isSaving) return;
    hideModal(coManagerModal);
    coManagerMember = null;
    coManagerForm.reset();
  }

  async function submitCoManager(event) {
    event.preventDefault();
    if (isSaving || !managedCommittee || !coManagerMember) return;
    const positionTitle = coManagerPositionInput.value.trim() || '공동운영자';
    isSaving = true;
    coManagerSubmit.disabled = true;
    coManagerClose.disabled = true;
    coManagerCancel.disabled = true;
    coManagerSubmit.textContent = '저장 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_community_co_manager', {
        p_organization_id: managedCommittee.id,
        p_profile_id: coManagerMember.profile_id,
        p_position_title: positionTitle
      });
      if (error) throw error;
      hideModal(coManagerModal);
      coManagerMember = null;
      coManagerForm.reset();
      await loadCommitteeMembers();
      await loadCommittees();
      setMessage(committeeMembersMessage, '공동운영자로 지정되었습니다.', 'success');
    } catch (error) {
      logError('set_admin_community_co_manager RPC', error);
      setMessage(coManagerMessage, getCoManagerUserMessage(error), 'error');
    } finally {
      isSaving = false;
      coManagerClose.disabled = false;
      coManagerCancel.disabled = false;
      coManagerSubmit.disabled = false;
      coManagerSubmit.textContent = '지정';
    }
  }

  async function unsetCoManager(button) {
    if (!managedCommittee) return;
    const member = committeeMembers.find(function(item) {
      return normalizeId(item.profile_id) === normalizeId(button.dataset.profileId);
    });
    if (!member) return;
    if (!window.confirm('이 회원의 공동운영자 역할을 해제하시겠습니까?\n위원회 소속은 유지됩니다.')) return;
    button.disabled = true;
    button.textContent = '해제 중...';
    try {
      const { error } = await window.supabaseClient.rpc('unset_admin_community_co_manager', {
        p_organization_id: managedCommittee.id,
        p_profile_id: member.profile_id
      });
      if (error) throw error;
      await loadCommitteeMembers();
      await loadCommittees();
      setMessage(committeeMembersMessage, '공동운영자 역할이 해제되었습니다.', 'success');
    } catch (error) {
      logError('unset_admin_community_co_manager RPC', error);
      setMessage(committeeMembersMessage, getCoManagerUserMessage(error), 'error');
      button.disabled = false;
      button.textContent = '공동운영자 해제';
    }
  }

  function getJoinRequestUserMessage(error, type) {
    const message = error && error.message ? error.message : '';
    const label = type === 'small_group' ? '소모임' : '위원회';
    if (message.includes('Join request not found')) return '가입신청을 찾을 수 없습니다.';
    if (message.includes('Join request is not pending')) return '이미 처리된 가입신청입니다.';
    if (message.includes('Organization is not a committee')) return `${label} 가입신청이 아닙니다.`;
    if (message.includes('Organization is not accepting new members')) return '현재 상태에서는 신규 가입을 승인할 수 없습니다.';
    if (message.includes('Small group operation period has ended')) return '운영기간이 종료되어 신규 가입을 승인할 수 없습니다.';
    if (message.includes('Closed organization cannot process join requests')) return `폐지된 ${label}에서는 가입신청을 처리할 수 없습니다.`;
    if (message.includes('Organization management permission required')) return '가입신청을 처리할 권한이 없습니다.';
    if (message.includes('Invalid decision')) return '처리할 수 없는 요청입니다.';
    if (message.includes('Organization not found')) return `${label}를 찾을 수 없습니다.`;
    return '가입신청 처리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getJoinRequestValue(request, names) {
    for (const name of names) {
      if (request[name] != null && request[name] !== '') return request[name];
    }
    return null;
  }

  function renderJoinRequests() {
    joinRequestsList.replaceChildren();
    if (joinRequests.length === 0) {
      joinRequestsTableWrap.classList.add('hidden');
      joinRequestsEmpty.classList.remove('hidden');
      return;
    }
    joinRequestsEmpty.classList.add('hidden');
    joinRequestsTableWrap.classList.remove('hidden');
    const canApprove = canApproveJoinRequests();
    joinRequests.forEach(function(request) {
      const row = document.createElement('tr');
      const values = [
        getJoinRequestValue(request, ['member_number']) || '-',
        getJoinRequestValue(request, ['name', 'applicant_name']) || '-',
        getJoinRequestValue(request, ['email', 'applicant_email']) || '-',
        getJoinRequestValue(request, ['affiliation', 'applicant_affiliation']) || '-',
        getJoinRequestValue(request, ['request_message', 'message']) || '-',
        formatDateTime(getJoinRequestValue(request, ['requested_at', 'created_at', 'applied_at']))
      ];
      values.forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`;
        cell.textContent = value;
        row.appendChild(cell);
      });
      const actionCell = document.createElement('td');
      actionCell.className = 'whitespace-nowrap px-3 py-3';
      if (canApprove) {
        const approveButton = document.createElement('button');
        approveButton.type = 'button';
        approveButton.dataset.joinRequestAction = 'approve';
        approveButton.dataset.requestId = normalizeId(getJoinRequestValue(request, ['request_id', 'id']));
        approveButton.className = 'mr-2 rounded-lg border border-emerald-300 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50';
        approveButton.textContent = '승인';
        actionCell.appendChild(approveButton);
      }
      const rejectButton = document.createElement('button');
      rejectButton.type = 'button';
      rejectButton.dataset.joinRequestAction = 'reject';
      rejectButton.dataset.requestId = normalizeId(getJoinRequestValue(request, ['request_id', 'id']));
      rejectButton.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50';
      rejectButton.textContent = '반려';
      actionCell.appendChild(rejectButton);
      row.appendChild(actionCell);
      joinRequestsList.appendChild(row);
    });
  }

  function isJoinRequestSmallGroupPeriodValid(organization) {
    if (!organization.operationEndDate) return false;
    const endDate = new Date(`${organization.operationEndDate}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return !Number.isNaN(endDate.getTime()) && endDate >= today;
  }

  function canApproveJoinRequests() {
    if (!joinRequestOrganization || joinRequestOrganization.organization.currentStatus !== 'active'
      || joinRequestOrganization.organization.active !== true) return false;
    return joinRequestOrganization.type !== 'small_group'
      || isJoinRequestSmallGroupPeriodValid(joinRequestOrganization.organization);
  }

  async function loadJoinRequests() {
    if (!joinRequestOrganization) return;
    joinRequestsTableWrap.classList.add('hidden');
    joinRequestsEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_manageable_community_join_requests', {
        p_organization_id: joinRequestOrganization.organization.id
      });
      if (error) throw error;
      joinRequests = data || [];
      renderJoinRequests();
    } catch (error) {
      logError('get_manageable_community_join_requests RPC', error);
      joinRequests = [];
      joinRequestsList.replaceChildren();
      joinRequestsTableWrap.classList.add('hidden');
      joinRequestsEmpty.textContent = '가입신청을 불러오지 못했습니다. 다시 시도해 주세요.';
      joinRequestsEmpty.classList.remove('hidden');
      setMessage(joinRequestsMessage, getJoinRequestUserMessage(error, joinRequestOrganization.type), 'error');
    }
  }

  function openJoinRequests(type, organization) {
    if (organization.currentStatus === 'closed') return;
    joinRequestOrganization = { type, organization };
    joinRequests = [];
    const label = type === 'small_group' ? '소모임' : '위원회';
    joinRequestsTitle.textContent = `${label} 가입신청 관리`;
    joinRequestsName.textContent = organization.name || '-';
    const notice = organization.currentStatus === 'inactive'
      ? `비활성 ${label}에서는 신규 가입을 승인할 수 없습니다.`
      : organization.currentStatus === 'expired' || (type === 'small_group' && !isJoinRequestSmallGroupPeriodValid(organization))
        ? `운영기간이 종료되어 신규 가입을 승인할 수 없습니다.`
        : '';
    joinRequestsStatusNotice.textContent = notice;
    joinRequestsStatusNotice.classList.toggle('hidden', !notice);
    joinRequestsList.replaceChildren();
    joinRequestsTableWrap.classList.add('hidden');
    joinRequestsEmpty.classList.add('hidden');
    setMessage(joinRequestsMessage, '', 'info');
    showModal(joinRequestsModal);
    loadJoinRequests();
  }

  function closeJoinRequestsModal() {
    if (isSaving) return;
    hideModal(joinRequestsModal);
    joinRequestOrganization = null;
    joinRequests = [];
    joinRequestsList.replaceChildren();
    setMessage(joinRequestsMessage, '', 'info');
  }

  function getJoinRequest(requestId) {
    return joinRequests.find(function(request) {
      return normalizeId(getJoinRequestValue(request, ['request_id', 'id'])) === normalizeId(requestId);
    }) || null;
  }

  async function refreshAfterJoinRequestDecision(successMessage) {
    await loadJoinRequests();
    if (!joinRequestOrganization) return;
    const { type, organization } = joinRequestOrganization;
    if (type === 'small_group') {
      await loadSmallGroups();
      if (!smallGroupMembersModal.classList.contains('hidden') && managedSmallGroup
        && normalizeId(managedSmallGroup.id) === normalizeId(organization.id)) await loadSmallGroupMembers();
    } else {
      await loadCommittees();
      if (!committeeMembersModal.classList.contains('hidden') && managedCommittee
        && normalizeId(managedCommittee.id) === normalizeId(organization.id)) await loadCommitteeMembers();
    }
    setMessage(joinRequestsMessage, successMessage, 'success');
  }

  async function approveJoinRequest(button) {
    const request = getJoinRequest(button.dataset.requestId);
    if (!request || !joinRequestOrganization) return;
    const memberName = getJoinRequestValue(request, ['name', 'applicant_name']) || '선택한';
    const label = joinRequestOrganization.type === 'small_group' ? '소모임' : '위원회';
    if (!window.confirm(`[${memberName}] 회원의 ${label} 가입을 승인하시겠습니까?`)) return;
    const rowButtons = button.closest('tr').querySelectorAll('button');
    rowButtons.forEach(function(item) { item.disabled = true; });
    button.textContent = '승인 중...';
    try {
      const { error } = await window.supabaseClient.rpc('decide_community_join_request', {
        p_request_id: getJoinRequestValue(request, ['request_id', 'id']),
        p_decision: 'approve',
        p_decision_note: null
      });
      if (error) throw error;
      await refreshAfterJoinRequestDecision('가입신청을 승인했습니다.');
    } catch (error) {
      logError('decide_community_join_request approve RPC', error);
      setMessage(joinRequestsMessage, getJoinRequestUserMessage(error, joinRequestOrganization.type), 'error');
      rowButtons.forEach(function(item) { item.disabled = false; });
      button.textContent = '승인';
    }
  }

  function openRejectJoinRequest(request) {
    rejectingJoinRequest = request;
    rejectJoinRequestNote.value = '';
    setMessage(rejectJoinRequestMessage, '', 'info');
    showModal(rejectJoinRequestModal);
    rejectJoinRequestNote.focus();
  }

  function closeRejectJoinRequestModal() {
    if (isSaving) return;
    hideModal(rejectJoinRequestModal);
    rejectingJoinRequest = null;
    rejectJoinRequestForm.reset();
  }

  async function submitRejectJoinRequest(event) {
    event.preventDefault();
    if (isSaving || !rejectingJoinRequest) return;
    isSaving = true;
    rejectJoinRequestSubmit.disabled = true;
    rejectJoinRequestClose.disabled = true;
    rejectJoinRequestCancel.disabled = true;
    rejectJoinRequestSubmit.textContent = '처리 중...';
    try {
      const { error } = await window.supabaseClient.rpc('decide_community_join_request', {
        p_request_id: getJoinRequestValue(rejectingJoinRequest, ['request_id', 'id']),
        p_decision: 'reject',
        p_decision_note: rejectJoinRequestNote.value.trim() || null
      });
      if (error) throw error;
      hideModal(rejectJoinRequestModal);
      rejectingJoinRequest = null;
      rejectJoinRequestForm.reset();
      await refreshAfterJoinRequestDecision('가입신청을 반려했습니다.');
    } catch (error) {
      logError('decide_community_join_request reject RPC', error);
      setMessage(rejectJoinRequestMessage, getJoinRequestUserMessage(error, joinRequestOrganization && joinRequestOrganization.type), 'error');
    } finally {
      isSaving = false;
      rejectJoinRequestClose.disabled = false;
      rejectJoinRequestCancel.disabled = false;
      rejectJoinRequestSubmit.disabled = false;
      rejectJoinRequestSubmit.textContent = '반려';
    }
  }

  function getCommitteeLeaderUserMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Organization not found') || (/organization/i.test(message) && /not found/i.test(message))) {
      return '위원회를 찾을 수 없습니다.';
    }
    if (message.includes('Candidate is not a current organization member') || message.includes('not a current organization member')) {
      return '현재 위원회 소속 위원만 위원장으로 지정할 수 있습니다.';
    }
    if (message.includes('Admin permission required')) return '관리자 권한이 필요합니다.';
    return '위원장 지정 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function updateCommitteeLeaderSearchPlaceholder() {
    committeeLeaderSearchInput.placeholder = committeeLeaderSearchType.value === 'email'
      ? '이메일을 입력하세요'
      : '성명을 입력하세요';
  }

  function getFilteredCommitteeLeaderCandidates() {
    const keyword = committeeLeaderSearchInput.value.trim().toLocaleLowerCase('ko-KR');
    if (!keyword) return committeeLeaderCandidates;
    const field = committeeLeaderSearchType.value === 'email' ? 'email' : 'name';
    return committeeLeaderCandidates.filter(function(candidate) {
      return String(candidate[field] || '').toLocaleLowerCase('ko-KR').includes(keyword);
    });
  }

  function renderCommitteeLeaderCandidates() {
    committeeLeaderList.replaceChildren();
    selectedCommitteeLeaderProfileId = null;
    committeeLeaderSubmit.disabled = true;
    const filteredCandidates = getFilteredCommitteeLeaderCandidates();
    const isSearching = Boolean(committeeLeaderSearchInput.value.trim());
    committeeLeaderCount.textContent = isSearching
      ? `검색 결과 ${filteredCandidates.length.toLocaleString('ko-KR')}명`
      : `현재 위원 ${committeeLeaderCandidates.length.toLocaleString('ko-KR')}명`;
    committeeLeaderCount.classList.remove('hidden');

    if (filteredCandidates.length === 0) {
      committeeLeaderTableWrap.classList.add('hidden');
      committeeLeaderEmpty.textContent = committeeLeaderCandidates.length === 0
        ? '현재 위원이 없습니다.'
        : '검색 조건에 해당하는 위원이 없습니다.';
      committeeLeaderEmpty.classList.remove('hidden');
      return;
    }

    committeeLeaderEmpty.classList.add('hidden');
    committeeLeaderTableWrap.classList.remove('hidden');
    filteredCandidates.forEach(function(candidate) {
      const isCurrentLeader = getCommitteeMemberRole(candidate) === 'leader';
      const row = document.createElement('tr');
      if (isCurrentLeader) row.className = 'bg-blue-50/60';
      const selectCell = document.createElement('td');
      selectCell.className = 'px-3 py-3 text-center';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'community-committee-leader-candidate';
      radio.value = normalizeId(candidate.profile_id);
      radio.disabled = isCurrentLeader;
      radio.className = 'h-4 w-4 accent-[#0066CC] disabled:cursor-not-allowed';
      selectCell.appendChild(radio);
      const values = [
        candidate.member_number || '-',
        candidate.name || '-',
        candidate.email || '-',
        candidate.affiliation || '-',
        getCommitteeMemberRoleLabel(candidate)
      ];
      const cells = values.map(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`;
        cell.textContent = value;
        return cell;
      });
      if (isCurrentLeader) {
        const badge = document.createElement('span');
        badge.className = 'ml-2 inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-[#0066CC]';
        badge.textContent = '현재 위원장';
        cells[1].appendChild(badge);
      }
      row.append(selectCell, ...cells);
      committeeLeaderList.appendChild(row);
    });
  }

  async function openCommitteeLeaderModal(committee) {
    if (committee.currentStatus === 'closed') return;
    leaderManagedCommittee = committee;
    committeeLeaderCandidates = [];
    selectedCommitteeLeaderProfileId = null;
    committeeLeaderName.textContent = committee.name || '-';
    committeeLeaderTitle.textContent = committee.leader ? '위원장 변경' : '위원장 지정';
    committeeLeaderSubmit.textContent = committee.leader ? '위원장 변경' : '위원장 지정';
    committeeLeaderSubmit.disabled = true;
    committeeLeaderPositionInput.value = '위원장';
    committeeLeaderSearchType.value = 'name';
    committeeLeaderSearchInput.value = '';
    updateCommitteeLeaderSearchPlaceholder();
    committeeLeaderSearch.classList.add('hidden');
    committeeLeaderCount.classList.add('hidden');
    committeeLeaderTableWrap.classList.add('hidden');
    committeeLeaderEmpty.classList.add('hidden');
    setMessage(committeeLeaderMessage, '현재 위원을 불러오고 있습니다.', 'info');
    showModal(committeeLeaderModal);

    try {
      const { data, error } = await window.supabaseClient.rpc('get_admin_committee_members', {
        p_organization_id: committee.id
      });
      if (error) throw error;
      committeeLeaderCandidates = data || [];
      const currentLeader = committeeLeaderCandidates.find(function(candidate) {
        return getCommitteeMemberRole(candidate) === 'leader';
      });
      leaderManagedCommittee.leader = currentLeader
        ? {
            profile_id: currentLeader.profile_id,
            position_title: currentLeader.position_title,
            profile: { name: currentLeader.name }
          }
        : null;
      committeeLeaderTitle.textContent = currentLeader ? '위원장 변경' : '위원장 지정';
      committeeLeaderSubmit.textContent = currentLeader ? '위원장 변경' : '위원장 지정';
      committeeLeaderSearch.classList.remove('hidden');
      renderCommitteeLeaderCandidates();
      const committeeAlternatives = committeeLeaderCandidates.filter(function(candidate) { return getCommitteeMemberRole(candidate) !== 'leader'; });
      setMessage(committeeLeaderMessage, currentLeader && committeeAlternatives.length === 0
        ? '위원장을 변경할 다른 위원이 없습니다. 현재 위원장의 직책명은 별도로 수정하거나, 책임자 지정을 해제할 수 있습니다.'
        : '', 'info');
    } catch (error) {
      logError('get_admin_committee_members for leader RPC', error);
      committeeLeaderCandidates = [];
      committeeLeaderTableWrap.classList.add('hidden');
      committeeLeaderCount.classList.add('hidden');
      committeeLeaderEmpty.textContent = '위원장 후보를 불러오지 못했습니다. 다시 시도해 주세요.';
      committeeLeaderEmpty.classList.remove('hidden');
      setMessage(committeeLeaderMessage, '위원장 후보를 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
    }
  }

  function closeCommitteeLeaderModal() {
    if (isSaving) return;
    hideModal(committeeLeaderModal);
    leaderManagedCommittee = null;
    committeeLeaderCandidates = [];
    selectedCommitteeLeaderProfileId = null;
    committeeLeaderList.replaceChildren();
    setMessage(committeeLeaderMessage, '', 'info');
  }

  async function saveCommitteeLeader() {
    if (isSaving || !leaderManagedCommittee || !selectedCommitteeLeaderProfileId) return;
    const candidate = committeeLeaderCandidates.find(function(item) {
      return normalizeId(item.profile_id) === normalizeId(selectedCommitteeLeaderProfileId);
    });
    if (!candidate) return;
    const oldLeader = leaderManagedCommittee.leader;
    if (oldLeader && normalizeId(oldLeader.profile_id) === normalizeId(candidate.profile_id)) {
      setMessage(committeeLeaderMessage, '현재 위원장입니다.', 'info');
      committeeLeaderSubmit.disabled = true;
      return;
    }
    const wasReplacement = Boolean(oldLeader);
    if (wasReplacement) {
      const oldName = oldLeader.profile && oldLeader.profile.name ? oldLeader.profile.name : '기존 위원장';
      if (!window.confirm(`현재 위원장을 [${oldName}]에서 [${candidate.name || '선택 위원'}]으로 변경하시겠습니까?\n\n기존 위원장의 직책 이력은 보존됩니다.`)) return;
    }
    const positionTitle = committeeLeaderPositionInput.value.trim() || '위원장';
    isSaving = true;
    committeeLeaderSubmit.disabled = true;
    committeeLeaderClose.disabled = true;
    committeeLeaderCancel.disabled = true;
    committeeLeaderSubmit.textContent = '저장 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_community_organization_leader', {
        p_organization_id: leaderManagedCommittee.id,
        p_profile_id: candidate.profile_id,
        p_position_title: positionTitle
      });
      if (error) throw error;
      const committeeId = leaderManagedCommittee.id;
      hideModal(committeeLeaderModal);
      leaderManagedCommittee = null;
      committeeLeaderCandidates = [];
      selectedCommitteeLeaderProfileId = null;
      await loadCommittees();
      const successMessage = wasReplacement ? '위원장이 변경되었습니다.' : '위원장이 지정되었습니다.';
      if (!committeeMembersModal.classList.contains('hidden') && managedCommittee && normalizeId(managedCommittee.id) === normalizeId(committeeId)) {
        await loadCommitteeMembers();
        setMessage(committeeMembersMessage, successMessage, 'success');
      }
      setMessage(pageMessage, successMessage, 'success');
    } catch (error) {
      logError('set_admin_community_organization_leader for committee RPC', error);
      setMessage(committeeLeaderMessage, getCommitteeLeaderUserMessage(error), 'error');
    } finally {
      isSaving = false;
      committeeLeaderClose.disabled = false;
      committeeLeaderCancel.disabled = false;
      if (leaderManagedCommittee) {
        committeeLeaderSubmit.textContent = leaderManagedCommittee.leader ? '위원장 변경' : '위원장 지정';
        committeeLeaderSubmit.disabled = !selectedCommitteeLeaderProfileId;
      }
    }
  }

  function getLeaveRequestField(request, names) { for (const name of names) { if (request[name] != null && request[name] !== '') return request[name]; } return null; }
  function getLeaveRequestTypeLabel(type) { return type === 'small_group' ? '소모임' : '위원회'; }
  function getLeaveRequestRoleLabel(type, request) { const role = String(getLeaveRequestField(request, ['organization_role', 'role']) || 'member'); const label = role === 'leader' ? (type === 'small_group' ? '리더' : '위원장') : role === 'co_manager' ? '공동운영자' : type === 'small_group' ? '회원' : '위원'; const title = getLeaveRequestField(request, ['position_title']); return title && title !== label ? `${label} · ${title}` : label; }
  function getLeaveRequestUserMessage(type, error) { const message = String(error && error.message || ''); const label = getLeaveRequestTypeLabel(type); if (message.includes('Leave request not found')) return '탈퇴신청을 찾을 수 없습니다.'; if (message.includes('Leave request is not pending')) return '이미 처리된 탈퇴신청입니다.'; if (message.includes('Organization not found')) return `${label}를 찾을 수 없습니다.`; if (message.includes('Organization does not support leave requests')) return '탈퇴신청을 처리할 수 없는 조직입니다.'; if (message.includes('Organization management permission required')) return '탈퇴신청을 처리할 권한이 없습니다.'; if (message.includes('Member is no longer active in organization')) return '신청자가 더 이상 현재 소속회원이 아닙니다.'; if (message.includes('Current leader cannot leave organization')) return type === 'small_group' ? '현재 리더는 먼저 리더를 변경해야 탈퇴할 수 있습니다.' : '현재 위원장은 먼저 위원장을 변경해야 탈퇴할 수 있습니다.'; if (message.includes('Invalid decision')) return '처리할 수 없는 요청입니다.'; return '탈퇴신청 처리 중 오류가 발생했습니다. 다시 시도해 주세요.'; }
  function showLeaveRequestsMessage(text, type) { leaveRequestsMessage.textContent = text; leaveRequestsMessage.className = type === 'success' ? 'mt-5 rounded-lg bg-emerald-50 p-4 text-sm text-emerald-700' : 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'; }
  function renderLeaveRequests() {
    leaveRequestsList.replaceChildren(); if (!manageableLeaveRequests.length) { leaveRequestsTableWrap.classList.add('hidden'); leaveRequestsEmpty.classList.remove('hidden'); return; } leaveRequestsEmpty.classList.add('hidden'); leaveRequestsTableWrap.classList.remove('hidden'); const type = leaveRequestOrganization.type;
    manageableLeaveRequests.forEach(function(request) { const row = document.createElement('tr'); const role = String(getLeaveRequestField(request, ['organization_role', 'role']) || 'member'); [getLeaveRequestField(request, ['member_number']) || '-', getLeaveRequestField(request, ['name', 'applicant_name']) || '-', getLeaveRequestField(request, ['email', 'applicant_email']) || '-', getLeaveRequestField(request, ['affiliation', 'applicant_affiliation']) || '-', getLeaveRequestRoleLabel(type, request), getLeaveRequestField(request, ['request_message', 'message']) || '-', formatDateTime(getLeaveRequestField(request, ['requested_at', 'created_at', 'applied_at']))].forEach(function(value, index) { const cell = document.createElement('td'); cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`; cell.textContent = value; row.appendChild(cell); }); const actions = document.createElement('td'); actions.className = 'whitespace-nowrap px-3 py-3'; const requestId = String(getLeaveRequestField(request, ['request_id', 'id']) || ''); if (role === 'leader') { const notice = document.createElement('span'); notice.className = 'text-xs text-amber-700'; notice.textContent = type === 'small_group' ? '현재 리더는 먼저 리더를 변경해야 탈퇴할 수 있습니다.' : '현재 위원장은 먼저 위원장을 변경해야 탈퇴할 수 있습니다.'; actions.appendChild(notice); } else { const approve = document.createElement('button'); approve.type = 'button'; approve.dataset.leaveRequestAction = 'approve'; approve.dataset.requestId = requestId; approve.className = 'mr-2 rounded-lg border border-[#0066CC] px-3 py-1.5 text-xs font-semibold text-[#0066CC] hover:bg-blue-50 disabled:opacity-50'; approve.textContent = '승인'; actions.appendChild(approve); } const reject = document.createElement('button'); reject.type = 'button'; reject.dataset.leaveRequestAction = 'reject'; reject.dataset.requestId = requestId; reject.className = 'rounded-lg border border-red-300 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50'; reject.textContent = '반려'; actions.appendChild(reject); row.appendChild(actions); leaveRequestsList.appendChild(row); });
  }
  async function loadLeaveRequests() { if (!leaveRequestOrganization) return; const { data, error } = await window.supabaseClient.rpc('get_manageable_community_leave_requests', { p_organization_id: leaveRequestOrganization.organization.id }); if (error) throw error; manageableLeaveRequests = Array.isArray(data) ? data : []; renderLeaveRequests(); }
  async function openLeaveRequests(type, organization) { leaveRequestOrganization = { type, organization }; manageableLeaveRequests = []; leaveRequestsName.textContent = `${organization.name || '-'} · ${getLeaveRequestTypeLabel(type)} 탈퇴신청`; leaveRequestsMessage.classList.add('hidden'); showModal(leaveRequestsModal); try { await loadLeaveRequests(); } catch (error) { logError('get_manageable_community_leave_requests RPC', error); showLeaveRequestsMessage(getLeaveRequestUserMessage(type, error), 'error'); } }
  function closeLeaveRequests() { if (leaveRequestSubmitting) return; hideModal(leaveRequestsModal); leaveRequestOrganization = null; manageableLeaveRequests = []; }
  function getManagedLeaveRequest(id) { return manageableLeaveRequests.find(function(item) { return String(getLeaveRequestField(item, ['request_id', 'id'])) === String(id); }); }
  async function refreshAfterLeaveRequestDecision(message) { const { type, organization } = leaveRequestOrganization; await loadLeaveRequests(); if (type === 'small_group') { await loadSmallGroups(); if (!smallGroupMembersModal.classList.contains('hidden') && managedSmallGroup && normalizeId(managedSmallGroup.id) === normalizeId(organization.id)) await loadSmallGroupMembers(); } else { await loadCommittees(); if (!committeeMembersModal.classList.contains('hidden') && managedCommittee && normalizeId(managedCommittee.id) === normalizeId(organization.id)) await loadCommitteeMembers(); } showLeaveRequestsMessage(message, 'success'); }
  async function approveLeaveRequest(button) { const request = getManagedLeaveRequest(button.dataset.requestId); if (!request || !leaveRequestOrganization) return; const type = leaveRequestOrganization.type; const role = String(getLeaveRequestField(request, ['organization_role', 'role']) || 'member'); if (role === 'leader') return; const name = getLeaveRequestField(request, ['name', 'applicant_name']) || '회원'; const suffix = type === 'small_group' ? '소모임 탈퇴' : '위원회 탈퇴'; let message = `[${name}] 회원의 ${suffix}를 승인하시겠습니까?`; if (role === 'co_manager') message += '\n\n승인하면 공동운영자 역할도 종료됩니다.'; if (!window.confirm(message)) return; const buttons = button.closest('td').querySelectorAll('button'); buttons.forEach(function(item) { item.disabled = true; }); leaveRequestSubmitting = true; try { const { error } = await window.supabaseClient.rpc('decide_community_leave_request', { p_request_id: button.dataset.requestId, p_decision: 'approve', p_decision_note: null }); if (error) throw error; await refreshAfterLeaveRequestDecision('탈퇴신청을 승인했습니다.'); } catch (error) { logError('decide_community_leave_request approve RPC', error); showLeaveRequestsMessage(getLeaveRequestUserMessage(type, error), 'error'); buttons.forEach(function(item) { item.disabled = false; }); } finally { leaveRequestSubmitting = false; } }
  function openRejectLeaveRequest(request) { rejectingLeaveRequest = request; rejectLeaveRequestForm.reset(); rejectLeaveRequestMessage.classList.add('hidden'); showModal(rejectLeaveRequestModal); }
  function closeRejectLeaveRequest(force) { if (leaveRequestSubmitting && !force) return; hideModal(rejectLeaveRequestModal); rejectingLeaveRequest = null; rejectLeaveRequestForm.reset(); }
  async function submitRejectLeaveRequest(event) { event.preventDefault(); if (leaveRequestSubmitting || !rejectingLeaveRequest || !leaveRequestOrganization) return; leaveRequestSubmitting = true; rejectLeaveRequestSubmit.disabled = true; rejectLeaveRequestSubmit.textContent = '반려 중...'; try { const { error } = await window.supabaseClient.rpc('decide_community_leave_request', { p_request_id: getLeaveRequestField(rejectingLeaveRequest, ['request_id', 'id']), p_decision: 'reject', p_decision_note: rejectLeaveRequestNote.value.trim() || null }); if (error) throw error; closeRejectLeaveRequest(true); await refreshAfterLeaveRequestDecision('탈퇴신청을 반려했습니다.'); } catch (error) { logError('decide_community_leave_request reject RPC', error); rejectLeaveRequestMessage.textContent = getLeaveRequestUserMessage(leaveRequestOrganization.type, error); rejectLeaveRequestMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'; } finally { leaveRequestSubmitting = false; rejectLeaveRequestSubmit.disabled = false; rejectLeaveRequestSubmit.textContent = '반려'; } }

  function findSmallGroup(organizationId) {
    return smallGroups.find(function(smallGroup) {
      return normalizeId(smallGroup.id) === normalizeId(organizationId);
    }) || null;
  }

  function renderSmallGroups() {
    smallGroupList.replaceChildren();
    const selectedStatus = smallGroupStatusFilter.value;
    const filteredGroups = smallGroups.filter(function(smallGroup) {
      return selectedStatus === 'all' || smallGroup.currentStatus === selectedStatus;
    });
    smallGroupCount.textContent = `${filteredGroups.length.toLocaleString('ko-KR')}개`;
    if (filteredGroups.length === 0) {
      smallGroupList.classList.add('hidden');
      smallGroupEmpty.textContent = selectedStatus === 'all'
        ? '등록된 소모임이 없습니다.'
        : '선택한 상태의 소모임이 없습니다.';
      smallGroupEmpty.classList.remove('hidden');
      return;
    }
    smallGroupEmpty.classList.add('hidden');
    smallGroupList.classList.remove('hidden');
    filteredGroups.forEach(function(smallGroup) {
      const card = document.createElement('article');
      card.className = 'rounded-xl border border-slate-200 bg-white p-6 shadow-sm';
      const header = document.createElement('div');
      header.className = 'flex flex-wrap items-start justify-between gap-4';
      const headingWrap = document.createElement('div');
      const headingRow = document.createElement('div');
      headingRow.className = 'flex flex-wrap items-center gap-2';
      const heading = document.createElement('h4');
      heading.className = 'text-xl font-bold';
      heading.textContent = smallGroup.name || '-';
      const statusBadge = document.createElement('span');
      statusBadge.className = `rounded-full px-2.5 py-1 text-xs font-semibold ${STATUS_CLASSES[smallGroup.currentStatus] || STATUS_CLASSES.expired}`;
      statusBadge.textContent = STATUS_LABELS[smallGroup.currentStatus] || smallGroup.currentStatus || '-';
      headingRow.append(heading, statusBadge);
      const description = document.createElement('p');
      description.className = 'mt-2 text-sm leading-6 text-slate-500';
      description.textContent = smallGroup.description || '등록된 설명이 없습니다.';
      headingWrap.append(headingRow, description);
      header.appendChild(headingWrap);

      const leaderName = smallGroup.leader && smallGroup.leader.profile
        ? smallGroup.leader.profile.name || '-'
        : '미지정';
      const leaderTitle = smallGroup.leader
        ? smallGroup.leader.position_title || '리더'
        : '';
      const metrics = document.createElement('div');
      metrics.className = 'mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4';
      metrics.append(
        createMetric('운영기간', formatSmallGroupOperationPeriod(smallGroup.operationStartDate, smallGroup.operationEndDate)),
        createMetric('현재 회원 수', `${smallGroup.memberCount.toLocaleString('ko-KR')}명`),
        createMetric('현재 리더', leaderName, leaderTitle),
        createMetric('공동운영자', `${smallGroup.coManagerCount.toLocaleString('ko-KR')}명`)
      );
      card.append(header, metrics);
      if (smallGroup.currentStatus !== 'closed') {
        const actions = document.createElement('div');
        actions.className = 'mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4';
        const editButton = document.createElement('button');
        editButton.type = 'button';
        editButton.dataset.smallGroupAction = 'edit';
        editButton.dataset.organizationId = normalizeId(smallGroup.id);
        editButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50';
        editButton.textContent = '수정';
        actions.appendChild(editButton);
        const statusButton = document.createElement('button');
        const isActive = smallGroup.currentStatus === 'active';
        statusButton.type = 'button';
        statusButton.dataset.smallGroupAction = isActive ? 'deactivate' : 'reactivate';
        statusButton.dataset.organizationId = normalizeId(smallGroup.id);
        statusButton.className = isActive
          ? 'rounded-lg border border-amber-300 px-4 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-50'
          : 'rounded-lg border border-emerald-300 px-4 py-2 text-sm font-semibold text-emerald-700 hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50';
        statusButton.textContent = isActive ? '비활성화' : '재활성화';
        const closeButton = document.createElement('button');
        closeButton.type = 'button';
        closeButton.dataset.smallGroupAction = 'close';
        closeButton.dataset.organizationId = normalizeId(smallGroup.id);
        closeButton.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50';
        closeButton.textContent = '폐지';
        const membersButton = document.createElement('button');
        membersButton.type = 'button';
        membersButton.dataset.smallGroupAction = 'members';
        membersButton.dataset.organizationId = normalizeId(smallGroup.id);
        membersButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50';
        membersButton.textContent = '회원 관리';
        const leaderButton = document.createElement('button');
        leaderButton.type = 'button';
        leaderButton.dataset.smallGroupAction = 'leader';
        leaderButton.dataset.organizationId = normalizeId(smallGroup.id);
        leaderButton.className = 'rounded-lg border border-blue-200 px-4 py-2 text-sm font-semibold text-[#0066CC] hover:bg-blue-50';
        leaderButton.textContent = smallGroup.leader ? '리더 변경' : '리더 지정';
        const editLeaderTitleButton = document.createElement('button');
        editLeaderTitleButton.type = 'button'; editLeaderTitleButton.dataset.smallGroupAction = 'edit-leader-title'; editLeaderTitleButton.dataset.organizationId = normalizeId(smallGroup.id);
        editLeaderTitleButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50'; editLeaderTitleButton.textContent = '직책명 수정';
        const unsetLeaderButton = document.createElement('button');
        unsetLeaderButton.type = 'button'; unsetLeaderButton.dataset.smallGroupAction = 'unset-leader'; unsetLeaderButton.dataset.organizationId = normalizeId(smallGroup.id);
        unsetLeaderButton.className = 'rounded-lg border border-red-300 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50'; unsetLeaderButton.textContent = '지정 해제';
        const joinRequestsButton = document.createElement('button');
        joinRequestsButton.type = 'button';
        joinRequestsButton.dataset.smallGroupAction = 'join-requests';
        joinRequestsButton.dataset.organizationId = normalizeId(smallGroup.id);
        joinRequestsButton.className = 'rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50';
        joinRequestsButton.textContent = '가입신청 관리';
        const leaveRequestsButton = document.createElement('button');
        leaveRequestsButton.type = 'button';
        leaveRequestsButton.dataset.smallGroupAction = 'leave-requests';
        leaveRequestsButton.dataset.organizationId = normalizeId(smallGroup.id);
        leaveRequestsButton.className = 'rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50';
        leaveRequestsButton.textContent = '탈퇴신청';
        actions.append(membersButton, leaderButton);
        if (smallGroup.leader) actions.append(editLeaderTitleButton, unsetLeaderButton);
        actions.append(joinRequestsButton, leaveRequestsButton, statusButton, closeButton);
        card.appendChild(actions);
      }
      smallGroupList.appendChild(card);
    });
  }

  async function loadSmallGroups() {
    setMessage(pageMessage, '소모임 정보를 불러오고 있습니다.', 'info');
    smallGroupList.classList.add('hidden');
    smallGroupEmpty.classList.add('hidden');
    try {
      const { data, error } = await window.supabaseClient.rpc('get_admin_community_small_groups');
      if (error) throw error;
      smallGroups = (data || []).map(function(smallGroup) {
        const memberCount = Number(smallGroup.current_member_count);
        const coManagerCount = Number(smallGroup.co_manager_count);
        const leader = smallGroup.leader_profile_id == null
          ? null
          : {
              profile_id: smallGroup.leader_profile_id,
              position_title: smallGroup.leader_position_title,
              profile: { member_number: smallGroup.leader_member_number, name: smallGroup.leader_name }
            };
        return {
          id: smallGroup.organization_id,
          name: smallGroup.small_group_name,
          description: smallGroup.description,
          currentStatus: smallGroup.organization_status,
          active: smallGroup.active,
          operationStartDate: smallGroup.operation_start_date,
          operationEndDate: smallGroup.operation_end_date,
          memberCount: Number.isFinite(memberCount) ? Math.max(0, memberCount) : 0,
          leader,
          coManagerCount: Number.isFinite(coManagerCount) ? Math.max(0, coManagerCount) : 0
        };
      });
      renderSmallGroups();
      setMessage(pageMessage, '', 'info');
    } catch (error) {
      logError('소모임 목록 조회', error);
      smallGroups = [];
      smallGroupList.replaceChildren();
      smallGroupList.classList.add('hidden');
      smallGroupEmpty.classList.add('hidden');
      smallGroupCount.textContent = '-';
      setMessage(pageMessage, '소모임 정보를 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
    }
  }

  function openCreateSmallGroup() {
    editingSmallGroup = null;
    smallGroupForm.reset();
    smallGroupStartDateInput.value = getTodayDateValue();
    smallGroupFormTitle.textContent = '소모임 추가';
    smallGroupFormSubmit.textContent = '추가';
    setMessage(smallGroupFormMessage, '', 'info');
    showModal(smallGroupFormModal);
    smallGroupNameInput.focus();
  }

  function openEditSmallGroup(smallGroup) {
    editingSmallGroup = smallGroup;
    smallGroupNameInput.value = smallGroup.name || '';
    smallGroupDescriptionInput.value = smallGroup.description || '';
    smallGroupStartDateInput.value = toDateInputValue(smallGroup.operationStartDate);
    smallGroupEndDateInput.value = toDateInputValue(smallGroup.operationEndDate);
    smallGroupFormTitle.textContent = '소모임 수정';
    smallGroupFormSubmit.textContent = '수정 저장';
    setMessage(smallGroupFormMessage, '', 'info');
    showModal(smallGroupFormModal);
    smallGroupEndDateInput.focus();
  }

  function closeSmallGroupFormModal() {
    if (isSaving) return;
    hideModal(smallGroupFormModal);
    editingSmallGroup = null;
    smallGroupForm.reset();
  }

  async function submitSmallGroupForm(event) {
    event.preventDefault();
    if (isSaving) return;
    const name = smallGroupNameInput.value.trim();
    const description = smallGroupDescriptionInput.value.trim();
    const startDate = smallGroupStartDateInput.value;
    const endDate = smallGroupEndDateInput.value;
    if (!name) {
      setMessage(smallGroupFormMessage, '소모임명을 입력해 주세요.', 'error');
      return;
    }
    if (!startDate || !endDate) {
      setMessage(smallGroupFormMessage, '운영 시작일과 종료일을 모두 입력해 주세요.', 'error');
      return;
    }
    if (endDate < startDate) {
      setMessage(smallGroupFormMessage, '운영 종료일은 시작일보다 빠를 수 없습니다.', 'error');
      return;
    }
    const wasEditing = Boolean(editingSmallGroup);
    isSaving = true;
    smallGroupFormSubmit.disabled = true;
    smallGroupFormClose.disabled = true;
    smallGroupFormCancel.disabled = true;
    smallGroupFormSubmit.textContent = '저장 중...';
    try {
      const rpcName = wasEditing ? 'update_admin_small_group' : 'create_admin_small_group';
      const params = wasEditing
        ? {
            p_organization_id: editingSmallGroup.id,
            p_name: name,
            p_description: description || null,
            p_operation_start_date: startDate,
            p_operation_end_date: endDate
          }
        : {
            p_name: name,
            p_description: description || null,
            p_operation_start_date: startDate,
            p_operation_end_date: endDate
          };
      const { error } = await window.supabaseClient.rpc(rpcName, params);
      if (error) throw error;
      hideModal(smallGroupFormModal);
      editingSmallGroup = null;
      smallGroupForm.reset();
      await loadSmallGroups();
      setMessage(pageMessage, wasEditing ? '소모임 정보가 수정되었습니다.' : '소모임이 추가되었습니다.', 'success');
    } catch (error) {
      logError(wasEditing ? 'update_admin_small_group RPC' : 'create_admin_small_group RPC', error);
      setMessage(smallGroupFormMessage, getSmallGroupUserMessage(error), 'error');
    } finally {
      isSaving = false;
      smallGroupFormSubmit.disabled = false;
      smallGroupFormClose.disabled = false;
      smallGroupFormCancel.disabled = false;
      smallGroupFormSubmit.textContent = wasEditing ? '수정 저장' : '추가';
    }
  }

  function getSmallGroupMemberRole(member) {
    if (member.is_current_leader === true) return 'leader';
    return String(member.organization_role || member.role || 'member');
  }

  function getSmallGroupMemberMessage(error) {
    const message = error && error.message ? error.message : '';
    if (message.includes('Small group not found')) return '소모임을 찾을 수 없습니다.';
    if (message.includes('Active small group not found') || message.includes('Small group is not active')) return '운영 중인 소모임에만 새 회원을 추가할 수 있습니다.';
    if (message.includes('Profile not found')) return '회원을 찾을 수 없습니다.';
    if (message.includes('Member already exists')) return '이미 이 소모임에 소속된 회원입니다.';
    if (message.includes('Active small group member not found')) return '현재 회원 정보를 찾을 수 없습니다.';
    if (message.includes('Current leader cannot be removed')) return '현재 리더는 바로 제외할 수 없습니다. 먼저 리더를 변경해 주세요.';
    if (message.includes('Candidate is not a current organization member')) return '현재 소모임 소속 회원만 공식 역할로 지정할 수 있습니다.';
    if (message.includes('Current leader cannot be co-manager')) return '현재 리더는 공동운영자로 지정할 수 없습니다.';
    if (message.includes('Member is not a co-manager')) return '현재 공동운영자가 아닙니다.';
    return '소모임 회원 관리 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getSmallGroupFilteredMembers() {
    const keyword = smallGroupCurrentSearchInput.value.trim().toLocaleLowerCase('ko-KR');
    if (!keyword) return smallGroupMembers;
    const field = smallGroupCurrentSearchType.value === 'email' ? 'email' : 'name';
    return smallGroupMembers.filter(function(member) {
      return String(member[field] || '').toLocaleLowerCase('ko-KR').includes(keyword);
    });
  }

  function renderSmallGroupMembers() {
    smallGroupCurrentList.replaceChildren();
    const members = getSmallGroupFilteredMembers();
    const searching = Boolean(smallGroupCurrentSearchInput.value.trim());
    smallGroupMembersCount.textContent = `현재 회원 ${smallGroupMembers.length.toLocaleString('ko-KR')}명`;
    smallGroupCurrentResultCount.textContent = searching ? `검색 결과 ${members.length.toLocaleString('ko-KR')}명` : `현재 회원 ${members.length.toLocaleString('ko-KR')}명`;
    if (!members.length) {
      smallGroupCurrentTableWrap.classList.add('hidden');
      smallGroupCurrentEmpty.textContent = searching ? '검색 조건에 해당하는 회원이 없습니다.' : '현재 소모임 회원이 없습니다.';
      smallGroupCurrentEmpty.classList.remove('hidden');
      return;
    }
    smallGroupCurrentEmpty.classList.add('hidden');
    smallGroupCurrentTableWrap.classList.remove('hidden');
    members.forEach(function(member) {
      const role = getSmallGroupMemberRole(member);
      const label = role === 'leader' ? '리더' : role === 'co_manager' ? '공동운영자' : '회원';
      const row = document.createElement('tr');
      const roleText = member.position_title && member.position_title !== label ? `${label} · ${member.position_title}` : label;
      [member.member_number || '-', member.name || '-', member.email || '-', member.affiliation || '-', roleText, formatDate(member.participation_start_date || member.joined_at || member.started_at || member.member_started_at || member.created_at)].forEach(function(value, index) {
        const cell = document.createElement('td'); cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`; cell.textContent = value; row.appendChild(cell);
      });
      const actions = document.createElement('td'); actions.className = 'whitespace-nowrap px-3 py-3 text-sm';
      if (role === 'leader') { actions.textContent = '리더 변경 후 제외 가능'; actions.className += ' text-slate-400'; }
      else {
        if (role === 'co_manager') {
          const unset = document.createElement('button'); unset.type = 'button'; unset.dataset.smallGroupMemberAction = 'unset-co-manager'; unset.dataset.profileId = normalizeId(member.profile_id); unset.className = 'mr-2 text-sm font-semibold text-amber-700 hover:underline'; unset.textContent = '공동운영자 해제'; actions.appendChild(unset);
        } else {
          const set = document.createElement('button'); set.type = 'button'; set.dataset.smallGroupMemberAction = 'set-co-manager'; set.dataset.profileId = normalizeId(member.profile_id); set.className = 'mr-2 text-sm font-semibold text-[#0066CC] hover:underline'; set.textContent = '공동운영자 지정'; actions.appendChild(set);
        }
        const remove = document.createElement('button'); remove.type = 'button'; remove.dataset.smallGroupMemberAction = 'remove'; remove.dataset.profileId = normalizeId(member.profile_id); remove.className = 'text-sm font-semibold text-red-600 hover:underline'; remove.textContent = '제외'; actions.appendChild(remove);
      }
      row.appendChild(actions); smallGroupCurrentList.appendChild(row);
    });
  }

  async function loadSmallGroupMembers() {
    if (!managedSmallGroup) return;
    const { data, error } = await window.supabaseClient.rpc('get_admin_small_group_members', { p_organization_id: managedSmallGroup.id });
    if (error) throw error;
    smallGroupMembers = data || [];
    renderSmallGroupMembers();
  }

  async function openSmallGroupMembers(smallGroup) {
    managedSmallGroup = smallGroup; smallGroupMembers = []; smallGroupMemberCandidates = [];
    smallGroupMembersName.textContent = smallGroup.name || '-'; smallGroupCurrentSearchType.value = 'name'; smallGroupCurrentSearchInput.value = '';
    smallGroupMemberSearchForm.reset(); smallGroupMemberSearchType.value = 'name'; smallGroupMemberSearchInput.placeholder = '성명을 입력하세요';
    smallGroupMemberSearchResultWrap.classList.add('hidden'); smallGroupMemberSearchEmpty.classList.add('hidden');
    const canAdd = smallGroup.currentStatus === 'active' && smallGroup.active === true;
    addSmallGroupMemberSection.classList.toggle('hidden', !canAdd); addSmallGroupMemberDisabled.classList.toggle('hidden', canAdd);
    setMessage(smallGroupMembersMessage, '현재 회원을 불러오고 있습니다.', 'info'); showModal(smallGroupMembersModal);
    try { await loadSmallGroupMembers(); setMessage(smallGroupMembersMessage, '', 'info'); }
    catch (error) { logError('get_admin_small_group_members RPC', error); setMessage(smallGroupMembersMessage, getSmallGroupMemberMessage(error), 'error'); }
  }

  function closeSmallGroupMembersModal() {
    if (isSaving) return; hideModal(smallGroupMembersModal); managedSmallGroup = null; smallGroupMembers = []; smallGroupMemberCandidates = [];
  }

  async function searchSmallGroupMemberCandidates(event) {
    event.preventDefault(); if (isSaving || !managedSmallGroup) return;
    const query = smallGroupMemberSearchInput.value.trim();
    if (!query) { setMessage(smallGroupMembersMessage, '검색어를 입력해 주세요.', 'error'); return; }
    smallGroupMemberSearchSubmit.disabled = true;
    try {
      const { data, error } = await window.supabaseClient.rpc('search_admin_small_group_member_candidates', { p_organization_id: managedSmallGroup.id, p_search_type: smallGroupMemberSearchType.value, p_search_query: query });
      if (error) throw error; smallGroupMemberCandidates = data || []; renderSmallGroupMemberCandidates();
    } catch (error) { logError('search_admin_small_group_member_candidates RPC', error); setMessage(smallGroupMembersMessage, getSmallGroupMemberMessage(error), 'error'); }
    finally { smallGroupMemberSearchSubmit.disabled = false; }
  }

  function renderSmallGroupMemberCandidates() {
    smallGroupMemberSearchResultList.replaceChildren();
    if (!smallGroupMemberCandidates.length) { smallGroupMemberSearchResultWrap.classList.add('hidden'); smallGroupMemberSearchEmpty.textContent = '검색 조건에 해당하는 추가 가능 회원이 없습니다.'; smallGroupMemberSearchEmpty.classList.remove('hidden'); return; }
    smallGroupMemberSearchEmpty.classList.add('hidden'); smallGroupMemberSearchResultWrap.classList.remove('hidden');
    smallGroupMemberCandidates.forEach(function(candidate) {
      const row = document.createElement('tr');
      [candidate.member_number || '-', candidate.name || '-', candidate.email || '-', candidate.affiliation || '-'].forEach(function(value) { const cell = document.createElement('td'); cell.className = 'px-3 py-3 text-sm text-slate-700'; cell.textContent = value; row.appendChild(cell); });
      const positionCell = document.createElement('td'); positionCell.className = 'px-3 py-3'; const input = document.createElement('input'); input.type = 'text'; input.maxLength = 100; input.placeholder = '예: 홍보회원'; input.className = 'w-36 rounded border border-slate-300 px-2 py-1.5 text-sm'; input.dataset.positionFor = normalizeId(candidate.profile_id); positionCell.appendChild(input);
      const actionCell = document.createElement('td'); actionCell.className = 'px-3 py-3'; const button = document.createElement('button'); button.type = 'button'; button.dataset.smallGroupCandidateAction = 'add'; button.dataset.profileId = normalizeId(candidate.profile_id); button.className = 'rounded bg-[#0066CC] px-3 py-1.5 text-sm font-semibold text-white'; button.textContent = '추가'; actionCell.appendChild(button); row.append(positionCell, actionCell); smallGroupMemberSearchResultList.appendChild(row);
    });
  }

  async function addSmallGroupMember(button) {
    if (isSaving || !managedSmallGroup) return; const profileId = button.dataset.profileId; const input = smallGroupMemberSearchResultList.querySelector(`[data-position-for="${profileId}"]`); const original = button.textContent;
    isSaving = true; button.disabled = true; button.textContent = '추가 중...';
    try { const { error } = await window.supabaseClient.rpc('add_admin_small_group_member', { p_organization_id: managedSmallGroup.id, p_profile_id: profileId, p_position_title: input && input.value.trim() || null }); if (error) throw error; smallGroupMemberCandidates = smallGroupMemberCandidates.filter(function(item) { return normalizeId(item.profile_id) !== normalizeId(profileId); }); renderSmallGroupMemberCandidates(); await loadSmallGroupMembers(); await loadSmallGroups(); setMessage(smallGroupMembersMessage, '회원이 추가되었습니다.', 'success'); }
    catch (error) { logError('add_admin_small_group_member RPC', error); setMessage(smallGroupMembersMessage, getSmallGroupMemberMessage(error), 'error'); button.disabled = false; button.textContent = original; }
    finally { isSaving = false; }
  }

  async function removeSmallGroupMember(button) {
    if (isSaving || !managedSmallGroup) return; const member = smallGroupMembers.find(function(item) { return normalizeId(item.profile_id) === normalizeId(button.dataset.profileId); }); if (!member || !window.confirm('이 회원을 소모임에서 제외하시겠습니까?')) return;
    const original = button.textContent; isSaving = true; button.disabled = true; button.textContent = '처리 중...';
    try { const { error } = await window.supabaseClient.rpc('remove_admin_small_group_member', { p_organization_id: managedSmallGroup.id, p_profile_id: member.profile_id }); if (error) throw error; await loadSmallGroupMembers(); await loadSmallGroups(); setMessage(smallGroupMembersMessage, '회원이 제외되었습니다.', 'success'); }
    catch (error) { logError('remove_admin_small_group_member RPC', error); setMessage(smallGroupMembersMessage, getSmallGroupMemberMessage(error), 'error'); button.disabled = false; button.textContent = original; }
    finally { isSaving = false; }
  }

  function getFilteredSmallGroupLeaderCandidates() {
    const keyword = smallGroupLeaderSearchInput.value.trim().toLocaleLowerCase('ko-KR');
    if (!keyword) return smallGroupMembers;
    const field = smallGroupLeaderSearchType.value === 'email' ? 'email' : 'name';
    return smallGroupMembers.filter(function(member) { return String(member[field] || '').toLocaleLowerCase('ko-KR').includes(keyword); });
  }

  function renderSmallGroupLeaderCandidates() {
    smallGroupLeaderList.replaceChildren();
    const candidates = getFilteredSmallGroupLeaderCandidates(); const searching = Boolean(smallGroupLeaderSearchInput.value.trim());
    smallGroupLeaderCount.textContent = searching ? `검색 결과 ${candidates.length.toLocaleString('ko-KR')}명` : `현재 회원 ${smallGroupMembers.length.toLocaleString('ko-KR')}명`;
    if (!candidates.length) { smallGroupLeaderEmpty.textContent = searching ? '검색 조건에 해당하는 회원이 없습니다.' : '현재 소모임 회원이 없습니다.'; smallGroupLeaderEmpty.classList.remove('hidden'); return; }
    smallGroupLeaderEmpty.classList.add('hidden');
    candidates.forEach(function(member) {
      const role = getSmallGroupMemberRole(member); const label = role === 'leader' ? '리더' : role === 'co_manager' ? '공동운영자' : '회원'; const current = role === 'leader';
      const row = document.createElement('tr'); if (current) row.className = 'bg-blue-50/60';
      const selectCell = document.createElement('td'); selectCell.className = 'px-3 py-3 text-center'; const radio = document.createElement('input'); radio.type = 'radio'; radio.name = 'small-group-leader-candidate'; radio.value = normalizeId(member.profile_id); radio.disabled = current; selectCell.appendChild(radio); row.appendChild(selectCell);
      [member.member_number || '-', member.name || '-', member.email || '-', member.affiliation || '-', member.position_title && member.position_title !== label ? `${label} · ${member.position_title}` : label].forEach(function(value) { const cell = document.createElement('td'); cell.className = 'px-3 py-3 text-sm text-slate-700'; cell.textContent = value; row.appendChild(cell); });
      if (current) { const badge = document.createElement('span'); badge.className = 'ml-2 rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-[#0066CC]'; badge.textContent = '현재 리더'; row.children[2].appendChild(badge); }
      smallGroupLeaderList.appendChild(row);
    });
  }

  async function openSmallGroupLeaderModal(smallGroup) {
    leaderManagedSmallGroup = smallGroup; selectedSmallGroupLeaderProfileId = null; smallGroupLeaderName.textContent = smallGroup.name || '-'; smallGroupLeaderTitle.textContent = smallGroup.leader ? '리더 변경' : '리더 지정'; smallGroupLeaderSubmit.textContent = smallGroup.leader ? '리더 변경' : '리더 지정'; smallGroupLeaderSubmit.disabled = true; smallGroupLeaderSearchType.value = 'name'; smallGroupLeaderSearchInput.value = ''; smallGroupLeaderPosition.value = '리더'; setMessage(smallGroupLeaderMessage, '현재 회원을 불러오고 있습니다.', 'info'); showModal(smallGroupLeaderModal);
    try { const { data, error } = await window.supabaseClient.rpc('get_admin_small_group_members', { p_organization_id: smallGroup.id }); if (error) throw error; smallGroupMembers = data || []; renderSmallGroupLeaderCandidates(); const currentLeader = smallGroupMembers.find(function(member) { return getSmallGroupMemberRole(member) === 'leader'; }); const smallGroupAlternatives = smallGroupMembers.filter(function(member) { return getSmallGroupMemberRole(member) !== 'leader'; }); setMessage(smallGroupLeaderMessage, currentLeader && smallGroupAlternatives.length === 0 ? '리더를 변경할 다른 회원이 없습니다. 현재 리더의 직책명은 별도로 수정하거나, 책임자 지정을 해제할 수 있습니다.' : '', 'info'); }
    catch (error) { logError('get_admin_small_group_members leader RPC', error); smallGroupMembers = []; renderSmallGroupLeaderCandidates(); setMessage(smallGroupLeaderMessage, getSmallGroupMemberMessage(error), 'error'); }
  }

  function closeSmallGroupLeaderModal() { if (isSaving) return; hideModal(smallGroupLeaderModal); leaderManagedSmallGroup = null; selectedSmallGroupLeaderProfileId = null; }

  async function saveSmallGroupLeader() {
    if (isSaving || !leaderManagedSmallGroup || !selectedSmallGroupLeaderProfileId) return;
    const candidate = smallGroupMembers.find(function(item) { return normalizeId(item.profile_id) === normalizeId(selectedSmallGroupLeaderProfileId); }); if (!candidate) return;
    const wasReplacement = Boolean(leaderManagedSmallGroup.leader);
    if (wasReplacement && !window.confirm(`현재 리더를 '${candidate.name || '선택 회원'}'(으)로 변경하시겠습니까?\n\n기존 리더의 직책 이력은 보존됩니다.`)) return;
    isSaving = true; smallGroupLeaderSubmit.disabled = true; smallGroupLeaderSubmit.textContent = '처리 중...';
    try { const { error } = await window.supabaseClient.rpc('set_admin_community_organization_leader', { p_organization_id: leaderManagedSmallGroup.id, p_profile_id: candidate.profile_id, p_position_title: smallGroupLeaderPosition.value.trim() || '리더' }); if (error) throw error; const id = leaderManagedSmallGroup.id; hideModal(smallGroupLeaderModal); leaderManagedSmallGroup = null; await loadSmallGroups(); if (!smallGroupMembersModal.classList.contains('hidden') && managedSmallGroup && normalizeId(managedSmallGroup.id) === normalizeId(id)) { await loadSmallGroupMembers(); } setMessage(pageMessage, wasReplacement ? '리더가 변경되었습니다.' : '리더가 지정되었습니다.', 'success'); }
    catch (error) { logError('set_admin_community_organization_leader small group RPC', error); setMessage(smallGroupLeaderMessage, getSmallGroupMemberMessage(error), 'error'); }
    finally { isSaving = false; smallGroupLeaderSubmit.disabled = !selectedSmallGroupLeaderProfileId; if (leaderManagedSmallGroup) smallGroupLeaderSubmit.textContent = leaderManagedSmallGroup.leader ? '리더 변경' : '리더 지정'; }
  }

  function openSmallGroupCoManagerModal(member) { smallGroupCoManagerMember = member; smallGroupCoManagerName.textContent = member.name || '-'; smallGroupCoManagerEmail.textContent = member.email || '-'; smallGroupCoManagerPosition.value = '공동운영자'; setMessage(smallGroupCoManagerMessage, '', 'info'); showModal(smallGroupCoManagerModal); smallGroupCoManagerPosition.focus(); }
  function closeSmallGroupCoManagerModal() { if (isSaving) return; hideModal(smallGroupCoManagerModal); smallGroupCoManagerMember = null; }
  async function submitSmallGroupCoManager(event) {
    event.preventDefault(); if (isSaving || !managedSmallGroup || !smallGroupCoManagerMember) return; isSaving = true; smallGroupCoManagerSubmit.disabled = true; smallGroupCoManagerSubmit.textContent = '지정 중...';
    try { const { error } = await window.supabaseClient.rpc('set_admin_community_co_manager', { p_organization_id: managedSmallGroup.id, p_profile_id: smallGroupCoManagerMember.profile_id, p_position_title: smallGroupCoManagerPosition.value.trim() || '공동운영자' }); if (error) throw error; hideModal(smallGroupCoManagerModal); smallGroupCoManagerMember = null; await loadSmallGroupMembers(); await loadSmallGroups(); setMessage(smallGroupMembersMessage, '공동운영자로 지정되었습니다.', 'success'); }
    catch (error) { logError('set_admin_community_co_manager small group RPC', error); setMessage(smallGroupCoManagerMessage, getSmallGroupMemberMessage(error), 'error'); }
    finally { isSaving = false; smallGroupCoManagerSubmit.disabled = false; smallGroupCoManagerSubmit.textContent = '지정'; }
  }
  async function unsetSmallGroupCoManager(button) {
    if (isSaving || !managedSmallGroup || !window.confirm('이 회원의 공동운영자 역할을 해제하시겠습니까?\n소모임 소속은 유지됩니다.')) return; const original = button.textContent; isSaving = true; button.disabled = true; button.textContent = '처리 중...';
    try { const { error } = await window.supabaseClient.rpc('unset_admin_community_co_manager', { p_organization_id: managedSmallGroup.id, p_profile_id: button.dataset.profileId }); if (error) throw error; await loadSmallGroupMembers(); await loadSmallGroups(); setMessage(smallGroupMembersMessage, '공동운영자 역할이 해제되었습니다.', 'success'); }
    catch (error) { logError('unset_admin_community_co_manager small group RPC', error); setMessage(smallGroupMembersMessage, getSmallGroupMemberMessage(error), 'error'); button.disabled = false; button.textContent = original; }
    finally { isSaving = false; }
  }

  async function changeSmallGroupStatus(smallGroup, action, button) {
    if (isSaving) return;
    if (action === 'reactivate' && smallGroup.currentStatus === 'expired') {
      const endDate = toDateInputValue(smallGroup.operationEndDate);
      if (!endDate || endDate < getTodayDateValue()) {
        setMessage(pageMessage, '운영기간이 종료되었습니다. 먼저 수정에서 운영 종료일을 연장한 뒤 재활성화해 주세요.', 'info');
        return;
      }
    }

    const confirmation = action === 'deactivate'
      ? '이 소모임을 비활성화하시겠습니까?\n현재 회원과 활동 이력은 유지됩니다.'
      : '이 소모임을 다시 활성화하시겠습니까?';
    if (!window.confirm(confirmation)) return;

    const originalText = button.textContent;
    isSaving = true;
    button.disabled = true;
    button.textContent = '처리 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_small_group_status', {
        p_organization_id: smallGroup.id,
        p_action: action,
        p_close_reason: null
      });
      if (error) throw error;
      await loadSmallGroups();
      setMessage(pageMessage, action === 'deactivate' ? '소모임이 비활성화되었습니다.' : '소모임이 활성화되었습니다.', 'success');
    } catch (error) {
      logError('set_admin_small_group_status RPC', error);
      setMessage(pageMessage, getSmallGroupStatusUserMessage(error), 'error');
      button.disabled = false;
      button.textContent = originalText;
    } finally {
      isSaving = false;
    }
  }

  function openCloseSmallGroup(smallGroup) {
    closingSmallGroup = smallGroup;
    closeSmallGroupForm.reset();
    closeSmallGroupModalTitle.textContent = `${smallGroup.name || '소모임'} 폐지`;
    setMessage(closeSmallGroupMessage, '', 'info');
    showModal(closeSmallGroupModal);
    closeSmallGroupReasonInput.focus();
  }

  function closeCloseSmallGroupModal() {
    if (isSaving) return;
    hideModal(closeSmallGroupModal);
    closingSmallGroup = null;
    closeSmallGroupForm.reset();
    setMessage(closeSmallGroupMessage, '', 'info');
  }

  async function submitCloseSmallGroup(event) {
    event.preventDefault();
    if (isSaving || !closingSmallGroup) return;
    const smallGroup = closingSmallGroup;
    if (!window.confirm(`이 소모임을 최종 폐지하시겠습니까?\n폐지 후에는 다시 활성화할 수 없습니다.`)) return;

    isSaving = true;
    closeSmallGroupSubmit.disabled = true;
    closeSmallGroupModalClose.disabled = true;
    closeSmallGroupCancel.disabled = true;
    closeSmallGroupSubmit.textContent = '폐지 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_small_group_status', {
        p_organization_id: smallGroup.id,
        p_action: 'close',
        p_close_reason: closeSmallGroupReasonInput.value.trim() || null
      });
      if (error) throw error;
      hideModal(closeSmallGroupModal);
      closingSmallGroup = null;
      closeSmallGroupForm.reset();
      await loadSmallGroups();
      setMessage(pageMessage, '소모임이 폐지되었습니다.', 'success');
    } catch (error) {
      logError('set_admin_small_group_status close RPC', error);
      setMessage(closeSmallGroupMessage, getSmallGroupStatusUserMessage(error), 'error');
    } finally {
      isSaving = false;
      closeSmallGroupSubmit.disabled = false;
      closeSmallGroupModalClose.disabled = false;
      closeSmallGroupCancel.disabled = false;
      closeSmallGroupSubmit.textContent = '소모임 폐지';
    }
  }

  function activateTab(tabName) {
    const tabs = {
      division: { button: divisionTab, panel: divisionPanel },
      committee: { button: committeeTab, panel: committeePanel },
      smallGroup: { button: smallGroupTab, panel: smallGroupPanel }
    };
    Object.entries(tabs).forEach(function(entry) {
      const name = entry[0];
      const tab = entry[1];
      const isActive = name === tabName;
      tab.panel.classList.toggle('hidden', !isActive);
      tab.button.setAttribute('aria-selected', String(isActive));
      tab.button.className = isActive
        ? 'rounded-md bg-blue-50 px-4 py-2 text-sm font-semibold text-[#0066CC]'
        : 'rounded-md px-4 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50';
    });
    if (tabName === 'committee') loadCommittees();
    if (tabName === 'smallGroup') loadSmallGroups();
  }

  function findDivision(organizationId) {
    return divisions.find(function(division) {
      return normalizeId(division.id) === normalizeId(organizationId);
    }) || null;
  }

  function showModal(element) {
    element.classList.remove('hidden');
    element.classList.add('flex');
  }

  function hideModal(element) {
    element.classList.add('hidden');
    element.classList.remove('flex');
  }

  function openCreateDivision() {
    editingDivision = null;
    divisionForm.reset();
    divisionFormTitle.textContent = '분과 추가';
    divisionFormSubmit.textContent = '추가';
    setMessage(divisionFormMessage, '', 'info');
    showModal(divisionFormModal);
    divisionNameInput.focus();
  }

  function openEditDivision(division) {
    editingDivision = division;
    divisionNameInput.value = division.name || '';
    divisionDescriptionInput.value = division.description || '';
    divisionFormTitle.textContent = '분과 수정';
    divisionFormSubmit.textContent = '수정 저장';
    setMessage(divisionFormMessage, '', 'info');
    showModal(divisionFormModal);
    divisionNameInput.focus();
  }

  function closeDivisionFormModal() {
    if (isSaving) return;
    hideModal(divisionFormModal);
    editingDivision = null;
    divisionForm.reset();
  }

  async function submitDivisionForm(event) {
    event.preventDefault();
    if (isSaving) return;
    const name = divisionNameInput.value.trim();
    const description = divisionDescriptionInput.value.trim();
    if (!name) {
      setMessage(divisionFormMessage, '분과명을 입력해 주세요.', 'error');
      divisionNameInput.focus();
      return;
    }

    const wasEditing = Boolean(editingDivision);
    const divisionId = wasEditing ? getDivisionId(editingDivision) : null;
    if (wasEditing && divisionId == null) {
      setMessage(divisionFormMessage, '연결된 분과 정보를 확인할 수 없습니다.', 'error');
      return;
    }

    isSaving = true;
    divisionFormSubmit.disabled = true;
    divisionFormClose.disabled = true;
    divisionFormCancel.disabled = true;
    divisionFormSubmit.textContent = '저장 중...';
    try {
      const rpcName = wasEditing ? 'update_admin_division' : 'create_admin_division';
      const params = wasEditing
        ? { p_division_id: divisionId, p_name: name, p_description: description || null }
        : { p_name: name, p_description: description || null };
      const { error } = await window.supabaseClient.rpc(rpcName, params);
      if (error) throw error;

      hideModal(divisionFormModal);
      editingDivision = null;
      divisionForm.reset();
      await loadDivisions();
      setMessage(pageMessage, wasEditing ? '분과 정보가 수정되었습니다.' : '분과가 추가되었습니다.', 'success');
    } catch (error) {
      logError(wasEditing ? 'update_admin_division RPC' : 'create_admin_division RPC', error);
      setMessage(divisionFormMessage, getUserMessage(error), 'error');
    } finally {
      isSaving = false;
      divisionFormSubmit.disabled = false;
      divisionFormClose.disabled = false;
      divisionFormCancel.disabled = false;
      divisionFormSubmit.textContent = wasEditing ? '수정 저장' : '추가';
    }
  }

  async function changeDivisionStatus(division, action) {
    const divisionId = getDivisionId(division);
    if (divisionId == null) {
      setMessage(pageMessage, '연결된 분과 정보를 확인할 수 없습니다.', 'error');
      return;
    }
    let confirmed = true;
    let successMessage = '';
    if (action === 'deactivate') {
      confirmed = window.confirm(
        '비활성화하면 신규 회원가입 및 분과 변경 선택지에서 제외됩니다.\n현재 소속회원과 활동 이력은 유지됩니다.\n\n분과를 비활성화하시겠습니까?'
      );
      successMessage = '분과가 비활성화되었습니다.';
    } else if (action === 'reactivate') {
      confirmed = window.confirm(`'${division.name || '선택 분과'}'를 다시 활성화하시겠습니까?`);
      successMessage = '분과가 다시 활성화되었습니다.';
    }
    if (!confirmed) return;

    setMessage(pageMessage, '분과 상태를 변경하고 있습니다.', 'info');
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_division_status', {
        p_division_id: divisionId,
        p_action: action,
        p_target_division_id: null,
        p_close_reason: null
      });
      if (error) throw error;
      await loadDivisions();
      setMessage(pageMessage, successMessage, 'success');
    } catch (error) {
      logError('set_admin_division_status RPC', error);
      setMessage(pageMessage, getUserMessage(error), 'error');
    }
  }

  function openCloseDivision(division) {
    closingDivision = division;
    closeModalTitle.textContent = `${division.name || '분과'} 폐지`;
    closeMemberCount.textContent = `현재 소속회원 ${division.memberCount.toLocaleString('ko-KR')}명이 선택한 분과로 이동됩니다.`;
    closeReasonInput.value = '';
    closeTargetSelect.replaceChildren();
    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.textContent = '선택해 주세요';
    closeTargetSelect.appendChild(placeholder);

    divisions.filter(function(target) {
      return target.currentStatus === 'active'
        && target.active === true
        && normalizeId(target.id) !== normalizeId(division.id)
        && getDivisionId(target) != null;
    }).forEach(function(target) {
      const option = document.createElement('option');
      option.value = normalizeId(getDivisionId(target));
      option.textContent = target.name || '-';
      closeTargetSelect.appendChild(option);
    });
    closeTargetSelect.disabled = closeTargetSelect.options.length <= 1;
    closeSubmit.disabled = closeTargetSelect.options.length <= 1;
    setMessage(
      closeMessage,
      closeTargetSelect.options.length <= 1 ? '회원 이관이 가능한 다른 운영 중 분과가 없습니다.' : '',
      'error'
    );
    showModal(closeModal);
  }

  function closeCloseDivisionModal() {
    if (isSaving) return;
    hideModal(closeModal);
    closingDivision = null;
    closeForm.reset();
  }

  function getMovedMemberCount(data) {
    const result = Array.isArray(data) ? data[0] : data;
    const value = result && typeof result === 'object' ? result.moved_member_count : result;
    const count = Number(value);
    return Number.isFinite(count) ? Math.max(0, count) : 0;
  }

  async function submitCloseDivision(event) {
    event.preventDefault();
    if (isSaving || !closingDivision) return;
    const targetDivisionId = closeTargetSelect.value;
    const reason = closeReasonInput.value.trim();
    if (!targetDivisionId || !reason) {
      setMessage(closeMessage, '이관 대상 분과와 폐지 사유를 모두 입력해 주세요.', 'error');
      return;
    }
    if (normalizeId(getDivisionId(closingDivision)) === normalizeId(targetDivisionId)) {
      setMessage(closeMessage, '같은 분과를 이관 대상으로 선택할 수 없습니다.', 'error');
      return;
    }

    const target = divisions.find(function(division) {
      return normalizeId(getDivisionId(division)) === normalizeId(targetDivisionId);
    });
    if (!target) {
      setMessage(closeMessage, '회원 이관 대상은 현재 운영 중인 분과만 선택할 수 있습니다.', 'error');
      return;
    }
    const expectedCount = closingDivision.memberCount;
    const confirmed = window.confirm(
      `'${closingDivision.name || '선택 분과'}'를 폐지하고\n소속회원 ${expectedCount.toLocaleString('ko-KR')}명을 '${target.name || '선택 분과'}'로 이동하시겠습니까?\n\n이 작업은 일반 화면에서 되돌릴 수 없습니다.`
    );
    if (!confirmed) return;

    isSaving = true;
    closeSubmit.disabled = true;
    closeModalClose.disabled = true;
    closeCancel.disabled = true;
    closeSubmit.textContent = '처리 중...';
    try {
      const { data, error } = await window.supabaseClient.rpc('set_admin_division_status', {
        p_division_id: getDivisionId(closingDivision),
        p_action: 'close',
        p_target_division_id: getDivisionId(target),
        p_close_reason: reason
      });
      if (error) throw error;
      const movedCount = getMovedMemberCount(data);
      hideModal(closeModal);
      closingDivision = null;
      closeForm.reset();
      await loadDivisions();
      setMessage(pageMessage, `분과가 폐지되었으며 ${movedCount.toLocaleString('ko-KR')}명의 회원이 이동되었습니다.`, 'success');
    } catch (error) {
      logError('set_admin_division_status close RPC', error);
      setMessage(closeMessage, getUserMessage(error), 'error');
    } finally {
      isSaving = false;
      closeModalClose.disabled = false;
      closeCancel.disabled = false;
      closeSubmit.textContent = '폐지 및 회원 이관';
      closeSubmit.disabled = closeTargetSelect.options.length <= 1;
    }
  }

  function closeLeaderModal() {
    if (isSaving) return;
    hideModal(leaderModal);
    currentDivision = null;
    currentCandidates = [];
    selectedProfileId = null;
    candidateList.replaceChildren();
    setMessage(leaderMessage, '', 'info');
  }

  function getFilteredCandidates() {
    const keyword = candidateSearchInput.value.trim().toLocaleLowerCase('ko-KR');
    if (!keyword) return currentCandidates;
    const field = candidateSearchType.value === 'email' ? 'email' : 'name';
    return currentCandidates.filter(function(candidate) {
      return String(candidate[field] || '').toLocaleLowerCase('ko-KR').includes(keyword);
    });
  }

  function updateCandidateSearchPlaceholder() {
    candidateSearchInput.placeholder = candidateSearchType.value === 'email'
      ? '이메일을 입력하세요'
      : '성명을 입력하세요';
  }

  function renderCandidates() {
    candidateList.replaceChildren();
    selectedProfileId = null;
    leaderSubmit.disabled = true;
    const filteredCandidates = getFilteredCandidates();
    const isSearching = Boolean(candidateSearchInput.value.trim());
    candidateCount.textContent = isSearching
      ? `검색 결과 ${filteredCandidates.length.toLocaleString('ko-KR')}명`
      : `현재 소속회원 ${currentCandidates.length.toLocaleString('ko-KR')}명`;
    candidateCount.classList.remove('hidden');

    if (filteredCandidates.length === 0) {
      candidateTableWrap.classList.add('hidden');
      candidateEmpty.textContent = currentCandidates.length === 0
        ? '현재 분과 소속회원이 없습니다.'
        : '검색 조건에 해당하는 회원이 없습니다.';
      candidateEmpty.classList.remove('hidden');
      return;
    }
    candidateEmpty.classList.add('hidden');
    candidateTableWrap.classList.remove('hidden');

    filteredCandidates.forEach(function(candidate) {
      const isCurrentLeader = candidate.is_current_leader === true;
      const row = document.createElement('tr');
      if (isCurrentLeader) row.className = 'bg-blue-50/60';
      const selectCell = document.createElement('td');
      selectCell.className = 'px-3 py-3 text-center';
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'community-leader-candidate';
      radio.value = normalizeId(candidate.profile_id);
      radio.disabled = isCurrentLeader;
      radio.className = 'h-4 w-4 accent-[#0066CC] disabled:cursor-not-allowed';
      selectCell.appendChild(radio);
      const values = [candidate.member_number, candidate.name, candidate.email, candidate.affiliation];
      const cells = values.map(function(value, index) {
        const cell = document.createElement('td');
        cell.className = `px-3 py-3 text-sm ${index === 1 ? 'font-semibold text-slate-900' : 'text-slate-700'}`;
        cell.textContent = value || '-';
        return cell;
      });
      if (isCurrentLeader) {
        const badge = document.createElement('span');
        badge.className = 'ml-2 inline-flex rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-[#0066CC]';
        badge.textContent = '현재 분과장';
        cells[1].appendChild(badge);
      }
      row.append(selectCell, ...cells);
      candidateList.appendChild(row);
    });
  }

  async function openLeaderModal(division) {
    if (division.currentStatus !== 'active') return;
    currentDivision = division;
    leaderDivisionName.textContent = division.name || '-';
    leaderModalTitle.textContent = division.leader ? '분과장 변경' : '분과장 지정';
    leaderSubmit.textContent = division.leader ? '분과장 변경' : '분과장 지정';
    leaderSubmit.disabled = true;
    candidateTableWrap.classList.add('hidden');
    candidateEmpty.classList.add('hidden');
    candidateSearch.classList.add('hidden');
    candidateCount.classList.add('hidden');
    candidateSearchType.value = 'name';
    candidateSearchInput.value = '';
    updateCandidateSearchPlaceholder();
    setMessage(leaderMessage, '현재 소속회원을 불러오고 있습니다.', 'info');
    showModal(leaderModal);
    try {
      currentCandidates = await loadLeaderCandidates(division.id);
      const currentLeaderCandidate = currentCandidates.find(function(candidate) {
        return candidate.is_current_leader === true;
      });
      currentDivision.leader = currentLeaderCandidate
        ? {
            profile_id: currentLeaderCandidate.profile_id,
            position_title: currentLeaderCandidate.position_title,
            profile: {
              member_number: currentLeaderCandidate.member_number,
              name: currentLeaderCandidate.name
            }
          }
        : null;
      candidateSearch.classList.remove('hidden');
      renderCandidates();
      const divisionAlternatives = currentCandidates.filter(function(candidate) { return candidate.is_current_leader !== true; });
      setMessage(leaderMessage, currentLeaderCandidate && divisionAlternatives.length === 0
        ? '분과장을 변경할 다른 분과회원이 없습니다. 현재 분과장의 직책명은 별도로 수정하거나, 책임자 지정을 해제할 수 있습니다.'
        : '', 'info');
    } catch (error) {
      logError('분과장 후보 조회', error);
      currentCandidates = [];
      renderCandidates();
      candidateSearch.classList.add('hidden');
      candidateCount.classList.add('hidden');
      setMessage(leaderMessage, '분과장 후보를 불러오지 못했습니다. 다시 시도해 주세요.', 'error');
    }
  }

  async function saveLeader() {
    if (isSaving || !currentDivision || !selectedProfileId) return;
    const candidate = currentCandidates.find(function(member) {
      return normalizeId(member.profile_id) === normalizeId(selectedProfileId);
    });
    if (!candidate) return;
    const oldLeader = currentDivision.leader;
    if (oldLeader && normalizeId(oldLeader.profile_id) === normalizeId(candidate.profile_id)) {
      setMessage(leaderMessage, '현재 분과장입니다.', 'info');
      leaderSubmit.disabled = true;
      return;
    }
    const wasReplacement = Boolean(oldLeader);
    if (wasReplacement) {
      const oldName = oldLeader.profile && oldLeader.profile.name ? oldLeader.profile.name : '기존 분과장';
      const newName = candidate.name || '선택 회원';
      if (!window.confirm(`현재 분과장을 [${oldName}]에서 [${newName}]으로 변경하시겠습니까?\n\n기존 분과장의 직책 이력은 보존됩니다.`)) return;
    }

    isSaving = true;
    leaderSubmit.disabled = true;
    leaderModalClose.disabled = true;
    leaderCancel.disabled = true;
    leaderSubmit.textContent = '저장 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_community_organization_leader', {
        p_organization_id: currentDivision.id,
        p_profile_id: candidate.profile_id,
        p_position_title: '분과장'
      });
      if (error) throw error;
      hideModal(leaderModal);
      currentDivision = null;
      currentCandidates = [];
      selectedProfileId = null;
      await loadDivisions();
      setMessage(pageMessage, wasReplacement ? '분과장이 변경되었습니다.' : '분과장이 지정되었습니다.', 'success');
    } catch (error) {
      logError('set_admin_community_organization_leader RPC', error);
      setMessage(leaderMessage, '분과장 지정 중 오류가 발생했습니다. 다시 시도해 주세요.', 'error');
    } finally {
      isSaving = false;
      leaderModalClose.disabled = false;
      leaderCancel.disabled = false;
      if (currentDivision) {
        leaderSubmit.textContent = currentDivision.leader ? '분과장 변경' : '분과장 지정';
        leaderSubmit.disabled = !selectedProfileId;
      }
    }
  }

  function getLeaderTypeLabel(type) { return type === 'division' ? '분과장' : type === 'small_group' ? '리더' : '위원장'; }
  function getLeaderMemberLabel(type) { return type === 'division' ? '분과회원' : type === 'small_group' ? '회원' : '위원'; }
  function getLeaderActionMessage(type, error, action) {
    const message = String(error && error.message || '');
    const label = getLeaderTypeLabel(type);
    if (message.includes('Organization not found')) return '조직을 찾을 수 없습니다.';
    if (message.includes('Current leader not found')) return `현재 ${label}이(가) 지정되어 있지 않습니다.`;
    if (message.includes('Closed organization cannot be modified')) return '폐지된 조직의 책임자 정보는 변경할 수 없습니다.';
    if (message.includes('Candidate is not a current organization member')) return '현재 소속회원만 책임자로 지정할 수 있습니다.';
    if (message.includes('Admin permission required')) return '관리자 권한이 필요합니다.';
    return action === 'unset' ? '책임자 지정 해제 중 오류가 발생했습니다. 다시 시도해 주세요.' : '책임자 직책명 수정 중 오류가 발생했습니다. 다시 시도해 주세요.';
  }

  function getLeaderSnapshot(organization) {
    const leader = organization.leader || {};
    return {
      profile_id: leader.profile_id || leader.profile && leader.profile.id || null,
      name: leader.profile && leader.profile.name || leader.name || '-',
      email: leader.profile && leader.profile.email || leader.email || '-',
      position_title: leader.position_title || ''
    };
  }

  async function loadLeaderDetails(type, organization) {
    const leader = getLeaderSnapshot(organization);
    let data;
    if (type === 'division') {
      const result = await window.supabaseClient.rpc('get_admin_community_leader_candidates', { p_organization_id: organization.id });
      if (result.error) throw result.error;
      data = result.data || [];
    } else if (type === 'committee') {
      const result = await window.supabaseClient.rpc('get_admin_committee_members', { p_organization_id: organization.id });
      if (result.error) throw result.error;
      data = result.data || [];
    } else {
      const result = await window.supabaseClient.rpc('get_admin_small_group_members', { p_organization_id: organization.id });
      if (result.error) throw result.error;
      data = result.data || [];
    }
    const resolved = data.find(function(member) {
      return normalizeId(member.profile_id) === normalizeId(leader.profile_id)
        || member.is_current_leader === true || String(member.organization_role || member.role || '').toLowerCase() === 'leader';
    }) || {};
    return {
      profile_id: resolved.profile_id || leader.profile_id,
      name: resolved.name || leader.name,
      email: resolved.email || leader.email,
      position_title: resolved.position_title || leader.position_title
    };
  }

  async function refreshLeaderOrganization(type, organizationId, message) {
    if (type === 'division') {
      await loadDivisions();
    } else if (type === 'committee') {
      await loadCommittees();
      if (!committeeMembersModal.classList.contains('hidden') && managedCommittee && normalizeId(managedCommittee.id) === normalizeId(organizationId)) await loadCommitteeMembers();
    } else {
      await loadSmallGroups();
      if (!smallGroupMembersModal.classList.contains('hidden') && managedSmallGroup && normalizeId(managedSmallGroup.id) === normalizeId(organizationId)) await loadSmallGroupMembers();
    }
    setMessage(pageMessage, message, 'success');
  }

  async function openLeaderTitleModal(type, organization) {
    const snapshot = getLeaderSnapshot(organization);
    if (!snapshot.profile_id) return;
    leaderTitleContext = { type, organization, leader: snapshot };
    const label = getLeaderTypeLabel(type);
    leaderTitleType.textContent = `${label} 정보`;
    leaderTitleName.textContent = snapshot.name || '-';
    leaderTitleEmail.textContent = snapshot.email || '-';
    leaderTitleCurrent.textContent = snapshot.position_title || label;
    leaderTitleInput.value = snapshot.position_title || label;
    setMessage(leaderTitleMessage, '', 'info');
    showModal(leaderTitleModal);
    try {
      const details = await loadLeaderDetails(type, organization);
      if (!leaderTitleContext || leaderTitleContext.organization !== organization) return;
      leaderTitleContext.leader = details;
      leaderTitleName.textContent = details.name || '-';
      leaderTitleEmail.textContent = details.email || '-';
      leaderTitleCurrent.textContent = details.position_title || label;
      leaderTitleInput.value = details.position_title || label;
    } catch (error) {
      logError('책임자 상세 조회', error);
      setMessage(leaderTitleMessage, '책임자 정보를 불러오지 못했습니다. 현재 정보로 계속할 수 있습니다.', 'info');
    }
  }

  function closeLeaderTitleModal() {
    if (isSaving) return;
    hideModal(leaderTitleModal);
    leaderTitleContext = null;
    leaderTitleForm.reset();
  }

  async function submitLeaderTitle(event) {
    event.preventDefault();
    if (isSaving || !leaderTitleContext || !leaderTitleContext.leader.profile_id) return;
    const { type, organization, leader } = leaderTitleContext;
    const positionTitle = leaderTitleInput.value.trim() || getLeaderTypeLabel(type);
    isSaving = true;
    leaderTitleSubmit.disabled = true;
    leaderTitleSubmit.textContent = '저장 중...';
    try {
      const { error } = await window.supabaseClient.rpc('set_admin_community_organization_leader', {
        p_organization_id: organization.id,
        p_profile_id: leader.profile_id,
        p_position_title: positionTitle
      });
      if (error) throw error;
      hideModal(leaderTitleModal);
      leaderTitleContext = null;
      await refreshLeaderOrganization(type, organization.id, `${getLeaderTypeLabel(type)} 직책명이 수정되었습니다.`);
    } catch (error) {
      logError('set_admin_community_organization_leader title RPC', error);
      setMessage(leaderTitleMessage, getLeaderActionMessage(type, error, 'title'), 'error');
    } finally {
      isSaving = false;
      leaderTitleSubmit.disabled = false;
      leaderTitleSubmit.textContent = '저장';
    }
  }

  async function unsetOrganizationLeader(type, organization) {
    if (isSaving || !organization.leader) return;
    const label = getLeaderTypeLabel(type);
    const memberLabel = getLeaderMemberLabel(type);
    if (!window.confirm(`현재 ${label} 지정을 해제하시겠습니까?\n${type === 'division' ? '분과' : type === 'committee' ? '위원회' : '소모임'} 소속은 유지되며 일반 ${memberLabel}(으)로 변경됩니다.`)) return;
    isSaving = true;
    try {
      const { error } = await window.supabaseClient.rpc('unset_admin_community_organization_leader', {
        p_organization_id: organization.id
      });
      if (error) throw error;
      await refreshLeaderOrganization(type, organization.id, `${label} 지정이 해제되었습니다.`);
    } catch (error) {
      logError('unset_admin_community_organization_leader RPC', error);
      setMessage(pageMessage, getLeaderActionMessage(type, error, 'unset'), 'error');
    } finally {
      isSaving = false;
    }
  }

  async function logout() {
    logoutButton.disabled = true;
    deniedLogoutButton.disabled = true;
    const { error } = await window.supabaseClient.auth.signOut();
    if (error) {
      logError('관리자 로그아웃', error);
      logoutButton.disabled = false;
      deniedLogoutButton.disabled = false;
      return;
    }
    window.location.replace('cdak-console.html');
  }

  statusFilter.addEventListener('change', renderDivisions);
  divisionTab.addEventListener('click', function() { activateTab('division'); });
  committeeTab.addEventListener('click', function() { activateTab('committee'); });
  smallGroupTab.addEventListener('click', function() { activateTab('smallGroup'); });
  addDivisionButton.addEventListener('click', openCreateDivision);
  divisionForm.addEventListener('submit', submitDivisionForm);
  divisionFormClose.addEventListener('click', closeDivisionFormModal);
  divisionFormCancel.addEventListener('click', closeDivisionFormModal);
  divisionFormModal.addEventListener('click', function(event) {
    if (event.target === divisionFormModal) closeDivisionFormModal();
  });
  closeForm.addEventListener('submit', submitCloseDivision);
  closeModalClose.addEventListener('click', closeCloseDivisionModal);
  closeCancel.addEventListener('click', closeCloseDivisionModal);
  closeModal.addEventListener('click', function(event) {
    if (event.target === closeModal) closeCloseDivisionModal();
  });
  divisionList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-action][data-organization-id]');
    if (!button) return;
    const division = findDivision(button.dataset.organizationId);
    if (!division) return;
    if (button.dataset.action === 'leader') openLeaderModal(division);
    if (button.dataset.action === 'edit-leader-title') openLeaderTitleModal('division', division);
    if (button.dataset.action === 'unset-leader') unsetOrganizationLeader('division', division);
    if (button.dataset.action === 'edit') openEditDivision(division);
    if (button.dataset.action === 'deactivate') changeDivisionStatus(division, 'deactivate');
    if (button.dataset.action === 'reactivate') changeDivisionStatus(division, 'reactivate');
    if (button.dataset.action === 'close') openCloseDivision(division);
  });
  committeeStatusFilter.addEventListener('change', renderCommittees);
  addCommitteeButton.addEventListener('click', openCreateCommittee);
  committeeForm.addEventListener('submit', submitCommitteeForm);
  committeeFormClose.addEventListener('click', closeCommitteeFormModal);
  committeeFormCancel.addEventListener('click', closeCommitteeFormModal);
  committeeFormModal.addEventListener('click', function(event) {
    if (event.target === committeeFormModal) closeCommitteeFormModal();
  });
  closeCommitteeForm.addEventListener('submit', submitCloseCommittee);
  closeCommitteeModalClose.addEventListener('click', closeCloseCommitteeModal);
  closeCommitteeCancel.addEventListener('click', closeCloseCommitteeModal);
  closeCommitteeModal.addEventListener('click', function(event) {
    if (event.target === closeCommitteeModal) closeCloseCommitteeModal();
  });
  committeeList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-committee-action][data-organization-id]');
    if (!button) return;
    const committee = findCommittee(button.dataset.organizationId);
    if (!committee) return;
    if (button.dataset.committeeAction === 'edit') openEditCommittee(committee);
    if (button.dataset.committeeAction === 'leader') openCommitteeLeaderModal(committee);
    if (button.dataset.committeeAction === 'edit-leader-title') openLeaderTitleModal('committee', committee);
    if (button.dataset.committeeAction === 'unset-leader') unsetOrganizationLeader('committee', committee);
    if (button.dataset.committeeAction === 'members') openCommitteeMembers(committee);
    if (button.dataset.committeeAction === 'join-requests') openJoinRequests('committee', committee);
    if (button.dataset.committeeAction === 'leave-requests') openLeaveRequests('committee', committee);
    if (button.dataset.committeeAction === 'deactivate') changeCommitteeStatus(committee, 'deactivate', button);
    if (button.dataset.committeeAction === 'reactivate') changeCommitteeStatus(committee, 'reactivate', button);
    if (button.dataset.committeeAction === 'close') openCloseCommittee(committee);
  });
  smallGroupStatusFilter.addEventListener('change', renderSmallGroups);
  addSmallGroupButton.addEventListener('click', openCreateSmallGroup);
  smallGroupForm.addEventListener('submit', submitSmallGroupForm);
  smallGroupFormClose.addEventListener('click', closeSmallGroupFormModal);
  smallGroupFormCancel.addEventListener('click', closeSmallGroupFormModal);
  smallGroupFormModal.addEventListener('click', function(event) {
    if (event.target === smallGroupFormModal) closeSmallGroupFormModal();
  });
  closeSmallGroupForm.addEventListener('submit', submitCloseSmallGroup);
  closeSmallGroupModalClose.addEventListener('click', closeCloseSmallGroupModal);
  closeSmallGroupCancel.addEventListener('click', closeCloseSmallGroupModal);
  closeSmallGroupModal.addEventListener('click', function(event) {
    if (event.target === closeSmallGroupModal) closeCloseSmallGroupModal();
  });
  smallGroupList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-small-group-action][data-organization-id]');
    if (!button) return;
    const smallGroup = findSmallGroup(button.dataset.organizationId);
    if (!smallGroup) return;
    if (button.dataset.smallGroupAction === 'edit') openEditSmallGroup(smallGroup);
    if (button.dataset.smallGroupAction === 'members') openSmallGroupMembers(smallGroup);
    if (button.dataset.smallGroupAction === 'leader') openSmallGroupLeaderModal(smallGroup);
    if (button.dataset.smallGroupAction === 'edit-leader-title') openLeaderTitleModal('small_group', smallGroup);
    if (button.dataset.smallGroupAction === 'unset-leader') unsetOrganizationLeader('small_group', smallGroup);
    if (button.dataset.smallGroupAction === 'join-requests') openJoinRequests('small_group', smallGroup);
    if (button.dataset.smallGroupAction === 'leave-requests') openLeaveRequests('small_group', smallGroup);
    if (button.dataset.smallGroupAction === 'deactivate') changeSmallGroupStatus(smallGroup, 'deactivate', button);
    if (button.dataset.smallGroupAction === 'reactivate') changeSmallGroupStatus(smallGroup, 'reactivate', button);
    if (button.dataset.smallGroupAction === 'close') openCloseSmallGroup(smallGroup);
  });
  smallGroupMembersModalClose.addEventListener('click', closeSmallGroupMembersModal);
  smallGroupMembersModal.addEventListener('click', function(event) { if (event.target === smallGroupMembersModal) closeSmallGroupMembersModal(); });
  smallGroupCurrentSearchInput.addEventListener('input', renderSmallGroupMembers);
  smallGroupCurrentSearchType.addEventListener('change', function() { smallGroupCurrentSearchInput.value = ''; smallGroupCurrentSearchInput.placeholder = smallGroupCurrentSearchType.value === 'email' ? '이메일을 입력하세요' : '성명을 입력하세요'; renderSmallGroupMembers(); });
  smallGroupMemberSearchType.addEventListener('change', function() { smallGroupMemberSearchInput.value = ''; smallGroupMemberSearchInput.placeholder = smallGroupMemberSearchType.value === 'email' ? '이메일을 입력하세요' : '성명을 입력하세요'; });
  smallGroupMemberSearchForm.addEventListener('submit', searchSmallGroupMemberCandidates);
  smallGroupMemberSearchResultList.addEventListener('click', function(event) { const button = event.target.closest('[data-small-group-candidate-action="add"]'); if (button) addSmallGroupMember(button); });
  smallGroupCurrentList.addEventListener('click', function(event) { const button = event.target.closest('[data-small-group-member-action]'); if (!button) return; const member = smallGroupMembers.find(function(item) { return normalizeId(item.profile_id) === normalizeId(button.dataset.profileId); }); if (button.dataset.smallGroupMemberAction === 'remove') removeSmallGroupMember(button); if (button.dataset.smallGroupMemberAction === 'set-co-manager' && member) openSmallGroupCoManagerModal(member); if (button.dataset.smallGroupMemberAction === 'unset-co-manager') unsetSmallGroupCoManager(button); });
  smallGroupLeaderClose.addEventListener('click', closeSmallGroupLeaderModal);
  smallGroupLeaderCancel.addEventListener('click', closeSmallGroupLeaderModal);
  smallGroupLeaderModal.addEventListener('click', function(event) { if (event.target === smallGroupLeaderModal) closeSmallGroupLeaderModal(); });
  smallGroupLeaderSearchInput.addEventListener('input', renderSmallGroupLeaderCandidates);
  smallGroupLeaderSearchType.addEventListener('change', function() { smallGroupLeaderSearchInput.value = ''; smallGroupLeaderSearchInput.placeholder = smallGroupLeaderSearchType.value === 'email' ? '이메일을 입력하세요' : '성명을 입력하세요'; renderSmallGroupLeaderCandidates(); });
  smallGroupLeaderList.addEventListener('change', function(event) { const radio = event.target.closest('input[name="small-group-leader-candidate"]'); if (!radio) return; selectedSmallGroupLeaderProfileId = radio.value; smallGroupLeaderSubmit.disabled = false; smallGroupLeaderList.querySelectorAll('tr').forEach(function(row) { row.classList.remove('bg-blue-50'); }); radio.closest('tr').classList.add('bg-blue-50'); });
  smallGroupLeaderSubmit.addEventListener('click', saveSmallGroupLeader);
  smallGroupCoManagerForm.addEventListener('submit', submitSmallGroupCoManager);
  smallGroupCoManagerClose.addEventListener('click', closeSmallGroupCoManagerModal);
  smallGroupCoManagerCancel.addEventListener('click', closeSmallGroupCoManagerModal);
  smallGroupCoManagerModal.addEventListener('click', function(event) { if (event.target === smallGroupCoManagerModal) closeSmallGroupCoManagerModal(); });
  committeeMembersModalClose.addEventListener('click', closeCommitteeMembersModal);
  committeeMembersModal.addEventListener('click', function(event) {
    if (event.target === committeeMembersModal) closeCommitteeMembersModal();
  });
  currentMembersSearchInput.addEventListener('input', renderCurrentCommitteeMembers);
  currentMembersSearchType.addEventListener('change', function() {
    currentMembersSearchInput.value = '';
    updateCurrentMemberSearchPlaceholder();
    renderCurrentCommitteeMembers();
    currentMembersSearchInput.focus();
  });
  committeeMemberSearchForm.addEventListener('submit', searchCommitteeMemberCandidates);
  committeeMemberSearchType.addEventListener('change', function() {
    committeeMemberSearchInput.placeholder = committeeMemberSearchType.value === 'email'
      ? '이메일을 입력하세요'
      : '성명을 입력하세요';
  });
  currentMembersList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-committee-member-action]');
    if (!button) return;
    const member = committeeMembers.find(function(item) {
      return normalizeId(item.profile_id) === normalizeId(button.dataset.profileId);
    });
    if (button.dataset.committeeMemberAction === 'remove') removeCommitteeMember(button);
    if (button.dataset.committeeMemberAction === 'set-co-manager' && member) openCoManagerModal(member);
    if (button.dataset.committeeMemberAction === 'unset-co-manager') unsetCoManager(button);
  });
  committeeMemberSearchResultList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-committee-member-action="add"]');
    if (button) addCommitteeMember(button);
  });
  committeeLeaderClose.addEventListener('click', closeCommitteeLeaderModal);
  committeeLeaderCancel.addEventListener('click', closeCommitteeLeaderModal);
  committeeLeaderModal.addEventListener('click', function(event) {
    if (event.target === committeeLeaderModal) closeCommitteeLeaderModal();
  });
  committeeLeaderSearchInput.addEventListener('input', renderCommitteeLeaderCandidates);
  committeeLeaderSearchType.addEventListener('change', function() {
    committeeLeaderSearchInput.value = '';
    updateCommitteeLeaderSearchPlaceholder();
    renderCommitteeLeaderCandidates();
    committeeLeaderSearchInput.focus();
  });
  committeeLeaderList.addEventListener('change', function(event) {
    const radio = event.target.closest('input[name="community-committee-leader-candidate"]');
    if (!radio) return;
    selectedCommitteeLeaderProfileId = radio.value;
    committeeLeaderSubmit.disabled = false;
    committeeLeaderList.querySelectorAll('tr').forEach(function(row) {
      row.classList.remove('bg-blue-50');
    });
    radio.closest('tr').classList.add('bg-blue-50');
  });
  committeeLeaderSubmit.addEventListener('click', saveCommitteeLeader);
  coManagerForm.addEventListener('submit', submitCoManager);
  coManagerClose.addEventListener('click', closeCoManagerModal);
  coManagerCancel.addEventListener('click', closeCoManagerModal);
  coManagerModal.addEventListener('click', function(event) {
    if (event.target === coManagerModal) closeCoManagerModal();
  });
  joinRequestsClose.addEventListener('click', closeJoinRequestsModal);
  joinRequestsModal.addEventListener('click', function(event) {
    if (event.target === joinRequestsModal) closeJoinRequestsModal();
  });
  joinRequestsList.addEventListener('click', function(event) {
    const button = event.target.closest('[data-join-request-action]');
    if (!button) return;
    const request = getJoinRequest(button.dataset.requestId);
    if (button.dataset.joinRequestAction === 'approve') approveJoinRequest(button);
    if (button.dataset.joinRequestAction === 'reject' && request) openRejectJoinRequest(request);
  });
  rejectJoinRequestForm.addEventListener('submit', submitRejectJoinRequest);
  rejectJoinRequestClose.addEventListener('click', closeRejectJoinRequestModal);
  rejectJoinRequestCancel.addEventListener('click', closeRejectJoinRequestModal);
  rejectJoinRequestModal.addEventListener('click', function(event) {
    if (event.target === rejectJoinRequestModal) closeRejectJoinRequestModal();
  });
  leaveRequestsClose.addEventListener('click', closeLeaveRequests);
  leaveRequestsModal.addEventListener('click', function(event) { if (event.target === leaveRequestsModal) closeLeaveRequests(); });
  leaveRequestsList.addEventListener('click', function(event) { const button = event.target.closest('[data-leave-request-action]'); if (!button) return; if (button.dataset.leaveRequestAction === 'approve') approveLeaveRequest(button); if (button.dataset.leaveRequestAction === 'reject') { const request = getManagedLeaveRequest(button.dataset.requestId); if (request) openRejectLeaveRequest(request); } });
  rejectLeaveRequestForm.addEventListener('submit', submitRejectLeaveRequest);
  rejectLeaveRequestClose.addEventListener('click', closeRejectLeaveRequest);
  rejectLeaveRequestCancel.addEventListener('click', closeRejectLeaveRequest);
  rejectLeaveRequestModal.addEventListener('click', function(event) { if (event.target === rejectLeaveRequestModal) closeRejectLeaveRequest(); });
  candidateList.addEventListener('change', function(event) {
    const radio = event.target.closest('input[name="community-leader-candidate"]');
    if (!radio) return;
    selectedProfileId = radio.value;
    setMessage(leaderMessage, '', 'info');
    leaderSubmit.disabled = false;
    candidateList.querySelectorAll('tr').forEach(function(row) {
      row.classList.remove('bg-blue-50');
    });
    radio.closest('tr').classList.add('bg-blue-50');
  });
  candidateSearchInput.addEventListener('input', renderCandidates);
  candidateSearchType.addEventListener('change', function() {
    candidateSearchInput.value = '';
    updateCandidateSearchPlaceholder();
    renderCandidates();
    candidateSearchInput.focus();
  });
  leaderModalClose.addEventListener('click', closeLeaderModal);
  leaderCancel.addEventListener('click', closeLeaderModal);
  leaderModal.addEventListener('click', function(event) {
    if (event.target === leaderModal) closeLeaderModal();
  });
  leaderSubmit.addEventListener('click', saveLeader);
  leaderTitleForm.addEventListener('submit', submitLeaderTitle);
  leaderTitleClose.addEventListener('click', closeLeaderTitleModal);
  leaderTitleCancel.addEventListener('click', closeLeaderTitleModal);
  leaderTitleModal.addEventListener('click', function(event) { if (event.target === leaderTitleModal) closeLeaderTitleModal(); });
  logoutButton.addEventListener('click', logout);
  deniedLogoutButton.addEventListener('click', logout);

  try {
    const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session) {
      window.location.replace('cdak-console.html');
      return;
    }
    const { data: isAdmin, error: adminError } = await window.supabaseClient.rpc('is_admin_user');
    if (adminError) throw adminError;
    loadingView.classList.add('hidden');
    if (isAdmin !== true) {
      deniedView.classList.remove('hidden');
      deniedView.classList.add('flex');
      return;
    }
    contentView.classList.remove('hidden');
    try {
      const { error: expireError } = await window.supabaseClient.rpc('expire_due_community_organizations');
      if (expireError) throw expireError;
    } catch (error) {
      console.warn('조직 운영기간 만료 상태 반영에 실패했습니다.', {
        message: error && error.message,
        code: error && error.code
      });
    }
    await loadDivisions();
  } catch (error) {
    logError('조직관리 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
