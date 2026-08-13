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
  const memberDetail = document.querySelector('#admin-member-detail');
  const memberDetailClose = document.querySelector('#admin-member-detail-close');
  const memberDetailMessage = document.querySelector('#admin-member-detail-message');
  const memberDetailList = document.querySelector('#admin-member-detail-list');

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

  function renderMemberDetail(member) {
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
  }

  async function loadMemberDetail(profileId) {
    memberDetail.classList.remove('hidden');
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
      renderMemberDetail(member);
    } catch (error) {
      logError('get_admin_member_detail RPC', error);
      memberDetailList.replaceChildren();
      memberDetailList.classList.add('hidden');
      memberDetailMessage.textContent = '회원 상세정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.';
      memberDetailMessage.className = 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700';
    }
  }

  function renderMemberList(rows, totalCount) {
    memberList.replaceChildren();
    memberTotalCount.textContent = String(totalCount);

    rows.forEach(function(member) {
      const row = document.createElement('tr');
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
  }

  async function loadMemberList(searchTerm, offset = 0) {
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
  memberList.addEventListener('click', async function(event) {
    const nameButton = event.target.closest('button[data-profile-id]');
    if (!nameButton) return;
    await loadMemberDetail(nameButton.dataset.profileId);
  });
  memberDetailClose.addEventListener('click', function() {
    memberDetail.classList.add('hidden');
    memberDetailMessage.classList.add('hidden');
    memberDetailList.replaceChildren();
  });
  memberSearchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    await loadMemberList(memberSearchInput.value.trim(), 0);
  });
  memberScopeSelect.addEventListener('change', async function() {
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
