document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#console-home-loading');
  const contentView = document.querySelector('#console-home-content');
  const deniedView = document.querySelector('#console-home-denied');
  const logoutButton = document.querySelector('#console-logout-button');
  const deniedLogoutButton = document.querySelector('#console-denied-logout-button');
  const memberSearchForm = document.querySelector('#admin-member-search-form');
  const memberScopeSelect = document.querySelector('#admin-member-scope');
  const memberSearchInput = document.querySelector('#admin-member-search');
  const memberSearchButton = document.querySelector('#admin-member-search-button');
  const memberTotalCount = document.querySelector('#admin-member-total-count');
  const memberMessage = document.querySelector('#admin-member-message');
  const memberTableWrap = document.querySelector('#admin-member-table-wrap');
  const memberList = document.querySelector('#admin-member-list');
  const memberEmpty = document.querySelector('#admin-member-empty');
  const memberSelectAll = document.querySelector('#admin-member-select-all');
  const memberSelectInactiveButton = document.querySelector('#admin-member-select-inactive-button');
  const memberBulkActivationButton = document.querySelector('#admin-member-bulk-activation-button');
  const memberActivationProgress = document.querySelector('#admin-member-activation-progress');
  const memberActivationProgressTitle = document.querySelector('#admin-member-activation-progress-title');
  const memberActivationProgressMessage = document.querySelector('#admin-member-activation-progress-message');
  const memberActivationProgressTotal = document.querySelector('#admin-member-activation-total');
  const memberActivationProgressSuccess = document.querySelector('#admin-member-activation-success');
  const memberActivationProgressFailure = document.querySelector('#admin-member-activation-failure');
  const memberActivationProgressRemaining = document.querySelector('#admin-member-activation-remaining');
  const memberActivationStopButton = document.querySelector('#admin-member-activation-stop-button');
  const memberActivationRetryButton = document.querySelector('#admin-member-activation-retry-button');
  const memberDetail = document.querySelector('#admin-member-detail');
  const memberDetailClose = document.querySelector('#admin-member-detail-close');
  const memberDetailMessage = document.querySelector('#admin-member-detail-message');
  const memberDetailList = document.querySelector('#admin-member-detail-list');
  const memberActivationSection = document.querySelector('#admin-member-activation');
  const memberActivationStatus = document.querySelector('#admin-member-activation-status');
  const memberActivationCount = document.querySelector('#admin-member-activation-count');
  const memberActivationSentAt = document.querySelector('#admin-member-activation-sent-at');
  const memberActivationSendButton = document.querySelector('#admin-member-activation-send-button');
  const memberActivationMessage = document.querySelector('#admin-member-activation-message');
  const memberDuesSection = document.querySelector('#admin-member-dues');
  const memberDuesYearSelect = document.querySelector('#admin-member-dues-year');
  const memberDuesMessage = document.querySelector('#admin-member-dues-message');
  const memberDuesStatus = document.querySelector('#admin-member-dues-status');
  const memberDuesPaidButton = document.querySelector('#admin-member-dues-paid-button');
  const personalMembersTab = document.querySelector('#personal-members-tab');
  const organizationMembersTab = document.querySelector('#organization-members-tab');
  const personalMembersPanel = document.querySelector('#personal-members-panel');
  const organizationMembersPanel = document.querySelector('#organization-members-panel');
  const organizationSearchForm = document.querySelector('#admin-organization-search-form');
  const organizationStatusSelect = document.querySelector('#admin-organization-status');
  const organizationSearchInput = document.querySelector('#admin-organization-search');
  const organizationSearchButton = document.querySelector('#admin-organization-search-button');
  const organizationYearLabel = document.querySelector('#admin-organization-year-label');
  const organizationTotalCountElement = document.querySelector('#admin-organization-total-count');
  const organizationMessage = document.querySelector('#admin-organization-message');
  const organizationTableWrap = document.querySelector('#admin-organization-table-wrap');
  const organizationList = document.querySelector('#admin-organization-list');
  const organizationEmpty = document.querySelector('#admin-organization-empty');
  const organizationPreviousButton = document.querySelector('#admin-organization-prev-button');
  const organizationNextButton = document.querySelector('#admin-organization-next-button');
  const organizationPageInfo = document.querySelector('#admin-organization-page-info');
  const organizationDetail = document.querySelector('#admin-organization-detail');
  const organizationDetailClose = document.querySelector('#admin-organization-detail-close');
  const organizationDetailMessage = document.querySelector('#admin-organization-detail-message');
  const organizationDetailList = document.querySelector('#admin-organization-detail-list');
  const organizationMembersCount = document.querySelector('#admin-organization-members-count');
  const organizationMembersCountNote = document.querySelector('#admin-organization-members-count-note');
  const organizationMembersMessage = document.querySelector('#admin-organization-members-message');
  const organizationMembersTableWrap = document.querySelector('#admin-organization-members-table-wrap');
  const organizationMembersList = document.querySelector('#admin-organization-members-list');
  const organizationMembersEmpty = document.querySelector('#admin-organization-members-empty');
  const ORGANIZATION_PAGE_SIZE = 50;
  const ORGANIZATION_DUES_YEAR = new Date().getFullYear();
  let currentDetailProfileId = null;
  let currentMemberListOffset = 0;
  let memberListRowsByProfileId = new Map();
  const selectedActivationMembers = new Map();
  let bulkActivationRunning = false;
  let bulkActivationStopRequested = false;
  let failedActivationMembers = [];
  let currentOrganizationListOffset = 0;
  let organizationTotalCount = 0;
  let currentDetailOrganizationId = null;

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  function getMemberRows(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.rows)) return data.rows;
    return [];
  }

  function canSendActivationEmail(member) {
    const activationStatus = member.activation_status;
    const isLegacyMember = member.legacy_imported === true
      || activationStatus === '기존회원 · 미활성';
    const hasAuthUserId = Object.prototype.hasOwnProperty.call(member, 'auth_user_id');
    const hasNoAuthUserId = hasAuthUserId && (member.auth_user_id == null || member.auth_user_id === '');
    const isInactive = activationStatus === '기존회원 · 미활성'
      || member.is_activated === false
      || hasNoAuthUserId;
    const hasEmail = typeof member.email === 'string' && member.email.trim().length > 0;
    return isLegacyMember && isInactive && hasEmail && member.profile_id != null;
  }

  function getVisibleEligibleActivationMembers() {
    return Array.from(memberListRowsByProfileId.values()).filter(canSendActivationEmail);
  }

  function updateActivationSelectionUi() {
    const selectedCount = selectedActivationMembers.size;
    const visibleEligibleMembers = getVisibleEligibleActivationMembers();
    const visibleSelectedCount = visibleEligibleMembers.filter(function(member) {
      return selectedActivationMembers.has(String(member.profile_id));
    }).length;

    memberBulkActivationButton.textContent = `선택회원 활성화 메일 발송 (${selectedCount}명)`;
    memberBulkActivationButton.classList.toggle('hidden', selectedCount === 0);
    memberBulkActivationButton.disabled = bulkActivationRunning;
    memberSelectInactiveButton.disabled = bulkActivationRunning || visibleEligibleMembers.length === 0;
    memberSelectAll.disabled = bulkActivationRunning || visibleEligibleMembers.length === 0;
    memberSelectAll.checked = visibleEligibleMembers.length > 0
      && visibleSelectedCount === visibleEligibleMembers.length;
    memberSelectAll.indeterminate = visibleSelectedCount > 0
      && visibleSelectedCount < visibleEligibleMembers.length;

    memberList.querySelectorAll('input[data-activation-profile-id]').forEach(function(checkbox) {
      checkbox.checked = selectedActivationMembers.has(checkbox.dataset.activationProfileId);
      checkbox.disabled = bulkActivationRunning;
    });
  }

  function clearActivationSelection() {
    selectedActivationMembers.clear();
    updateActivationSelectionUi();
  }

  function setActivationProgress(total, success, failure, remaining, message) {
    memberActivationProgress.classList.remove('hidden');
    memberActivationProgressTotal.textContent = `${total}명`;
    memberActivationProgressSuccess.textContent = `${success}명`;
    memberActivationProgressFailure.textContent = `${failure}명`;
    memberActivationProgressRemaining.textContent = `${remaining}명`;
    memberActivationProgressMessage.textContent = message;
  }

  function waitForActivationInterval() {
    return new Promise(function(resolve) {
      window.setTimeout(resolve, 3000);
    });
  }

  function showMemberError(text) {
    memberMessage.textContent = text;
    memberMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function formatDetailValue(value) {
    return value == null || value === '' ? '-' : String(value);
  }

  function formatJoinedAt(value) {
    if (value == null || value === '') return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('ko-KR');
  }

  function formatOrganizationDate(value) {
    if (value == null || value === '') return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return String(value);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}.${month}.${day}`;
  }

  function showActivationMessage(text, type) {
    memberActivationMessage.textContent = text;
    memberActivationMessage.className = type === 'error'
      ? 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'mt-4 rounded-lg bg-green-50 p-4 text-sm text-green-700';
  }

  function resetMemberActivation() {
    memberActivationSection.classList.add('hidden');
    memberActivationStatus.textContent = '-';
    memberActivationCount.textContent = '-';
    memberActivationSentAt.textContent = '-';
    memberActivationSendButton.classList.add('hidden');
    memberActivationSendButton.disabled = false;
    memberActivationMessage.classList.add('hidden');
  }

  function renderMemberActivation(member, listMember) {
    resetMemberActivation();

    const activationStatus = member.activation_status ?? listMember?.activation_status;
    const isLegacyMember = member.legacy_imported === true
      || listMember?.legacy_imported === true
      || activationStatus === '기존회원 · 미활성'
      || activationStatus === '기존회원 · 활성완료';
    if (!isLegacyMember) return;

    const hasAuthUserId = Object.prototype.hasOwnProperty.call(member, 'auth_user_id');
    const hasNoAuthUserId = hasAuthUserId && (member.auth_user_id == null || member.auth_user_id === '');
    const isInactive = activationStatus === '기존회원 · 미활성'
      || member.is_activated === false
      || hasNoAuthUserId;
    const sendCount = Number(member.activation_email_send_count ?? listMember?.activation_email_send_count);
    const normalizedSendCount = Number.isFinite(sendCount) && sendCount > 0 ? sendCount : 0;
    const sentAt = member.activation_email_sent_at ?? listMember?.activation_email_sent_at;

    memberActivationSection.classList.remove('hidden');
    memberActivationStatus.textContent = isInactive ? '기존회원 · 미활성' : '기존회원 · 활성완료';
    memberActivationCount.textContent = `${normalizedSendCount}회`;
    memberActivationSentAt.textContent = sentAt
      ? formatJoinedAt(sentAt)
      : '-';

    if (isInactive) {
      memberActivationSendButton.textContent = normalizedSendCount === 0
        ? '활성화 메일 발송'
        : '활성화 메일 재발송';
      memberActivationSendButton.classList.remove('hidden');
    }
  }

  async function getFunctionErrorMessage(error, data) {
    if (data && typeof data.message === 'string' && data.message.trim()) {
      return data.message.trim();
    }

    const context = error && error.context;
    if (context instanceof Response) {
      try {
        const body = await context.clone().json();
        if (body && typeof body.message === 'string' && body.message.trim()) {
          return body.message.trim();
        }
      } catch {
        // The response did not contain a JSON error body.
      }
    }

    return error && typeof error.message === 'string' && error.message.trim()
      ? error.message.trim()
      : '활성화 메일 발송 중 오류가 발생했습니다.';
  }

  function initializeDuesYearOptions() {
    const currentYear = new Date().getFullYear();
    memberDuesYearSelect.replaceChildren();
    for (let year = currentYear; year >= currentYear - 5; year -= 1) {
      const option = document.createElement('option');
      option.value = String(year);
      option.textContent = `${year}년`;
      memberDuesYearSelect.appendChild(option);
    }
    memberDuesYearSelect.value = String(currentYear);
  }

  function getDuesStatusRow(data) {
    if (Array.isArray(data)) return data[0] || null;
    if (data && Array.isArray(data.items)) return data.items[0] || null;
    if (data && Array.isArray(data.rows)) return data.rows[0] || null;
    return data || null;
  }

  function formatDuesAmount(value) {
    const amount = Number(value);
    return Number.isFinite(amount) ? `${amount.toLocaleString('ko-KR')}원` : '-';
  }

  function setDuesText(selector, value) {
    document.querySelector(selector).textContent = value == null || value === '' ? '-' : String(value);
  }

  function showDuesMessage(text, type) {
    memberDuesMessage.textContent = text;
    memberDuesMessage.className = type === 'error'
      ? 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : type === 'success'
        ? 'mt-4 rounded-lg bg-green-50 p-4 text-sm text-green-700'
        : 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';
  }

  function resetDuesStatus() {
    setDuesText('#admin-dues-year', '-');
    setDuesText('#admin-dues-member-type', '-');
    setDuesText('#admin-dues-amount', '-');
    setDuesText('#admin-dues-payment-status', '-');
    setDuesText('#admin-dues-paid-at', '-');
    memberDuesPaidButton.classList.add('hidden');
  }

  function renderDuesStatus(status, selectedYear) {
    const year = status?.year ?? status?.applied_year ?? status?.dues_year ?? selectedYear;
    const memberType = status?.display_member_type ?? status?.member_type;
    const amount = status?.annual_dues_amount ?? status?.dues_amount ?? status?.expected_amount ?? status?.amount ?? 30000;
    const paymentStatus = String(status?.payment_status || '').toLowerCase();
    const paidAt = status?.paid_at ?? status?.payment_date;
    const isPaid = status?.is_paid === true
      || paymentStatus === 'paid'
      || paymentStatus === '납부완료'
      || Boolean(paidAt);

    setDuesText('#admin-dues-year', `${year}년`);
    setDuesText('#admin-dues-member-type', memberType);
    setDuesText('#admin-dues-amount', formatDuesAmount(amount));
    setDuesText('#admin-dues-payment-status', isPaid ? '납부완료' : '미납');
    setDuesText('#admin-dues-paid-at', paidAt ? formatJoinedAt(paidAt) : '-');

    const paymentStatusElement = document.querySelector('#admin-dues-payment-status');
    paymentStatusElement.className = isPaid
      ? 'mt-1 text-sm font-semibold text-green-700'
      : 'mt-1 text-sm font-semibold text-amber-700';
    memberDuesPaidButton.classList.toggle('hidden', isPaid);
  }

  async function loadMemberDuesStatus(profileId) {
    const selectedYear = Number(memberDuesYearSelect.value);
    const requestedProfileId = String(profileId);
    memberDuesSection.classList.remove('hidden');
    memberDuesStatus.classList.remove('hidden');
    memberDuesYearSelect.disabled = true;
    resetDuesStatus();
    showDuesMessage('회비 상태를 불러오고 있습니다.', 'loading');

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_member_dues_status',
        {
          p_profile_id: profileId,
          p_year: selectedYear
        }
      );

      if (error) throw error;
      if (String(currentDetailProfileId) !== requestedProfileId) return;

      renderDuesStatus(getDuesStatusRow(data), selectedYear);
      memberDuesMessage.classList.add('hidden');
      return true;
    } catch (error) {
      if (String(currentDetailProfileId) !== requestedProfileId) return false;
      logError('get_admin_member_dues_status RPC', error);
      showDuesMessage('회비 상태를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      return false;
    } finally {
      if (String(currentDetailProfileId) === requestedProfileId) {
        memberDuesYearSelect.disabled = false;
      }
    }
  }

  function renderMemberDetail(member, listMember) {
    const organizationRole = member.organization_role === 'representative'
      ? '대표담당자'
      : member.organization_role === 'member'
        ? '소속회원'
        : member.organization_role;
    const fields = [
      ['회원번호', member.member_number],
      ['이름', member.name],
      ['이메일', member.email],
      ['휴대폰', member.phone],
      ['소속', member.affiliation],
      ['직책', member.position],
      ['활동분야', member.activity_field],
      ['지역', member.region],
      ['가입일', formatJoinedAt(member.created_at)],
      ['회원구분', member.member_type],
      ['주분과', member.division_name],
      ['계정상태', member.is_activated === true ? '활성화' : '미활성'],
      ['기관소속', member.organization_name],
      ['기관 내 역할', organizationRole]
    ];

    memberDetailList.replaceChildren();
    fields.forEach(function([label, value]) {
      const group = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.className = 'text-xs font-semibold uppercase tracking-wide text-slate-500';
      description.className = 'mt-1 break-words text-sm font-medium text-slate-800';
      term.textContent = label;
      description.textContent = formatDetailValue(value);
      group.append(term, description);
      memberDetailList.appendChild(group);
    });

    memberDetailMessage.classList.add('hidden');
    memberDetailList.classList.remove('hidden');
    renderMemberActivation(member, listMember);
  }

  async function loadMemberDetail(profileId) {
    currentDetailProfileId = profileId;
    memberDetail.classList.remove('hidden');
    resetMemberActivation();
    memberDuesSection.classList.add('hidden');
    memberDuesYearSelect.value = String(new Date().getFullYear());
    resetDuesStatus();
    memberDetailList.classList.add('hidden');
    memberDetailMessage.textContent = '회원 상세정보를 불러오고 있습니다.';
    memberDetailMessage.className = 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_member_detail',
        { p_profile_id: profileId }
      );

      if (error) throw error;

      const member = Array.isArray(data) ? data[0] : data;
      if (!member) throw new Error('회원 상세정보가 없습니다.');
      renderMemberDetail(member, memberListRowsByProfileId.get(String(profileId)));
      await loadMemberDuesStatus(profileId);
    } catch (error) {
      logError('get_admin_member_detail RPC', error);
      memberDetailList.replaceChildren();
      memberDetailList.classList.add('hidden');
      memberDetailMessage.textContent = '회원 상세정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      memberDetailMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
      resetMemberActivation();
      memberDuesSection.classList.add('hidden');
    }
  }

  function renderMemberList(rows, totalCount) {
    memberList.replaceChildren();
    memberListRowsByProfileId = new Map();
    memberTotalCount.textContent = String(totalCount);

    rows.forEach(function(member) {
      if (member.profile_id != null) {
        memberListRowsByProfileId.set(String(member.profile_id), member);
      }
      const row = document.createElement('tr');
      const selectCell = document.createElement('td');
      selectCell.className = 'px-3 py-4 text-center';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'h-4 w-4 rounded border-slate-300 text-[#0066CC] focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-30';
      if (canSendActivationEmail(member)) {
        checkbox.dataset.activationProfileId = String(member.profile_id);
        checkbox.setAttribute('aria-label', `${member.name || '회원'} 활성화 메일 발송 선택`);
      } else {
        checkbox.disabled = true;
        checkbox.setAttribute('aria-label', `${member.name || '회원'} 활성화 메일 발송 대상 아님`);
      }
      selectCell.appendChild(checkbox);
      row.appendChild(selectCell);
      const values = [
        member.member_number,
        member.name,
        member.email,
        member.phone,
        member.affiliation,
        member.position,
        member.display_member_type,
        member.division_name,
        member.activation_status
      ];

      values.forEach(function(value, index) {
        const cell = document.createElement('td');
        cell.className = 'break-words px-3 py-4 text-sm text-slate-700';
        if (index === 1 && member.profile_id != null) {
          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'font-semibold text-[#0066CC] underline-offset-4 transition hover:underline focus:outline-none focus:ring-2 focus:ring-blue-200';
          button.dataset.profileId = String(member.profile_id);
          button.textContent = value == null ? '-' : String(value);
          cell.appendChild(button);
        } else {
          cell.textContent = value == null ? '-' : String(value);
        }
        row.appendChild(cell);
      });

      memberList.appendChild(row);
    });

    memberTableWrap.classList.toggle('hidden', rows.length === 0);
    memberEmpty.classList.toggle('hidden', rows.length > 0);
    updateActivationSelectionUi();
  }

  async function loadMemberList(searchTerm, offset = 0) {
    currentMemberListOffset = offset;
    memberSearchButton.disabled = true;
    memberSearchButton.textContent = '조회 중...';
    memberMessage.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_member_list',
        {
          p_search: searchTerm || null,
          p_member_scope: memberScopeSelect.value,
          p_limit: 50,
          p_offset: offset
        }
      );

      if (error) throw error;

      const rows = getMemberRows(data);
      const responseTotal = data && !Array.isArray(data) ? data.total_count : null;
      const totalCount = Number(responseTotal ?? rows[0]?.total_count ?? rows.length);
      renderMemberList(rows, Number.isFinite(totalCount) ? totalCount : rows.length);
    } catch (error) {
      logError('get_admin_member_list RPC', error);
      memberList.replaceChildren();
      memberTableWrap.classList.add('hidden');
      memberEmpty.classList.add('hidden');
      memberTotalCount.textContent = '0';
      showMemberError('회원 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      memberSearchButton.disabled = false;
      memberSearchButton.textContent = '검색';
    }
  }

  async function runActivationEmailBatch(members) {
    if (bulkActivationRunning || members.length === 0) return;
    if (members.length > 100) {
      showMemberError('한 번에 최대 100명까지 발송할 수 있습니다. 나누어 발송해 주세요.');
      return;
    }

    bulkActivationRunning = true;
    bulkActivationStopRequested = false;
    failedActivationMembers = [];
    let successCount = 0;
    let failureCount = 0;
    let processedCount = 0;
    const totalCount = members.length;

    memberActivationProgressTitle.textContent = '활성화 메일 발송 중';
    memberActivationStopButton.textContent = '발송 중지';
    memberActivationStopButton.disabled = false;
    memberActivationStopButton.classList.remove('hidden');
    memberActivationRetryButton.classList.add('hidden');
    updateActivationSelectionUi();
    setActivationProgress(totalCount, 0, 0, totalCount, '발송을 시작합니다.');

    for (let index = 0; index < members.length; index += 1) {
      if (bulkActivationStopRequested) break;
      if (index > 0) {
        await waitForActivationInterval();
        if (bulkActivationStopRequested) break;
      }

      const member = members[index];
      setActivationProgress(
        totalCount,
        successCount,
        failureCount,
        totalCount - processedCount,
        `${member.name || '회원'}님의 활성화 메일을 발송하고 있습니다. (${processedCount + 1} / ${totalCount})`
      );

      try {
        const { data, error } = await window.supabaseClient.functions.invoke(
          'send-existing-member-activation',
          {
            body: {
              profile_id: member.profile_id
            }
          }
        );

        if (error || data?.success !== true) {
          throw new Error(await getFunctionErrorMessage(error, data));
        }
        successCount += 1;
      } catch (error) {
        failureCount += 1;
        failedActivationMembers.push({
          profile_id: member.profile_id,
          name: member.name,
          message: error && error.message
            ? error.message
            : '활성화 메일 발송 중 오류가 발생했습니다.'
        });
        logError('send-existing-member-activation 일괄 발송', error);
      }

      processedCount += 1;
      setActivationProgress(
        totalCount,
        successCount,
        failureCount,
        totalCount - processedCount,
        `${processedCount} / ${totalCount}명 처리`
      );
    }

    const unsentCount = totalCount - processedCount;
    const wasStopped = bulkActivationStopRequested && unsentCount > 0;
    bulkActivationRunning = false;
    bulkActivationStopRequested = false;
    memberActivationStopButton.classList.add('hidden');
    memberActivationStopButton.disabled = false;
    memberActivationProgressTitle.textContent = wasStopped
      ? '활성화 메일 발송 중지'
      : '활성화 메일 발송 완료';
    setActivationProgress(
      totalCount,
      successCount,
      failureCount,
      unsentCount,
      wasStopped
        ? `발송을 중지했습니다. 성공 ${successCount}명 / 실패 ${failureCount}명 / 미발송 ${unsentCount}명`
        : `활성화 메일 발송을 완료했습니다. 성공 ${successCount}명 / 실패 ${failureCount}명`
    );
    memberActivationRetryButton.classList.toggle('hidden', failedActivationMembers.length === 0);
    clearActivationSelection();
    await loadMemberList(memberSearchInput.value.trim(), currentMemberListOffset);
  }

  function showOrganizationError(text) {
    organizationMessage.textContent = text;
    organizationMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
  }

  function appendOrganizationCell(row, value, className) {
    const cell = document.createElement('td');
    cell.className = className || 'break-words px-3 py-4 text-sm text-slate-700';
    cell.textContent = value == null || value === '' ? '-' : String(value);
    row.appendChild(cell);
  }

  function updateOrganizationPagination() {
    const currentPage = organizationTotalCount === 0
      ? 1
      : Math.floor(currentOrganizationListOffset / ORGANIZATION_PAGE_SIZE) + 1;
    const totalPages = Math.max(1, Math.ceil(organizationTotalCount / ORGANIZATION_PAGE_SIZE));
    organizationPageInfo.textContent = `${currentPage} / ${totalPages}`;
    organizationPreviousButton.disabled = currentOrganizationListOffset === 0;
    organizationNextButton.disabled = currentOrganizationListOffset + ORGANIZATION_PAGE_SIZE >= organizationTotalCount;
  }

  function renderOrganizationList(rows, totalCount) {
    organizationList.replaceChildren();
    organizationTotalCountElement.textContent = String(totalCount);

    rows.forEach(function(organization) {
      const row = document.createElement('tr');
      const organizationId = organization.organization_id ?? organization.id;
      appendOrganizationCell(row, organization.organization_number ?? organization.organization_member_number ?? organization.member_number);

      const nameCell = document.createElement('td');
      nameCell.className = 'break-words px-3 py-4 text-sm text-slate-700';
      const organizationName = organization.organization_name ?? organization.name;
      if (organizationId != null) {
        const nameButton = document.createElement('button');
        nameButton.type = 'button';
        nameButton.dataset.organizationId = String(organizationId);
        nameButton.className = 'font-semibold text-[#0066CC] underline-offset-4 transition hover:underline focus:outline-none focus:ring-2 focus:ring-blue-200';
        nameButton.textContent = formatDetailValue(organizationName);
        nameCell.appendChild(nameButton);
      } else {
        nameCell.textContent = formatDetailValue(organizationName);
      }
      row.appendChild(nameCell);

      appendOrganizationCell(row, organization.representative_name);
      appendOrganizationCell(row, organization.representative_email);
      appendOrganizationCell(row, organization.representative_phone);
      appendOrganizationCell(row, organization.active_member_count, 'whitespace-nowrap px-3 py-4 text-sm text-slate-700');
      appendOrganizationCell(row, organization.organization_status, organization.dues_paid === true
        ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-700'
        : 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-amber-700');
      appendOrganizationCell(row, formatOrganizationDate(organization.joined_at), 'whitespace-nowrap px-3 py-4 text-sm text-slate-700');
      organizationList.appendChild(row);
    });

    organizationTableWrap.classList.toggle('hidden', rows.length === 0);
    organizationEmpty.classList.toggle('hidden', rows.length > 0);
  }

  function renderOrganizationDetail(organization) {
    const paymentStatus = organization.dues_paid == null
      ? '-'
      : organization.dues_paid === true
        ? '납부완료'
        : '미납';
    const fields = [
      ['기관번호', organization.organization_number],
      ['기관명', organization.organization_name],
      ['기관유형', organization.organization_type],
      ['사업자등록번호', organization.registration_number],
      ['주소', organization.address],
      ['기관 전화', organization.phone],
      ['웹사이트', organization.website],
      ['가입일', formatOrganizationDate(organization.joined_at)],
      ['현재 상태', organization.organization_status],
      ['당해연도 기관회비 금액', organization.dues_amount == null || organization.dues_amount === '' ? '-' : formatDuesAmount(organization.dues_amount)],
      ['납부상태', paymentStatus],
      ['납부일', organization.dues_paid === true && organization.dues_paid_at ? formatJoinedAt(organization.dues_paid_at) : '-'],
      ['대표자 이름', organization.representative_name],
      ['대표자 이메일', organization.representative_email],
      ['대표자 휴대폰', organization.representative_phone],
      ['활성 소속회원 수', organization.active_member_count]
    ];

    organizationDetailList.replaceChildren();
    fields.forEach(function([label, value]) {
      const group = document.createElement('div');
      const term = document.createElement('dt');
      const description = document.createElement('dd');
      term.className = 'text-xs font-semibold uppercase tracking-wide text-slate-500';
      description.className = 'mt-1 break-words text-sm font-medium text-slate-800';
      term.textContent = label;
      description.textContent = formatDetailValue(value);
      group.append(term, description);
      organizationDetailList.appendChild(group);
    });

    organizationDetailMessage.classList.add('hidden');
    organizationDetailList.classList.remove('hidden');
  }

  function resetOrganizationMembers() {
    organizationMembersCount.textContent = '0';
    organizationMembersCountNote.textContent = '';
    organizationMembersMessage.classList.add('hidden');
    organizationMembersTableWrap.classList.add('hidden');
    organizationMembersList.replaceChildren();
    organizationMembersEmpty.classList.add('hidden');
  }

  function renderOrganizationMembers(rows, activeMemberCount) {
    organizationMembersList.replaceChildren();

    rows.forEach(function(member) {
      const row = document.createElement('tr');
      appendOrganizationCell(row, member.organization_role_label);
      appendOrganizationCell(row, member.member_number);
      appendOrganizationCell(row, member.name, 'break-words px-3 py-4 text-sm font-semibold text-slate-800');
      appendOrganizationCell(row, member.email);
      appendOrganizationCell(row, member.phone);
      appendOrganizationCell(row, member.affiliation);
      appendOrganizationCell(
        row,
        formatJoinedAt(member.organization_started_at ?? member.started_at ?? member.joined_at),
        'whitespace-nowrap px-3 py-4 text-sm text-slate-700'
      );
      organizationMembersList.appendChild(row);
    });

    const expectedCount = Number(activeMemberCount);
    organizationMembersCount.textContent = String(rows.length);
    organizationMembersCountNote.textContent = Number.isFinite(expectedCount)
      ? rows.length === expectedCount
        ? `상세정보 기준 ${expectedCount}명과 일치`
        : `상세정보 기준 ${expectedCount}명 · 조회 ${rows.length}명`
      : `조회 ${rows.length}명`;
    organizationMembersTableWrap.classList.toggle('hidden', rows.length === 0);
    organizationMembersEmpty.classList.toggle('hidden', rows.length > 0);
    organizationMembersMessage.classList.add('hidden');
  }

  async function loadOrganizationDetail(organizationId) {
    currentDetailOrganizationId = organizationId;
    const requestedOrganizationId = String(organizationId);
    organizationDetail.classList.remove('hidden');
    organizationDetailList.classList.add('hidden');
    resetOrganizationMembers();
    organizationMembersMessage.textContent = '현재 소속회원 명단을 불러오고 있습니다.';
    organizationMembersMessage.className = 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';
    organizationDetailMessage.textContent = '기관 상세정보를 불러오고 있습니다.';
    organizationDetailMessage.className = 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';

    try {
      const [detailResult, membersResult] = await Promise.all([
        window.supabaseClient.rpc(
          'get_admin_organization_detail',
          {
            p_organization_id: organizationId,
            p_year: ORGANIZATION_DUES_YEAR
          }
        ),
        window.supabaseClient.rpc(
          'get_admin_organization_members',
          { p_organization_id: organizationId }
        )
      ]);

      if (detailResult.error) throw detailResult.error;
      if (String(currentDetailOrganizationId) !== requestedOrganizationId) return;

      const organization = Array.isArray(detailResult.data) ? detailResult.data[0] : detailResult.data;
      if (!organization) throw new Error('기관 상세정보가 없습니다.');
      renderOrganizationDetail(organization);

      if (membersResult.error) {
        logError('get_admin_organization_members RPC', membersResult.error);
        organizationMembersCount.textContent = '-';
        organizationMembersCountNote.textContent = `상세정보 기준 ${formatDetailValue(organization.active_member_count)}명`;
        organizationMembersMessage.textContent = '현재 소속회원 명단을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
        organizationMembersMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700';
        return;
      }

      renderOrganizationMembers(getMemberRows(membersResult.data), organization.active_member_count);
    } catch (error) {
      if (String(currentDetailOrganizationId) !== requestedOrganizationId) return;
      logError('get_admin_organization_detail RPC', error);
      organizationDetailList.replaceChildren();
      organizationDetailList.classList.add('hidden');
      organizationDetailMessage.textContent = '기관 상세정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      organizationDetailMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
      resetOrganizationMembers();
    }
  }

  async function loadOrganizationList(searchTerm, offset = 0) {
    currentOrganizationListOffset = offset;
    organizationSearchButton.disabled = true;
    organizationSearchButton.textContent = '조회 중...';
    organizationMessage.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_organization_list',
        {
          p_search: searchTerm || null,
          p_status: organizationStatusSelect.value,
          p_limit: ORGANIZATION_PAGE_SIZE,
          p_offset: currentOrganizationListOffset,
          p_year: ORGANIZATION_DUES_YEAR
        }
      );

      if (error) throw error;

      const rows = getMemberRows(data);
      const responseTotal = data && !Array.isArray(data) ? data.total_count : null;
      const parsedTotal = Number(responseTotal ?? rows[0]?.total_count ?? rows.length);
      organizationTotalCount = Number.isFinite(parsedTotal) ? parsedTotal : rows.length;

      if (rows.length === 0 && currentOrganizationListOffset > 0 && currentOrganizationListOffset >= organizationTotalCount) {
        await loadOrganizationList(searchTerm, Math.max(0, currentOrganizationListOffset - ORGANIZATION_PAGE_SIZE));
        return;
      }

      renderOrganizationList(rows, organizationTotalCount);
      updateOrganizationPagination();
    } catch (error) {
      logError('get_admin_organization_list RPC', error);
      organizationList.replaceChildren();
      organizationTableWrap.classList.add('hidden');
      organizationEmpty.classList.add('hidden');
      organizationTotalCountElement.textContent = '0';
      organizationTotalCount = 0;
      updateOrganizationPagination();
      showOrganizationError('기관회원 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      organizationSearchButton.disabled = false;
      organizationSearchButton.textContent = '검색';
    }
  }

  async function showMemberManagementTab(tabName) {
    const showOrganizations = tabName === 'organization';
    personalMembersPanel.classList.toggle('hidden', showOrganizations);
    organizationMembersPanel.classList.toggle('hidden', !showOrganizations);
    personalMembersTab.setAttribute('aria-selected', String(!showOrganizations));
    organizationMembersTab.setAttribute('aria-selected', String(showOrganizations));
    personalMembersTab.className = showOrganizations
      ? 'border-b-2 border-transparent px-5 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800'
      : 'border-b-2 border-[#0066CC] px-5 py-3 text-sm font-bold text-[#0066CC]';
    organizationMembersTab.className = showOrganizations
      ? 'border-b-2 border-[#0066CC] px-5 py-3 text-sm font-bold text-[#0066CC]'
      : 'border-b-2 border-transparent px-5 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800';

    if (showOrganizations) {
      await loadOrganizationList(organizationSearchInput.value.trim(), currentOrganizationListOffset);
    } else {
      await loadMemberList(memberSearchInput.value.trim(), currentMemberListOffset);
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

  logoutButton.addEventListener('click', logout);
  deniedLogoutButton.addEventListener('click', logout);
  initializeDuesYearOptions();
  organizationYearLabel.textContent = `${ORGANIZATION_DUES_YEAR}년`;
  personalMembersTab.addEventListener('click', async function() {
    await showMemberManagementTab('personal');
  });
  organizationMembersTab.addEventListener('click', async function() {
    await showMemberManagementTab('organization');
  });
  organizationSearchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    await loadOrganizationList(organizationSearchInput.value.trim(), 0);
  });
  organizationStatusSelect.addEventListener('change', async function() {
    await loadOrganizationList(organizationSearchInput.value.trim(), 0);
  });
  organizationList.addEventListener('click', async function(event) {
    const nameButton = event.target.closest('button[data-organization-id]');
    if (!nameButton) return;
    await loadOrganizationDetail(nameButton.dataset.organizationId);
  });
  organizationDetailClose.addEventListener('click', function() {
    currentDetailOrganizationId = null;
    organizationDetail.classList.add('hidden');
    organizationDetailMessage.classList.add('hidden');
    organizationDetailList.replaceChildren();
    resetOrganizationMembers();
  });
  organizationPreviousButton.addEventListener('click', async function() {
    if (currentOrganizationListOffset === 0) return;
    await loadOrganizationList(
      organizationSearchInput.value.trim(),
      Math.max(0, currentOrganizationListOffset - ORGANIZATION_PAGE_SIZE)
    );
  });
  organizationNextButton.addEventListener('click', async function() {
    if (currentOrganizationListOffset + ORGANIZATION_PAGE_SIZE >= organizationTotalCount) return;
    await loadOrganizationList(
      organizationSearchInput.value.trim(),
      currentOrganizationListOffset + ORGANIZATION_PAGE_SIZE
    );
  });
  memberList.addEventListener('change', function(event) {
    const checkbox = event.target.closest('input[data-activation-profile-id]');
    if (!checkbox || bulkActivationRunning) return;
    const profileId = checkbox.dataset.activationProfileId;
    const member = memberListRowsByProfileId.get(profileId);
    if (!member || !canSendActivationEmail(member)) return;

    if (checkbox.checked) {
      selectedActivationMembers.set(profileId, member);
    } else {
      selectedActivationMembers.delete(profileId);
    }
    updateActivationSelectionUi();
  });
  memberSelectAll.addEventListener('change', function() {
    if (bulkActivationRunning) return;
    getVisibleEligibleActivationMembers().forEach(function(member) {
      const profileId = String(member.profile_id);
      if (memberSelectAll.checked) {
        selectedActivationMembers.set(profileId, member);
      } else {
        selectedActivationMembers.delete(profileId);
      }
    });
    updateActivationSelectionUi();
  });
  memberSelectInactiveButton.addEventListener('click', function() {
    if (bulkActivationRunning) return;
    selectedActivationMembers.clear();
    getVisibleEligibleActivationMembers().forEach(function(member) {
      selectedActivationMembers.set(String(member.profile_id), member);
    });
    updateActivationSelectionUi();
  });
  memberBulkActivationButton.addEventListener('click', async function() {
    if (bulkActivationRunning) return;
    const members = Array.from(selectedActivationMembers.values());
    if (members.length > 100) {
      showMemberError('한 번에 최대 100명까지 발송할 수 있습니다. 나누어 발송해 주세요.');
      return;
    }
    if (members.length === 0) return;

    const confirmed = window.confirm(`선택한 ${members.length}명에게 활성화 메일을 순차 발송합니다. 진행할까요?`);
    if (!confirmed) return;
    await runActivationEmailBatch(members);
  });
  memberActivationStopButton.addEventListener('click', function() {
    if (!bulkActivationRunning) return;
    bulkActivationStopRequested = true;
    memberActivationStopButton.disabled = true;
    memberActivationStopButton.textContent = '중지 요청됨';
  });
  memberActivationRetryButton.addEventListener('click', async function() {
    if (bulkActivationRunning || failedActivationMembers.length === 0) return;
    const retryMembers = failedActivationMembers.slice(0, 100);
    await runActivationEmailBatch(retryMembers);
  });
  memberList.addEventListener('click', async function(event) {
    const nameButton = event.target.closest('button[data-profile-id]');
    if (!nameButton) return;
    await loadMemberDetail(nameButton.dataset.profileId);
  });
  memberDetailClose.addEventListener('click', function() {
    currentDetailProfileId = null;
    memberDetail.classList.add('hidden');
    memberDetailMessage.classList.add('hidden');
    memberDetailList.replaceChildren();
    resetMemberActivation();
    memberDuesSection.classList.add('hidden');
    memberDuesMessage.classList.add('hidden');
    resetDuesStatus();
  });
  memberActivationSendButton.addEventListener('click', async function() {
    if (currentDetailProfileId == null || memberActivationSendButton.disabled) return;

    const profileId = currentDetailProfileId;
    const idleButtonText = memberActivationSendButton.textContent;
    memberActivationSendButton.disabled = true;
    memberActivationSendButton.textContent = '발송 중...';
    memberActivationMessage.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.functions.invoke(
        'send-existing-member-activation',
        {
          body: {
            profile_id: profileId
          }
        }
      );

      if (error || data?.success !== true) {
        throw new Error(await getFunctionErrorMessage(error, data));
      }

      await loadMemberList(memberSearchInput.value.trim(), currentMemberListOffset);
      await loadMemberDetail(profileId);
      if (String(currentDetailProfileId) === String(profileId)) {
        showActivationMessage('활성화 메일을 발송했습니다.', 'success');
      }
    } catch (error) {
      logError('send-existing-member-activation Edge Function', error);
      if (String(currentDetailProfileId) === String(profileId)) {
        showActivationMessage(
          error && error.message ? error.message : '활성화 메일 발송 중 오류가 발생했습니다.',
          'error'
        );
        memberActivationSendButton.disabled = false;
        memberActivationSendButton.textContent = idleButtonText;
      }
    }
  });
  memberDuesYearSelect.addEventListener('change', async function() {
    if (currentDetailProfileId == null) return;
    await loadMemberDuesStatus(currentDetailProfileId);
  });
  memberDuesPaidButton.addEventListener('click', async function() {
    if (currentDetailProfileId == null) return;

    const selectedYear = Number(memberDuesYearSelect.value);
    const confirmed = window.confirm(`${selectedYear}년 연회비 30,000원을 납부완료 처리하시겠습니까?`);
    if (!confirmed) return;

    memberDuesPaidButton.disabled = true;
    memberDuesPaidButton.textContent = '처리 중...';

    try {
      const { error } = await window.supabaseClient.rpc(
        'set_admin_member_annual_dues_paid',
        {
          p_profile_id: currentDetailProfileId,
          p_year: selectedYear,
          p_amount: 30000,
          p_payment_method: 'manual',
          p_notes: null
        }
      );

      if (error) throw error;

      const duesRefreshed = await loadMemberDuesStatus(currentDetailProfileId);
      await loadMemberList(memberSearchInput.value.trim(), currentMemberListOffset);
      if (duesRefreshed) {
        showDuesMessage(`${selectedYear}년 연회비 납부처리가 완료되었습니다.`, 'success');
      }
    } catch (error) {
      logError('set_admin_member_annual_dues_paid RPC', error);
      showDuesMessage('연회비 납부처리 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      memberDuesPaidButton.disabled = false;
      memberDuesPaidButton.textContent = '30,000원 납부처리';
    }
  });
  memberSearchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    clearActivationSelection();
    await loadMemberList(memberSearchInput.value.trim(), 0);
  });
  memberScopeSelect.addEventListener('change', async function() {
    clearActivationSelection();
    await loadMemberList(memberSearchInput.value.trim(), 0);
  });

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
    await loadMemberList('');
  } catch (error) {
    logError('관리자 콘솔 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
