document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#activation-console-loading');
  const contentView = document.querySelector('#activation-console-content');
  const deniedView = document.querySelector('#activation-console-denied');
  const logoutButton = document.querySelector('#activation-console-logout-button');
  const deniedLogoutButton = document.querySelector('#activation-denied-logout-button');
  const searchForm = document.querySelector('#activation-search-form');
  const searchInput = document.querySelector('#activation-search-input');
  const searchButton = document.querySelector('#activation-search-button');
  const statusFilter = document.querySelector('#activation-status-filter');
  const message = document.querySelector('#activation-message');
  const resultCount = document.querySelector('#activation-result-count');
  const tableWrap = document.querySelector('#activation-table-wrap');
  const list = document.querySelector('#activation-list');
  const empty = document.querySelector('#activation-empty');
  const selectAll = document.querySelector('#activation-select-all');
  const selectEligibleButton = document.querySelector('#activation-select-eligible-button');
  const sendSelectedButton = document.querySelector('#activation-send-selected-button');
  const progress = document.querySelector('#activation-progress');
  const progressTitle = document.querySelector('#activation-progress-title');
  const progressMessage = document.querySelector('#activation-progress-message');
  const progressTotal = document.querySelector('#activation-progress-total');
  const progressSuccess = document.querySelector('#activation-progress-success');
  const progressFailure = document.querySelector('#activation-progress-failure');
  const progressRemaining = document.querySelector('#activation-progress-remaining');
  const stopButton = document.querySelector('#activation-stop-button');
  const retryButton = document.querySelector('#activation-retry-button');
  const summaryTotal = document.querySelector('#activation-summary-total');
  const summaryComplete = document.querySelector('#activation-summary-complete');
  const summaryInactive = document.querySelector('#activation-summary-inactive');
  const summaryUnsent = document.querySelector('#activation-summary-unsent');
  const summarySent = document.querySelector('#activation-summary-sent');

  const FETCH_PAGE_SIZE = 100;
  const selectedMembers = new Map();
  let legacyMembers = [];
  let filteredMembers = [];
  let batchRunning = false;
  let stopRequested = false;
  let failedMembers = [];

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'error'
      ? 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : type === 'success'
        ? 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700'
        : 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';
  }

  function getRows(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.rows)) return data.rows;
    return [];
  }

  function getProfileId(member) {
    return member.profile_id ?? member.id;
  }

  function getSendCount(member) {
    const count = Number(member.activation_email_send_count);
    return Number.isFinite(count) && count > 0 ? count : 0;
  }

  function isLegacyMember(member) {
    return member.legacy_imported === true
      || member.activation_status === '기존회원 · 미활성'
      || member.activation_status === '기존회원 · 활성완료';
  }

  function isActivationComplete(member) {
    return (member.auth_user_id != null && member.auth_user_id !== '')
      || member.activation_completed_at != null
      || member.activation_status === '기존회원 · 활성완료'
      || member.is_activated === true;
  }

  function getActivationState(member) {
    if (isActivationComplete(member)) return 'complete';
    return getSendCount(member) === 0 ? 'unsent' : 'sent';
  }

  function canSend(member) {
    return isLegacyMember(member)
      && !isActivationComplete(member)
      && typeof member.email === 'string'
      && member.email.trim().length > 0
      && getProfileId(member) != null;
  }

  function getStateLabel(member) {
    const state = getActivationState(member);
    if (state === 'complete') return '활성완료';
    const sendCount = getSendCount(member);
    if (sendCount === 0) return '미발송';
    return sendCount === 1 ? '발송완료' : `재발송 ${sendCount}회`;
  }

  function formatDateTime(value) {
    if (value == null || value === '') return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hour = String(date.getHours()).padStart(2, '0');
    const minute = String(date.getMinutes()).padStart(2, '0');
    return `${year}.${month}.${day} ${hour}:${minute}`;
  }

  function appendCell(row, value, className) {
    const cell = document.createElement('td');
    cell.className = className || 'break-words px-3 py-4 text-sm text-slate-700';
    cell.textContent = value == null || value === '' ? '-' : String(value);
    row.appendChild(cell);
  }

  function renderSummary() {
    const completeCount = legacyMembers.filter(isActivationComplete).length;
    const inactiveMembers = legacyMembers.filter(function(member) {
      return !isActivationComplete(member);
    });
    const unsentCount = inactiveMembers.filter(function(member) {
      return getSendCount(member) === 0;
    }).length;
    const sentCount = inactiveMembers.length - unsentCount;

    summaryTotal.textContent = `${legacyMembers.length}명`;
    summaryComplete.textContent = `${completeCount}명`;
    summaryInactive.textContent = `${inactiveMembers.length}명`;
    summaryUnsent.textContent = `${unsentCount}명`;
    summarySent.textContent = `${sentCount}명`;
  }

  function updateSelectionUi() {
    const eligibleMembers = filteredMembers.filter(canSend);
    const selectedVisibleCount = eligibleMembers.filter(function(member) {
      return selectedMembers.has(String(getProfileId(member)));
    }).length;

    sendSelectedButton.textContent = `선택회원 활성화 메일 발송 (${selectedMembers.size}명)`;
    sendSelectedButton.classList.toggle('hidden', selectedMembers.size === 0);
    sendSelectedButton.disabled = batchRunning;
    selectEligibleButton.disabled = batchRunning || eligibleMembers.length === 0;
    selectAll.disabled = batchRunning || eligibleMembers.length === 0;
    selectAll.checked = eligibleMembers.length > 0 && selectedVisibleCount === eligibleMembers.length;
    selectAll.indeterminate = selectedVisibleCount > 0 && selectedVisibleCount < eligibleMembers.length;

    list.querySelectorAll('input[data-profile-id]').forEach(function(checkbox) {
      checkbox.checked = selectedMembers.has(checkbox.dataset.profileId);
      checkbox.disabled = batchRunning;
    });
  }

  function reconcileSelection() {
    const currentMembers = new Map();
    legacyMembers.forEach(function(member) {
      if (canSend(member)) currentMembers.set(String(getProfileId(member)), member);
    });
    Array.from(selectedMembers.keys()).forEach(function(profileId) {
      if (!currentMembers.has(profileId)) selectedMembers.delete(profileId);
      else selectedMembers.set(profileId, currentMembers.get(profileId));
    });
  }

  function renderList() {
    list.replaceChildren();
    resultCount.textContent = String(filteredMembers.length);

    filteredMembers.forEach(function(member) {
      const row = document.createElement('tr');
      const profileId = getProfileId(member);
      const selectable = canSend(member);

      const selectCell = document.createElement('td');
      selectCell.className = 'px-3 py-4 text-center';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'h-4 w-4 rounded border-slate-300 text-[#0066CC] focus:ring-blue-200 disabled:cursor-not-allowed disabled:opacity-30';
      checkbox.disabled = !selectable;
      checkbox.setAttribute('aria-label', selectable
        ? `${member.name || '회원'} 활성화 메일 발송 선택`
        : `${member.name || '회원'} 활성화 메일 발송 대상 아님`);
      if (selectable) checkbox.dataset.profileId = String(profileId);
      selectCell.appendChild(checkbox);
      row.appendChild(selectCell);

      appendCell(row, member.member_number);
      appendCell(row, member.name, 'break-words px-3 py-4 text-sm font-semibold text-slate-800');
      appendCell(row, member.email);
      appendCell(row, member.affiliation);

      const state = getActivationState(member);
      appendCell(
        row,
        getStateLabel(member),
        state === 'complete'
          ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-700'
          : state === 'unsent'
            ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-amber-700'
            : 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-slate-700'
      );
      appendCell(row, `${getSendCount(member)}회`, 'whitespace-nowrap px-3 py-4 text-sm text-slate-700');
      appendCell(row, formatDateTime(member.activation_email_sent_at), 'whitespace-nowrap px-3 py-4 text-sm text-slate-700');
      appendCell(row, formatDateTime(member.activation_completed_at), 'whitespace-nowrap px-3 py-4 text-sm text-slate-700');

      const manageCell = document.createElement('td');
      manageCell.className = 'whitespace-nowrap px-3 py-4 text-sm';
      if (selectable) {
        const sendButton = document.createElement('button');
        sendButton.type = 'button';
        sendButton.dataset.sendProfileId = String(profileId);
        sendButton.className = 'rounded-lg border border-[#0066CC] px-3 py-2 text-xs font-semibold text-[#0066CC] transition hover:bg-blue-50 disabled:cursor-wait disabled:opacity-60';
        sendButton.textContent = getSendCount(member) === 0 ? '활성화 메일 발송' : '활성화 메일 재발송';
        manageCell.appendChild(sendButton);
      }
      row.appendChild(manageCell);
      list.appendChild(row);
    });

    tableWrap.classList.toggle('hidden', filteredMembers.length === 0);
    empty.classList.toggle('hidden', filteredMembers.length > 0);
    updateSelectionUi();
  }

  function applyFilters() {
    const searchTerm = searchInput.value.trim().toLocaleLowerCase('ko-KR');
    const selectedStatus = statusFilter.value;
    filteredMembers = legacyMembers.filter(function(member) {
      if (selectedStatus !== 'all' && getActivationState(member) !== selectedStatus) return false;
      if (!searchTerm) return true;
      return [member.name, member.email, member.member_number, member.affiliation].some(function(value) {
        return value != null && String(value).toLocaleLowerCase('ko-KR').includes(searchTerm);
      });
    });
    selectedMembers.clear();
    renderList();
  }

  async function loadMembers() {
    searchButton.disabled = true;
    searchButton.textContent = '조회 중...';
    message.classList.add('hidden');

    try {
      const membersById = new Map();
      let offset = 0;
      let totalCount = null;

      for (let page = 0; page < 1000; page += 1) {
        const { data, error } = await window.supabaseClient.rpc('get_admin_member_list', {
          p_search: null,
          p_member_scope: 'all',
          p_limit: FETCH_PAGE_SIZE,
          p_offset: offset
        });
        if (error) throw error;

        const rows = getRows(data);
        const responseTotal = data && !Array.isArray(data) ? data.total_count : null;
        const rowTotal = rows[0]?.total_count;
        const rawTotal = responseTotal ?? rowTotal;
        if (rawTotal != null && rawTotal !== '') {
          const parsedTotal = Number(rawTotal);
          if (Number.isFinite(parsedTotal)) totalCount = parsedTotal;
        }

        if (rows.length === 0) break;
        rows.forEach(function(member) {
          const profileId = getProfileId(member);
          if (profileId != null) membersById.set(String(profileId), member);
        });
        offset += rows.length;
        if (totalCount != null && offset >= totalCount) break;
      }

      legacyMembers = Array.from(membersById.values()).filter(isLegacyMember);
      reconcileSelection();
      renderSummary();
      applyFilters();
      return true;
    } catch (error) {
      logError('get_admin_member_list RPC', error);
      legacyMembers = [];
      filteredMembers = [];
      selectedMembers.clear();
      renderSummary();
      renderList();
      showMessage('기존회원 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      return false;
    } finally {
      searchButton.disabled = false;
      searchButton.textContent = '검색';
    }
  }

  async function getFunctionErrorMessage(error, data) {
    if (data && typeof data.message === 'string' && data.message.trim()) return data.message.trim();
    const context = error && error.context;
    if (context instanceof Response) {
      try {
        const body = await context.clone().json();
        if (body && typeof body.message === 'string' && body.message.trim()) return body.message.trim();
      } catch {
        // The response did not contain a JSON error body.
      }
    }
    return error && error.message ? error.message : '활성화 메일 발송 중 오류가 발생했습니다.';
  }

  async function sendActivationEmail(member) {
    const { data, error } = await window.supabaseClient.functions.invoke(
      'send-existing-member-activation',
      { body: { profile_id: getProfileId(member) } }
    );
    if (error || data?.success !== true) {
      throw new Error(await getFunctionErrorMessage(error, data));
    }
  }

  function setProgress(total, success, failure, remaining, text) {
    progress.classList.remove('hidden');
    progressTotal.textContent = `${total}명`;
    progressSuccess.textContent = `${success}명`;
    progressFailure.textContent = `${failure}명`;
    progressRemaining.textContent = `${remaining}명`;
    progressMessage.textContent = text;
  }

  function waitForInterval() {
    return new Promise(function(resolve) {
      window.setTimeout(resolve, 3000);
    });
  }

  async function runBatch(members) {
    if (batchRunning || members.length === 0) return;
    if (members.length > 100) {
      showMessage('한 번에 최대 100명까지 발송할 수 있습니다. 나누어 발송해 주세요.', 'error');
      return;
    }

    batchRunning = true;
    stopRequested = false;
    failedMembers = [];
    let successCount = 0;
    let failureCount = 0;
    let processedCount = 0;
    const totalCount = members.length;

    progressTitle.textContent = '활성화 메일 발송 중';
    stopButton.textContent = '발송 중지';
    stopButton.disabled = false;
    stopButton.classList.remove('hidden');
    retryButton.classList.add('hidden');
    updateSelectionUi();
    setProgress(totalCount, 0, 0, totalCount, '발송을 시작합니다.');

    for (let index = 0; index < members.length; index += 1) {
      if (stopRequested) break;
      if (index > 0) {
        await waitForInterval();
        if (stopRequested) break;
      }

      const member = members[index];
      setProgress(
        totalCount,
        successCount,
        failureCount,
        totalCount - processedCount,
        `${member.name || '회원'}님의 활성화 메일을 발송하고 있습니다. (${processedCount + 1} / ${totalCount})`
      );

      try {
        await sendActivationEmail(member);
        successCount += 1;
      } catch (error) {
        failureCount += 1;
        failedMembers.push({
          profile_id: getProfileId(member),
          name: member.name,
          message: error && error.message ? error.message : '활성화 메일 발송 중 오류가 발생했습니다.'
        });
        logError('send-existing-member-activation 일괄 발송', error);
      }

      processedCount += 1;
      setProgress(totalCount, successCount, failureCount, totalCount - processedCount, `${processedCount} / ${totalCount}명 처리`);
    }

    const remainingCount = totalCount - processedCount;
    const wasStopped = stopRequested && remainingCount > 0;
    batchRunning = false;
    stopRequested = false;
    stopButton.classList.add('hidden');
    stopButton.disabled = false;
    progressTitle.textContent = wasStopped ? '활성화 메일 발송 중지' : '활성화 메일 발송 완료';
    setProgress(
      totalCount,
      successCount,
      failureCount,
      remainingCount,
      wasStopped
        ? `발송을 중지했습니다. 성공 ${successCount}명 / 실패 ${failureCount}명 / 미발송 ${remainingCount}명`
        : `활성화 메일 발송을 완료했습니다. 성공 ${successCount}명 / 실패 ${failureCount}명`
    );
    retryButton.classList.toggle('hidden', failedMembers.length === 0);
    selectedMembers.clear();
    await loadMembers();
  }

  list.addEventListener('change', function(event) {
    const checkbox = event.target.closest('input[data-profile-id]');
    if (!checkbox || batchRunning) return;
    const member = filteredMembers.find(function(item) {
      return String(getProfileId(item)) === checkbox.dataset.profileId;
    });
    if (!member || !canSend(member)) return;
    if (checkbox.checked) selectedMembers.set(checkbox.dataset.profileId, member);
    else selectedMembers.delete(checkbox.dataset.profileId);
    updateSelectionUi();
  });

  selectAll.addEventListener('change', function() {
    if (batchRunning) return;
    filteredMembers.filter(canSend).forEach(function(member) {
      const profileId = String(getProfileId(member));
      if (selectAll.checked) selectedMembers.set(profileId, member);
      else selectedMembers.delete(profileId);
    });
    updateSelectionUi();
  });

  selectEligibleButton.addEventListener('click', function() {
    if (batchRunning) return;
    selectedMembers.clear();
    filteredMembers.filter(canSend).forEach(function(member) {
      selectedMembers.set(String(getProfileId(member)), member);
    });
    updateSelectionUi();
  });

  sendSelectedButton.addEventListener('click', async function() {
    if (batchRunning) return;
    const members = Array.from(selectedMembers.values());
    if (members.length > 100) {
      showMessage('한 번에 최대 100명까지 발송할 수 있습니다. 나누어 발송해 주세요.', 'error');
      return;
    }
    if (members.length === 0) return;
    if (!window.confirm(`선택한 ${members.length}명에게 활성화 메일을 순차 발송합니다. 진행할까요?`)) return;
    await runBatch(members);
  });

  stopButton.addEventListener('click', function() {
    if (!batchRunning) return;
    stopRequested = true;
    stopButton.disabled = true;
    stopButton.textContent = '중지 요청됨';
  });

  retryButton.addEventListener('click', async function() {
    if (batchRunning || failedMembers.length === 0) return;
    await runBatch(failedMembers.slice(0, 100));
  });

  list.addEventListener('click', async function(event) {
    const button = event.target.closest('button[data-send-profile-id]');
    if (!button || batchRunning) return;
    const member = legacyMembers.find(function(item) {
      return String(getProfileId(item)) === button.dataset.sendProfileId;
    });
    if (!member || !canSend(member)) return;

    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = '발송 중...';
    message.classList.add('hidden');
    try {
      await sendActivationEmail(member);
      await loadMembers();
      showMessage('활성화 메일을 발송했습니다.', 'success');
    } catch (error) {
      logError('send-existing-member-activation 개별 발송', error);
      showMessage(error && error.message ? error.message : '활성화 메일 발송 중 오류가 발생했습니다.', 'error');
      button.disabled = false;
      button.textContent = originalText;
    }
  });

  searchForm.addEventListener('submit', function(event) {
    event.preventDefault();
    applyFilters();
  });
  statusFilter.addEventListener('change', applyFilters);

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
    await loadMembers();
  } catch (error) {
    logError('관리자 콘솔 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
