document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#dues-console-loading');
  const contentView = document.querySelector('#dues-console-content');
  const deniedView = document.querySelector('#dues-console-denied');
  const logoutButton = document.querySelector('#dues-console-logout-button');
  const deniedLogoutButton = document.querySelector('#dues-denied-logout-button');
  const searchForm = document.querySelector('#dues-search-form');
  const yearSelect = document.querySelector('#dues-year');
  const statusFilter = document.querySelector('#dues-status-filter');
  const searchInput = document.querySelector('#dues-search-input');
  const searchButton = document.querySelector('#dues-search-button');
  const summaryMessage = document.querySelector('#dues-summary-message');
  const summaryTargets = document.querySelector('#dues-summary-targets');
  const summaryPaid = document.querySelector('#dues-summary-paid');
  const summaryUnpaid = document.querySelector('#dues-summary-unpaid');
  const summaryRate = document.querySelector('#dues-summary-rate');
  const summaryCollected = document.querySelector('#dues-summary-collected');
  const summaryTotalMembers = document.querySelector('#dues-summary-total-members');
  const summaryExemptMembers = document.querySelector('#dues-summary-exempt-members');
  const totalCountElement = document.querySelector('#dues-total-count');
  const message = document.querySelector('#dues-message');
  const selectionSummary = document.querySelector('#dues-selection-summary');
  const markPaidButton = document.querySelector('#dues-mark-paid-button');
  const tableWrap = document.querySelector('#dues-table-wrap');
  const list = document.querySelector('#dues-list');
  const emptyView = document.querySelector('#dues-empty');
  const selectAll = document.querySelector('#dues-select-all');
  const previousButton = document.querySelector('#dues-prev-button');
  const nextButton = document.querySelector('#dues-next-button');
  const pageInfo = document.querySelector('#dues-page-info');
  const pageTitle = document.querySelector('#dues-page-title');
  const personalTab = document.querySelector('#personal-dues-tab');
  const organizationTab = document.querySelector('#organization-dues-tab');
  const personalPanel = document.querySelector('#personal-dues-panel');
  const organizationPanel = document.querySelector('#organization-dues-panel');
  const organizationSummaryMessage = document.querySelector('#organization-dues-summary-message');
  const organizationSummaryTotal = document.querySelector('#organization-dues-summary-total');
  const organizationSummaryPaid = document.querySelector('#organization-dues-summary-paid');
  const organizationSummaryUnpaid = document.querySelector('#organization-dues-summary-unpaid');
  const organizationSummaryRate = document.querySelector('#organization-dues-summary-rate');
  const organizationSummaryCollected = document.querySelector('#organization-dues-summary-collected');
  const organizationSearchForm = document.querySelector('#organization-dues-search-form');
  const organizationYearSelect = document.querySelector('#organization-dues-year');
  const organizationStatusFilter = document.querySelector('#organization-dues-status-filter');
  const organizationSearchInput = document.querySelector('#organization-dues-search-input');
  const organizationSearchButton = document.querySelector('#organization-dues-search-button');
  const organizationTotalCountElement = document.querySelector('#organization-dues-total-count');
  const organizationMessage = document.querySelector('#organization-dues-message');
  const organizationTableWrap = document.querySelector('#organization-dues-table-wrap');
  const organizationList = document.querySelector('#organization-dues-list');
  const organizationEmptyView = document.querySelector('#organization-dues-empty');
  const organizationPreviousButton = document.querySelector('#organization-dues-prev-button');
  const organizationNextButton = document.querySelector('#organization-dues-next-button');
  const organizationPageInfo = document.querySelector('#organization-dues-page-info');
  const PAGE_SIZE = 50;
  const DEFAULT_DUES_AMOUNT = 30000;
  const DEFAULT_ORGANIZATION_DUES_AMOUNT = 1000000;
  let currentOffset = 0;
  let totalCount = 0;
  let organizationCurrentOffset = 0;
  let organizationTotalCount = 0;

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  function appendYearOptions(selectElement) {
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= currentYear - 5; year -= 1) {
      const option = document.createElement('option');
      option.value = String(year);
      option.textContent = `${year}년`;
      selectElement.appendChild(option);
    }
    selectElement.value = String(currentYear);
  }

  function initializeYearOptions() {
    appendYearOptions(yearSelect);
    appendYearOptions(organizationYearSelect);
  }

  function getRows(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.rows)) return data.rows;
    if (data && Array.isArray(data.members)) return data.members;
    return [];
  }

  function getTotalCount(data, rows) {
    const responseTotal = data && !Array.isArray(data) ? data.total_count : null;
    const parsedTotal = Number(responseTotal ?? rows[0]?.total_count ?? rows.length);
    return Number.isFinite(parsedTotal) ? parsedTotal : rows.length;
  }

  function formatAmount(value) {
    const amount = Number(value);
    return Number.isFinite(amount) ? `${amount.toLocaleString('ko-KR')}원` : '-';
  }

  function formatDate(value) {
    if (value == null || value === '') return '-';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleString('ko-KR');
  }

  function formatPaymentMethod(value) {
    const labels = {
      bank_transfer: '계좌이체',
      card: '카드',
      cash: '현금',
      other: '기타'
    };
    return labels[value] || (value == null || value === '' ? '-' : String(value));
  }

  function formatCount(value) {
    const count = Number(value);
    return Number.isFinite(count) ? count.toLocaleString('ko-KR') : '-';
  }

  function formatRate(value) {
    const rate = Number(value);
    return Number.isFinite(rate)
      ? `${rate.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}%`
      : '-';
  }

  function getDuesAmount(member) {
    return member.dues_amount;
  }

  function getPaymentStatus(member) {
    if (member.is_annual_dues_target === false) return '대상 제외';
    return member.dues_paid === true ? '납부완료' : '미납';
  }

  function appendCell(row, value, className) {
    const cell = document.createElement('td');
    cell.className = className || 'break-words px-3 py-4 text-sm text-slate-700';
    cell.textContent = value == null || value === '' ? '-' : String(value);
    row.appendChild(cell);
    return cell;
  }

  function showMessage(text, type) {
    message.textContent = text;
    message.className = type === 'error'
      ? 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : type === 'warning'
        ? 'mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-800'
        : 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700';
  }

  function getSelectedProfileIds() {
    return Array.from(list.querySelectorAll('input[data-profile-id]:checked')).map(function(checkbox) {
      return checkbox.dataset.profileId;
    });
  }

  function updateSelectionState() {
    const eligibleCheckboxes = Array.from(list.querySelectorAll('input[data-profile-id]:not(:disabled)'));
    const selectedCount = eligibleCheckboxes.filter(function(checkbox) {
      return checkbox.checked;
    }).length;
    selectionSummary.textContent = `선택 ${selectedCount}명 · ${formatAmount(selectedCount * DEFAULT_DUES_AMOUNT)}`;
    markPaidButton.disabled = selectedCount === 0;
    selectAll.disabled = eligibleCheckboxes.length === 0;
    selectAll.checked = eligibleCheckboxes.length > 0 && selectedCount === eligibleCheckboxes.length;
    selectAll.indeterminate = selectedCount > 0 && selectedCount < eligibleCheckboxes.length;
  }

  function updatePagination() {
    const currentPage = totalCount === 0 ? 1 : Math.floor(currentOffset / PAGE_SIZE) + 1;
    const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
    pageInfo.textContent = `${currentPage} / ${totalPages}`;
    previousButton.disabled = currentOffset === 0;
    nextButton.disabled = currentOffset + PAGE_SIZE >= totalCount;
  }

  function renderList(rows) {
    list.replaceChildren();
    selectAll.checked = false;
    selectAll.indeterminate = false;

    rows.forEach(function(member) {
      const row = document.createElement('tr');
      const isTarget = member.is_annual_dues_target === true;
      const isPaid = member.dues_paid === true;
      const canSelect = isTarget && !isPaid && member.profile_id != null;

      const checkboxCell = document.createElement('td');
      checkboxCell.className = 'px-3 py-4 text-center';
      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.disabled = !canSelect;
      checkbox.dataset.profileId = member.profile_id == null ? '' : String(member.profile_id);
      checkbox.setAttribute('aria-label', `${member.name || '회원'} 연회비 납부처리 선택`);
      checkbox.className = 'h-4 w-4 rounded border-slate-300 text-[#0066CC] focus:ring-[#0066CC] disabled:cursor-not-allowed disabled:opacity-40';
      checkboxCell.appendChild(checkbox);
      row.appendChild(checkboxCell);

      appendCell(row, member.member_number);
      appendCell(row, member.name, 'break-words px-3 py-4 text-sm font-semibold text-slate-800');
      appendCell(row, member.affiliation);
      appendCell(row, member.display_member_type);
      appendCell(row, formatAmount(getDuesAmount(member)), 'whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-800');

      const paymentStatus = getPaymentStatus(member);
      const statusClass = paymentStatus === '납부완료'
        ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-700'
        : paymentStatus === '미납'
          ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-amber-700'
          : 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-slate-500';
      appendCell(row, paymentStatus, statusClass);
      appendCell(row, isPaid && member.dues_paid_at ? formatDate(member.dues_paid_at) : '-');
      appendCell(row, isPaid ? formatPaymentMethod(member.payment_method) : '-');

      const managementCell = document.createElement('td');
      managementCell.className = 'whitespace-nowrap px-3 py-4 text-sm';
      if (isTarget && isPaid && member.profile_id != null) {
        const cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.dataset.cancelDues = 'true';
        cancelButton.dataset.profileId = String(member.profile_id);
        cancelButton.dataset.memberName = member.name || '회원';
        cancelButton.className = 'rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60';
        cancelButton.textContent = '납부취소';
        managementCell.appendChild(cancelButton);
      }
      row.appendChild(managementCell);
      list.appendChild(row);
    });

    tableWrap.classList.toggle('hidden', rows.length === 0);
    emptyView.classList.toggle('hidden', rows.length > 0);
    updateSelectionState();
  }

  async function loadDuesList(offset = 0) {
    currentOffset = offset;
    searchButton.disabled = true;
    searchButton.textContent = '조회 중...';
    message.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_member_dues_list',
        {
          p_year: Number(yearSelect.value),
          p_status: statusFilter.value,
          p_search: searchInput.value.trim() || null,
          p_limit: PAGE_SIZE,
          p_offset: currentOffset
        }
      );

      if (error) throw error;

      const rows = getRows(data);
      totalCount = getTotalCount(data, rows);
      if (rows.length === 0 && currentOffset > 0 && currentOffset >= totalCount) {
        await loadDuesList(Math.max(0, currentOffset - PAGE_SIZE));
        return;
      }

      totalCountElement.textContent = String(totalCount);
      renderList(rows);
      updatePagination();
    } catch (error) {
      logError('get_admin_member_dues_list RPC', error);
      list.replaceChildren();
      tableWrap.classList.add('hidden');
      emptyView.classList.add('hidden');
      totalCountElement.textContent = '0';
      totalCount = 0;
      updatePagination();
      updateSelectionState();
      showMessage('회비 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      searchButton.disabled = false;
      searchButton.textContent = '검색';
    }
  }

  async function loadDuesSummary() {
    summaryMessage.textContent = '통계를 불러오고 있습니다.';
    summaryMessage.className = 'text-sm text-slate-500';

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_member_dues_summary',
        { p_year: Number(yearSelect.value) }
      );

      if (error) throw error;

      const summary = Array.isArray(data) ? data[0] : data;
      if (!summary) throw new Error('회비 통계 결과가 없습니다.');

      summaryTargets.textContent = `${formatCount(summary.annual_dues_targets)}명`;
      summaryPaid.textContent = `${formatCount(summary.paid_members)}명`;
      summaryUnpaid.textContent = `${formatCount(summary.unpaid_members)}명`;
      summaryRate.textContent = formatRate(summary.payment_rate);
      summaryCollected.textContent = formatAmount(summary.total_collected);
      summaryTotalMembers.textContent = formatCount(summary.total_members);
      summaryExemptMembers.textContent = formatCount(summary.exempt_members);
      summaryMessage.textContent = `${yearSelect.value}년 전체 회원 기준`;
    } catch (error) {
      logError('get_admin_member_dues_summary RPC', error);
      summaryTargets.textContent = '-';
      summaryPaid.textContent = '-';
      summaryUnpaid.textContent = '-';
      summaryRate.textContent = '-';
      summaryCollected.textContent = '-';
      summaryTotalMembers.textContent = '-';
      summaryExemptMembers.textContent = '-';
      summaryMessage.textContent = '회비 통계를 불러오지 못했습니다.';
      summaryMessage.className = 'text-sm text-red-600';
    }
  }

  function showOrganizationMessage(text, type) {
    organizationMessage.textContent = text;
    organizationMessage.className = type === 'error'
      ? 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'mt-5 rounded-lg bg-green-50 p-4 text-sm text-green-700';
  }

  function updateOrganizationPagination() {
    const currentPage = organizationTotalCount === 0
      ? 1
      : Math.floor(organizationCurrentOffset / PAGE_SIZE) + 1;
    const totalPages = Math.max(1, Math.ceil(organizationTotalCount / PAGE_SIZE));
    organizationPageInfo.textContent = `${currentPage} / ${totalPages}`;
    organizationPreviousButton.disabled = organizationCurrentOffset === 0;
    organizationNextButton.disabled = organizationCurrentOffset + PAGE_SIZE >= organizationTotalCount;
  }

  function renderOrganizationList(rows) {
    organizationList.replaceChildren();

    rows.forEach(function(organization) {
      const row = document.createElement('tr');
      const isPaid = organization.dues_paid === true;
      const organizationId = organization.organization_id ?? organization.id;
      const currentStatus = isPaid ? '기관회원' : '기관회원(대기)';
      const paymentStatus = isPaid ? '납부완료' : '미납';

      appendCell(row, organization.organization_number ?? organization.organization_member_number ?? organization.member_number);
      appendCell(row, organization.organization_name ?? organization.name, 'break-words px-3 py-4 text-sm font-semibold text-slate-800');
      appendCell(row, organization.representative_name);
      appendCell(row, currentStatus, isPaid
        ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-700'
        : 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-amber-700');
      appendCell(row, formatAmount(organization.dues_amount), 'whitespace-nowrap px-3 py-4 text-sm font-medium text-slate-800');
      appendCell(row, paymentStatus, isPaid
        ? 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-green-700'
        : 'whitespace-nowrap px-3 py-4 text-sm font-semibold text-amber-700');
      appendCell(row, isPaid && organization.dues_paid_at ? formatDate(organization.dues_paid_at) : '-');

      const managementCell = document.createElement('td');
      managementCell.className = 'whitespace-nowrap px-3 py-4 text-sm';
      if (!isPaid && organizationId != null) {
        const markPaidButton = document.createElement('button');
        markPaidButton.type = 'button';
        markPaidButton.dataset.markOrganizationPaid = 'true';
        markPaidButton.dataset.organizationId = String(organizationId);
        markPaidButton.dataset.organizationName = organization.organization_name ?? organization.name ?? '기관';
        markPaidButton.className = 'rounded-lg bg-[#0066CC] px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-wait disabled:opacity-60';
        markPaidButton.textContent = '1,000,000원 납부처리';
        managementCell.appendChild(markPaidButton);
      } else if (isPaid && organizationId != null) {
        const cancelButton = document.createElement('button');
        cancelButton.type = 'button';
        cancelButton.dataset.cancelOrganizationDues = 'true';
        cancelButton.dataset.organizationId = String(organizationId);
        cancelButton.dataset.organizationName = organization.organization_name ?? organization.name ?? '기관';
        cancelButton.className = 'rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-50 disabled:cursor-wait disabled:opacity-60';
        cancelButton.textContent = '납부취소';
        managementCell.appendChild(cancelButton);
      }
      row.appendChild(managementCell);
      organizationList.appendChild(row);
    });

    organizationTableWrap.classList.toggle('hidden', rows.length === 0);
    organizationEmptyView.classList.toggle('hidden', rows.length > 0);
  }

  async function loadOrganizationDuesList(offset = 0) {
    organizationCurrentOffset = offset;
    organizationSearchButton.disabled = true;
    organizationSearchButton.textContent = '조회 중...';
    organizationMessage.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_organization_dues_list',
        {
          p_year: Number(organizationYearSelect.value),
          p_status: organizationStatusFilter.value,
          p_search: organizationSearchInput.value.trim() || null,
          p_limit: PAGE_SIZE,
          p_offset: organizationCurrentOffset
        }
      );

      if (error) throw error;

      const rows = getRows(data);
      organizationTotalCount = getTotalCount(data, rows);
      if (rows.length === 0 && organizationCurrentOffset > 0 && organizationCurrentOffset >= organizationTotalCount) {
        await loadOrganizationDuesList(Math.max(0, organizationCurrentOffset - PAGE_SIZE));
        return;
      }

      organizationTotalCountElement.textContent = String(organizationTotalCount);
      renderOrganizationList(rows);
      updateOrganizationPagination();
    } catch (error) {
      logError('get_admin_organization_dues_list RPC', error);
      organizationList.replaceChildren();
      organizationTableWrap.classList.add('hidden');
      organizationEmptyView.classList.add('hidden');
      organizationTotalCountElement.textContent = '0';
      organizationTotalCount = 0;
      updateOrganizationPagination();
      showOrganizationMessage('기관회비 목록을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.', 'error');
    } finally {
      organizationSearchButton.disabled = false;
      organizationSearchButton.textContent = '검색';
    }
  }

  async function loadOrganizationDuesSummary() {
    organizationSummaryMessage.textContent = '통계를 불러오고 있습니다.';
    organizationSummaryMessage.className = 'text-sm text-slate-500';

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_organization_dues_summary',
        { p_year: Number(organizationYearSelect.value) }
      );

      if (error) throw error;

      const summary = Array.isArray(data) ? data[0] : data;
      if (!summary) throw new Error('기관회비 통계 결과가 없습니다.');

      organizationSummaryTotal.textContent = `${formatCount(summary.total_organizations)}개`;
      organizationSummaryPaid.textContent = `${formatCount(summary.paid_organizations)}개`;
      organizationSummaryUnpaid.textContent = `${formatCount(summary.unpaid_organizations)}개`;
      organizationSummaryRate.textContent = formatRate(summary.payment_rate);
      organizationSummaryCollected.textContent = formatAmount(summary.total_collected);
      organizationSummaryMessage.textContent = `${organizationYearSelect.value}년 전체 기관 기준`;
    } catch (error) {
      logError('get_admin_organization_dues_summary RPC', error);
      organizationSummaryTotal.textContent = '-';
      organizationSummaryPaid.textContent = '-';
      organizationSummaryUnpaid.textContent = '-';
      organizationSummaryRate.textContent = '-';
      organizationSummaryCollected.textContent = '-';
      organizationSummaryMessage.textContent = '기관회비 통계를 불러오지 못했습니다.';
      organizationSummaryMessage.className = 'text-sm text-red-600';
    }
  }

  async function showDuesTab(tabName) {
    const showOrganization = tabName === 'organization';
    personalPanel.classList.toggle('hidden', showOrganization);
    organizationPanel.classList.toggle('hidden', !showOrganization);
    personalTab.setAttribute('aria-selected', String(!showOrganization));
    organizationTab.setAttribute('aria-selected', String(showOrganization));
    personalTab.className = showOrganization
      ? 'border-b-2 border-transparent px-5 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800'
      : 'border-b-2 border-[#0066CC] px-5 py-3 text-sm font-bold text-[#0066CC]';
    organizationTab.className = showOrganization
      ? 'border-b-2 border-[#0066CC] px-5 py-3 text-sm font-bold text-[#0066CC]'
      : 'border-b-2 border-transparent px-5 py-3 text-sm font-semibold text-slate-500 transition hover:text-slate-800';
    pageTitle.textContent = showOrganization ? '기관회원 회비관리' : '개인회원 회비관리';

    if (showOrganization) {
      await Promise.all([
        loadOrganizationDuesList(organizationCurrentOffset),
        loadOrganizationDuesSummary()
      ]);
    } else {
      await Promise.all([loadDuesList(currentOffset), loadDuesSummary()]);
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

  initializeYearOptions();
  logoutButton.addEventListener('click', logout);
  deniedLogoutButton.addEventListener('click', logout);
  personalTab.addEventListener('click', async function() {
    await showDuesTab('personal');
  });
  organizationTab.addEventListener('click', async function() {
    await showDuesTab('organization');
  });
  searchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    await loadDuesList(0);
  });
  yearSelect.addEventListener('change', async function() {
    await Promise.all([loadDuesList(0), loadDuesSummary()]);
  });
  statusFilter.addEventListener('change', async function() {
    await loadDuesList(0);
  });
  organizationSearchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    await loadOrganizationDuesList(0);
  });
  organizationYearSelect.addEventListener('change', async function() {
    await Promise.all([loadOrganizationDuesList(0), loadOrganizationDuesSummary()]);
  });
  organizationStatusFilter.addEventListener('change', async function() {
    await loadOrganizationDuesList(0);
  });
  organizationList.addEventListener('click', async function(event) {
    const markPaidButton = event.target.closest('button[data-mark-organization-paid="true"]');
    if (!markPaidButton) return;

    const organizationId = markPaidButton.dataset.organizationId;
    const organizationName = markPaidButton.dataset.organizationName || '기관';
    const year = Number(organizationYearSelect.value);
    const confirmed = window.confirm(
      `${organizationName}의 ${year}년 기관회비 ${formatAmount(DEFAULT_ORGANIZATION_DUES_AMOUNT)}을 납부완료 처리하시겠습니까?`
    );
    if (!confirmed) return;

    markPaidButton.disabled = true;
    markPaidButton.textContent = '처리 중...';
    organizationMessage.classList.add('hidden');

    try {
      const { error } = await window.supabaseClient.rpc(
        'set_admin_organization_annual_dues_paid',
        {
          p_organization_id: organizationId,
          p_year: year,
          p_amount: DEFAULT_ORGANIZATION_DUES_AMOUNT,
          p_payment_method: 'bank_transfer',
          p_notes: null
        }
      );

      if (error) throw error;

      await Promise.all([
        loadOrganizationDuesList(organizationCurrentOffset),
        loadOrganizationDuesSummary()
      ]);
      showOrganizationMessage(`${organizationName}의 ${year}년 기관회비 납부처리를 완료했습니다.`, 'success');
    } catch (error) {
      logError(`set_admin_organization_annual_dues_paid RPC (organization_id: ${organizationId})`, error);
      showOrganizationMessage('기관회비 납부처리에 실패했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      markPaidButton.disabled = false;
      markPaidButton.textContent = '1,000,000원 납부처리';
    }
  });
  organizationList.addEventListener('click', async function(event) {
    const cancelButton = event.target.closest('button[data-cancel-organization-dues="true"]');
    if (!cancelButton) return;

    const organizationId = cancelButton.dataset.organizationId;
    const organizationName = cancelButton.dataset.organizationName || '기관';
    const year = Number(organizationYearSelect.value);
    const confirmed = window.confirm(
      `${organizationName}의 ${year}년 기관회비 납부를 취소하시겠습니까?\n취소 이력은 회계기록에 남습니다.`
    );
    if (!confirmed) return;

    cancelButton.disabled = true;
    cancelButton.textContent = '취소 중...';
    organizationMessage.classList.add('hidden');

    try {
      const { error } = await window.supabaseClient.rpc(
        'cancel_admin_organization_annual_dues',
        {
          p_organization_id: organizationId,
          p_year: year,
          p_notes: null
        }
      );

      if (error) throw error;

      await Promise.all([
        loadOrganizationDuesList(organizationCurrentOffset),
        loadOrganizationDuesSummary()
      ]);
      showOrganizationMessage(`${organizationName}의 ${year}년 기관회비 납부를 취소했습니다.`, 'success');
    } catch (error) {
      logError(`cancel_admin_organization_annual_dues RPC (organization_id: ${organizationId})`, error);
      showOrganizationMessage('기관회비 납부취소에 실패했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      cancelButton.disabled = false;
      cancelButton.textContent = '납부취소';
    }
  });
  organizationPreviousButton.addEventListener('click', async function() {
    if (organizationCurrentOffset === 0) return;
    await loadOrganizationDuesList(Math.max(0, organizationCurrentOffset - PAGE_SIZE));
  });
  organizationNextButton.addEventListener('click', async function() {
    if (organizationCurrentOffset + PAGE_SIZE >= organizationTotalCount) return;
    await loadOrganizationDuesList(organizationCurrentOffset + PAGE_SIZE);
  });
  list.addEventListener('change', function(event) {
    if (event.target.matches('input[data-profile-id]')) updateSelectionState();
  });
  list.addEventListener('click', async function(event) {
    const cancelButton = event.target.closest('button[data-cancel-dues="true"]');
    if (!cancelButton) return;

    const profileId = cancelButton.dataset.profileId;
    const memberName = cancelButton.dataset.memberName || '회원';
    const year = Number(yearSelect.value);
    const confirmed = window.confirm(
      `${memberName}님의 ${year}년 연회비 납부를 취소하시겠습니까?\n취소 이력은 회계기록에 남습니다.`
    );
    if (!confirmed) return;

    cancelButton.disabled = true;
    cancelButton.textContent = '취소 중...';
    message.classList.add('hidden');

    try {
      const { error } = await window.supabaseClient.rpc(
        'cancel_admin_member_annual_dues',
        {
          p_profile_id: profileId,
          p_year: year,
          p_notes: null
        }
      );

      if (error) throw error;

      await Promise.all([loadDuesList(currentOffset), loadDuesSummary()]);
      showMessage(`${memberName}님의 ${year}년 연회비 납부를 취소했습니다.`, 'success');
    } catch (error) {
      logError(`cancel_admin_member_annual_dues RPC (profile_id: ${profileId})`, error);
      showMessage('연회비 납부취소에 실패했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      cancelButton.disabled = false;
      cancelButton.textContent = '납부취소';
    }
  });
  selectAll.addEventListener('change', function() {
    list.querySelectorAll('input[data-profile-id]:not(:disabled)').forEach(function(checkbox) {
      checkbox.checked = selectAll.checked;
    });
    updateSelectionState();
  });
  previousButton.addEventListener('click', async function() {
    if (currentOffset === 0) return;
    await loadDuesList(Math.max(0, currentOffset - PAGE_SIZE));
  });
  nextButton.addEventListener('click', async function() {
    if (currentOffset + PAGE_SIZE >= totalCount) return;
    await loadDuesList(currentOffset + PAGE_SIZE);
  });
  markPaidButton.addEventListener('click', async function() {
    const profileIds = getSelectedProfileIds();
    if (profileIds.length === 0) return;

    const year = Number(yearSelect.value);
    const totalAmount = profileIds.length * DEFAULT_DUES_AMOUNT;
    const confirmed = window.confirm(`${profileIds.length}명의 ${year}년 연회비 총 ${formatAmount(totalAmount)}을 납부완료 처리하시겠습니까?`);
    if (!confirmed) return;

    markPaidButton.disabled = true;
    markPaidButton.textContent = '처리 중...';

    const results = await Promise.all(profileIds.map(async function(profileId) {
      try {
        const { error } = await window.supabaseClient.rpc(
          'set_admin_member_annual_dues_paid',
          {
            p_profile_id: profileId,
            p_year: year,
            p_amount: DEFAULT_DUES_AMOUNT,
            p_payment_method: 'bank_transfer',
            p_notes: null
          }
        );

        if (error) {
          logError(`set_admin_member_annual_dues_paid RPC (profile_id: ${profileId})`, error);
          return false;
        }
        return true;
      } catch (error) {
        logError(`set_admin_member_annual_dues_paid RPC (profile_id: ${profileId})`, error);
        return false;
      }
    }));

    const successCount = results.filter(Boolean).length;
    const failureCount = results.length - successCount;
    await Promise.all([loadDuesList(currentOffset), loadDuesSummary()]);

    if (failureCount === 0) {
      showMessage(`${successCount}명의 연회비 납부처리를 완료했습니다.`, 'success');
    } else if (successCount === 0) {
      showMessage(`${failureCount}명의 연회비 납부처리에 실패했습니다.`, 'error');
    } else {
      showMessage(`연회비 납부처리 결과: 성공 ${successCount}명, 실패 ${failureCount}명`, 'warning');
    }

    markPaidButton.textContent = '선택회원 납부처리';
    updateSelectionState();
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
    await Promise.all([loadDuesList(0), loadDuesSummary()]);
  } catch (error) {
    logError('회비관리 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
