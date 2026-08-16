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

  function resetSummary() {
    Object.values(summaryFields).forEach(function(element) {
      element.textContent = '-';
    });
    updateTasksPanel(null);
  }

  function updateTasksPanel(value) {
    const count = value == null || value === '' ? null : Number(value);
    const hasValidCount = Number.isFinite(count);
    const hasTasks = hasValidCount && count > 0;

    tasksPanel.className = hasTasks
      ? 'mt-8 rounded-xl border border-amber-200 bg-amber-50 p-6 shadow-sm'
      : 'mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm';
    inactiveTask.classList.toggle('hidden', !hasTasks);
    noTasksMessage.classList.toggle('hidden', hasTasks);
    noTasksMessage.textContent = hasValidCount
      ? '현재 처리할 업무가 없습니다.'
      : '처리 업무 현황을 확인할 수 없습니다.';
  }

  function renderSummary(summary) {
    summaryFields.totalMembers.textContent = formatCount(getSummaryValue(summary, ['total_members']));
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
    updateTasksPanel(inactiveExistingMembers);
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
    await loadDashboardSummary();
  } catch (error) {
    logError('관리자 대시보드 접근 확인', error);
    loadingView.classList.add('hidden');
    deniedView.classList.remove('hidden');
    deniedView.classList.add('flex');
  }
});
