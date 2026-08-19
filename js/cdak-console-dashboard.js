document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#dashboard-console-loading');
  const contentView = document.querySelector('#dashboard-console-content');
  const deniedView = document.querySelector('#dashboard-console-denied');
  const logoutButton = document.querySelector('#dashboard-console-logout-button');
  const deniedLogoutButton = document.querySelector('#dashboard-denied-logout-button');
  const yearSelect = document.querySelector('#dashboard-year');
  const summaryMessage = document.querySelector('#dashboard-summary-message');
  const tasksPanel = document.querySelector('#dashboard-tasks-panel');
  const noTasksMessage = document.querySelector('#dashboard-no-tasks');
  const inactiveTask = document.querySelector('#dashboard-inactive-task');
  const unassignedDivisionTask = document.querySelector('#dashboard-unassigned-division-task');
  const unassignedDivisionMembers = document.querySelector('#dashboard-unassigned-division-members');
  const divisionAssignmentStatus = document.querySelector('#dashboard-division-assignment-status');
  const divisionMessage = document.querySelector('#dashboard-division-message');
  const divisionContent = document.querySelector('#dashboard-division-content');
  const divisionDonut = document.querySelector('#dashboard-division-donut');
  const divisionAssignedCount = document.querySelector('#dashboard-division-assigned-count');
  const divisionLegend = document.querySelector('#dashboard-division-legend');
  const divisionEmpty = document.querySelector('#dashboard-division-empty');

  const summaryFields = {
    totalMembers: document.querySelector('#dashboard-total-members'),
    regularMembers: document.querySelector('#dashboard-regular-members'),
    juniorMembers: document.querySelector('#dashboard-junior-members'),
    ordinaryMembers: document.querySelector('#dashboard-ordinary-members'),
    lifetimeMembers: document.querySelector('#dashboard-lifetime-members'),
    honoraryMembers: document.querySelector('#dashboard-honorary-members'),
    currentMonthNew: document.querySelector('#dashboard-current-month-new'),
    previousMonthNew: document.querySelector('#dashboard-previous-month-new'),
    growthRate: document.querySelector('#dashboard-growth-rate'),
    memberDuesTargets: document.querySelector('#dashboard-member-dues-targets'),
    memberDuesPaid: document.querySelector('#dashboard-member-dues-paid'),
    memberDuesUnpaid: document.querySelector('#dashboard-member-dues-unpaid'),
    memberPaymentRate: document.querySelector('#dashboard-member-payment-rate'),
    memberCollected: document.querySelector('#dashboard-member-collected'),
    totalOrganizations: document.querySelector('#dashboard-total-organizations'),
    paidOrganizations: document.querySelector('#dashboard-paid-organizations'),
    unpaidOrganizations: document.querySelector('#dashboard-unpaid-organizations'),
    organizationPaymentRate: document.querySelector('#dashboard-organization-payment-rate'),
    organizationCollected: document.querySelector('#dashboard-organization-collected'),
    inactiveExistingMembers: document.querySelector('#dashboard-inactive-existing-members')
  };
  const DIVISION_COLORS = ['#4F7CAC', '#6F8F72', '#B38A5A', '#7D6FA3', '#4F8F8A', '#A66D75', '#6B7C93', '#8A7A5A'];
  const UNASSIGNED_COLOR = '#CBD5E1';
  let currentTotalMembers = 0;
  let divisionSummaryRows = null;
  let currentInactiveExistingMembers = null;
  let currentUnassignedMembers = null;

  function logError(source, error) {
    console.error(`${source} 실패:`, {
      message: error && error.message,
      code: error && error.code,
      details: error && error.details
    });
  }

  function initializeYearOptions() {
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= currentYear - 5; year -= 1) {
      const option = document.createElement('option');
      option.value = String(year);
      option.textContent = `${year}년`;
      yearSelect.appendChild(option);
    }
    yearSelect.value = String(currentYear);
  }

  function getSummaryValue(summary, fieldNames) {
    for (const fieldName of fieldNames) {
      if (Object.prototype.hasOwnProperty.call(summary, fieldName)) {
        const value = summary[fieldName];
        if (value != null && value !== '') return value;
      }
    }
    return null;
  }

  function formatCount(value) {
    if (value == null || value === '') return '-';
    const count = Number(value);
    return Number.isFinite(count) ? `${count.toLocaleString('ko-KR')}명` : '-';
  }

  function formatNumber(value) {
    if (value == null || value === '') return '-';
    const number = Number(value);
    return Number.isFinite(number) ? number.toLocaleString('ko-KR') : '-';
  }

  function formatAmount(value) {
    if (value == null || value === '') return '-';
    const amount = Number(value);
    return Number.isFinite(amount) ? `${amount.toLocaleString('ko-KR')}원` : '-';
  }

  function formatRate(value) {
    if (value == null || value === '') return '-';
    const rate = Number(value);
    return Number.isFinite(rate)
      ? `${rate.toLocaleString('ko-KR', { maximumFractionDigits: 1 })}%`
      : '-';
  }

  function getDivisionRows(data) {
    if (Array.isArray(data)) return data;
    if (data && Array.isArray(data.items)) return data.items;
    if (data && Array.isArray(data.rows)) return data.rows;
    return [];
  }

  function getDivisionColor(division, index) {
    const numericId = Number(division.division_id);
    if (Number.isFinite(numericId)) {
      return DIVISION_COLORS[Math.abs(Math.trunc(numericId) - 1) % DIVISION_COLORS.length];
    }

    const idText = String(division.division_id ?? index);
    let hash = 0;
    for (let characterIndex = 0; characterIndex < idText.length; characterIndex += 1) {
      hash = ((hash << 5) - hash + idText.charCodeAt(characterIndex)) | 0;
    }
    return DIVISION_COLORS[Math.abs(hash) % DIVISION_COLORS.length];
  }

  function getRatio(count, total) {
    return total > 0 ? (count / total) * 100 : 0;
  }

  function formatRatio(value) {
    return `${value.toLocaleString('ko-KR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
  }

  function appendDivisionLegendRow(name, count, rate, color) {
    const row = document.createElement('div');
    row.className = 'grid min-w-0 grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-3 py-3 text-sm';
    const marker = document.createElement('span');
    marker.className = 'h-3 w-3 rounded-full';
    marker.style.backgroundColor = color;
    const label = document.createElement('span');
    label.className = 'break-words font-medium text-slate-700';
    label.textContent = name;
    const countElement = document.createElement('span');
    countElement.className = 'whitespace-nowrap font-semibold text-slate-900';
    countElement.textContent = `${count.toLocaleString('ko-KR')}명`;
    const rateElement = document.createElement('span');
    rateElement.className = 'w-16 whitespace-nowrap text-right text-slate-500';
    rateElement.textContent = formatRatio(rate);
    row.append(marker, label, countElement, rateElement);
    divisionLegend.appendChild(row);
  }

  function renderDivisionSummary(rows) {
    divisionLegend.replaceChildren();
    divisionMessage.classList.add('hidden');

    if (rows.length === 0) {
      divisionContent.classList.add('hidden');
      divisionEmpty.classList.remove('hidden');
      currentUnassignedMembers = currentTotalMembers;
      divisionAssignmentStatus.textContent = currentTotalMembers > 0
        ? `분과 지정률 0.0% · 분과 선택 필요 ${currentTotalMembers.toLocaleString('ko-KR')}명`
        : '분과 지정률 0.0%';
      updateTasksPanel();
      return;
    }

    const normalizedRows = rows.slice().sort(function(first, second) {
      return String(first.division_id ?? '').localeCompare(String(second.division_id ?? ''), 'ko-KR', { numeric: true });
    }).map(function(division, index) {
      const parsedCount = Number(division.active_member_count);
      return {
        ...division,
        memberCount: Number.isFinite(parsedCount) ? Math.max(0, parsedCount) : 0,
        color: getDivisionColor(division, index)
      };
    });
    const divisionMemberCount = normalizedRows.reduce(function(total, division) {
      return total + division.memberCount;
    }, 0);
    const unassignedCount = Math.max(0, currentTotalMembers - divisionMemberCount);
    const divisionRate = getRatio(divisionMemberCount, currentTotalMembers);

    currentUnassignedMembers = unassignedCount;
    divisionAssignmentStatus.textContent = unassignedCount > 0
      ? `분과 지정률 ${formatRatio(divisionRate)} · 분과 선택 필요 ${unassignedCount.toLocaleString('ko-KR')}명`
      : `분과 지정률 ${formatRatio(divisionRate)}`;
    divisionAssignedCount.textContent = `${divisionMemberCount.toLocaleString('ko-KR')}명`;
    updateTasksPanel();

    const gradientSegments = [];
    let currentPosition = 0;
    const nonEmptyDivisions = normalizedRows.filter(function(division) {
      return division.memberCount > 0;
    });
    nonEmptyDivisions.forEach(function(division, index) {
      const internalRate = getRatio(division.memberCount, divisionMemberCount);
      const endPosition = index === nonEmptyDivisions.length - 1
        ? 100
        : Math.min(100, currentPosition + internalRate);
      gradientSegments.push(`${division.color} ${currentPosition}% ${endPosition}%`);
      currentPosition = endPosition;
    });

    normalizedRows.forEach(function(division) {
      const internalRate = getRatio(division.memberCount, divisionMemberCount);
      appendDivisionLegendRow(
        division.division_name || '-',
        division.memberCount,
        internalRate,
        division.color
      );
    });

    divisionDonut.style.background = gradientSegments.length > 0
      ? `conic-gradient(${gradientSegments.join(', ')})`
      : `conic-gradient(${UNASSIGNED_COLOR} 0% 100%)`;
    divisionDonut.setAttribute(
      'aria-label',
      `분과 소속 ${divisionMemberCount}명, 분과별 구성비 도넛 차트`
    );
    divisionEmpty.classList.add('hidden');
    divisionContent.classList.remove('hidden');
  }

  async function loadDivisionSummary() {
    divisionMessage.textContent = '분과 현황을 불러오고 있습니다.';
    divisionMessage.className = 'mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-700';
    divisionContent.classList.add('hidden');
    divisionEmpty.classList.add('hidden');

    try {
      const { data, error } = await window.supabaseClient.rpc('get_admin_division_summary');
      if (error) throw error;
      divisionSummaryRows = getDivisionRows(data);
      renderDivisionSummary(divisionSummaryRows);
    } catch (error) {
      logError('get_admin_division_summary RPC', error);
      divisionSummaryRows = null;
      divisionLegend.replaceChildren();
      divisionContent.classList.add('hidden');
      divisionEmpty.classList.add('hidden');
      currentUnassignedMembers = null;
      updateTasksPanel();
      divisionAssignmentStatus.textContent = '분과 지정 현황을 확인할 수 없습니다.';
      divisionMessage.textContent = '분과 현황을 불러오지 못했습니다.';
      divisionMessage.className = 'mt-4 rounded-lg bg-red-50 p-4 text-sm text-red-700';
    }
  }

  function resetSummary() {
    Object.values(summaryFields).forEach(function(element) {
      element.textContent = '-';
    });
    currentTotalMembers = 0;
    if (divisionSummaryRows !== null) renderDivisionSummary(divisionSummaryRows);
    currentInactiveExistingMembers = null;
    updateTasksPanel();
  }

  function updateTasksPanel() {
    const inactiveCount = Number(currentInactiveExistingMembers);
    const unassignedCount = Number(currentUnassignedMembers);
    const hasInactiveTask = currentInactiveExistingMembers != null
      && Number.isFinite(inactiveCount)
      && inactiveCount > 0;
    const hasUnassignedTask = currentUnassignedMembers != null
      && Number.isFinite(unassignedCount)
      && unassignedCount > 0;
    const hasTasks = hasInactiveTask || hasUnassignedTask;
    const hasKnownCounts = currentInactiveExistingMembers != null || currentUnassignedMembers != null;

    tasksPanel.className = hasTasks
      ? 'mt-8 rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm'
      : 'mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm';
    inactiveTask.classList.toggle('hidden', !hasInactiveTask);
    unassignedDivisionTask.classList.toggle('hidden', !hasUnassignedTask);
    unassignedDivisionMembers.textContent = hasUnassignedTask ? `${unassignedCount.toLocaleString('ko-KR')}명` : '-';
    noTasksMessage.classList.toggle('hidden', hasTasks);
    noTasksMessage.textContent = hasKnownCounts
      ? '현재 처리할 업무가 없습니다.'
      : '처리 업무 현황을 확인할 수 없습니다.';
  }

  function renderSummary(summary) {
    const totalMembers = getSummaryValue(summary, ['total_members']);
    const parsedTotalMembers = Number(totalMembers);
    currentTotalMembers = Number.isFinite(parsedTotalMembers) ? Math.max(0, parsedTotalMembers) : 0;
    summaryFields.totalMembers.textContent = formatCount(totalMembers);
    summaryFields.regularMembers.textContent = formatCount(getSummaryValue(summary, ['regular_members']));
    summaryFields.juniorMembers.textContent = formatCount(getSummaryValue(summary, ['junior_members']));
    summaryFields.ordinaryMembers.textContent = formatCount(getSummaryValue(summary, ['ordinary_members']));
    summaryFields.lifetimeMembers.textContent = formatCount(getSummaryValue(summary, ['lifetime_members']));
    summaryFields.honoraryMembers.textContent = formatCount(getSummaryValue(summary, ['honorary_members']));
    summaryFields.currentMonthNew.textContent = formatCount(getSummaryValue(summary, ['current_month_new_members']));
    summaryFields.previousMonthNew.textContent = formatCount(getSummaryValue(summary, ['previous_month_new_members']));
    summaryFields.growthRate.textContent = formatRate(getSummaryValue(summary, ['monthly_growth_rate']));

    summaryFields.memberDuesTargets.textContent = formatNumber(getSummaryValue(summary, ['personal_dues_targets']));
    summaryFields.memberDuesPaid.textContent = formatNumber(getSummaryValue(summary, ['personal_dues_paid']));
    summaryFields.memberDuesUnpaid.textContent = formatNumber(getSummaryValue(summary, ['personal_dues_unpaid']));
    summaryFields.memberPaymentRate.textContent = formatRate(getSummaryValue(summary, ['personal_payment_rate']));
    summaryFields.memberCollected.textContent = formatAmount(getSummaryValue(summary, ['personal_total_collected']));

    summaryFields.totalOrganizations.textContent = formatNumber(getSummaryValue(summary, ['total_organizations']));
    summaryFields.paidOrganizations.textContent = formatNumber(getSummaryValue(summary, ['organization_members']));
    summaryFields.unpaidOrganizations.textContent = formatNumber(getSummaryValue(summary, ['organization_pending']));
    summaryFields.organizationPaymentRate.textContent = formatRate(getSummaryValue(summary, ['organization_payment_rate']));
    summaryFields.organizationCollected.textContent = formatAmount(getSummaryValue(summary, ['organization_total_collected']));
    const inactiveExistingMembers = getSummaryValue(summary, ['legacy_inactive_members']);
    summaryFields.inactiveExistingMembers.textContent = formatCount(inactiveExistingMembers);
    currentInactiveExistingMembers = inactiveExistingMembers;
    updateTasksPanel();
    if (divisionSummaryRows !== null) renderDivisionSummary(divisionSummaryRows);
  }

  async function loadDashboardSummary() {
    yearSelect.disabled = true;
    summaryMessage.textContent = '대시보드 현황을 불러오고 있습니다.';
    summaryMessage.className = 'mt-4 text-right text-xs text-slate-500';

    try {
      const { data, error } = await window.supabaseClient.rpc(
        'get_admin_dashboard_summary',
        { p_year: Number(yearSelect.value) }
      );

      if (error) throw error;

      const summary = Array.isArray(data) ? data[0] : data;
      if (!summary) throw new Error('관리자 대시보드 통계 결과가 없습니다.');
      renderSummary(summary);
      summaryMessage.textContent = `${yearSelect.value}년 전체 현황입니다.`;
      summaryMessage.className = 'mt-4 text-right text-xs text-slate-500';
    } catch (error) {
      logError('get_admin_dashboard_summary RPC', error);
      resetSummary();
      summaryMessage.textContent = '대시보드 현황을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      summaryMessage.className = 'mt-4 text-right text-xs text-red-600';
    } finally {
      yearSelect.disabled = false;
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
  yearSelect.addEventListener('change', loadDashboardSummary);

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
    await Promise.all([
      loadDashboardSummary(),
      loadDivisionSummary()
    ]);
  } catch (error) {
    logError('관리자 대시보드 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
