document.addEventListener('DOMContentLoaded', async function() {
  const MAX_ORGANIZATION_MEMBERS = 5;
  const MAX_INVITE_ROWS = 4;
  const PHONE_PATTERN = /^01[016789][0-9]{7,8}$/;

  const loadingView = document.querySelector('#invite-page-loading');
  const deniedView = document.querySelector('#invite-page-denied');
  const deniedMessage = document.querySelector('#invite-page-denied-message');
  const contentView = document.querySelector('#invite-page-content');
  const form = document.querySelector('#organization-member-invite-form');
  const rowsBody = document.querySelector('#invite-rows');
  const addRowButton = document.querySelector('#add-invite-row');
  const submitButton = document.querySelector('#send-invites');
  const formMessage = document.querySelector('#invite-form-message');
  const activeMemberCount = document.querySelector('#active-member-count');
  const pendingInviteCount = document.querySelector('#pending-invite-count');
  const remainingInviteCount = document.querySelector('#remaining-invite-count');
  const resultsView = document.querySelector('#invite-results');
  const resultList = document.querySelector('#invite-result-list');
  const copyMessage = document.querySelector('#copy-message');
  let organizationId = null;

  let availableInviteCount = 0;
  let rowSequence = 0;
  let isSubmitting = false;

  function denyAccess(text) {
    loadingView.classList.add('hidden');
    contentView.classList.add('hidden');
    deniedMessage.textContent = text;
    deniedView.classList.remove('hidden');
  }

  function showFormMessage(text, type) {
    formMessage.textContent = text;
    formMessage.className = type === 'error'
      ? 'mt-5 rounded-lg bg-red-50 p-4 text-sm text-red-700'
      : 'mt-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-900';
  }

  function hideFormMessage() {
    formMessage.classList.add('hidden');
  }

  function buildInviteUrl(token) {
    const tokenText = String(token || '');
    if (/^https?:\/\//i.test(tokenText)) {
      return tokenText;
    }

    const url = new URL('organization-invite.html', window.location.href);
    url.searchParams.set('token', tokenText);
    return url.href;
  }

  function extractInviteToken(result) {
    if (typeof result === 'string') {
      return result;
    }

    return result && (result.invite_token || result.token || result.invitation_token);
  }

  function updateControls() {
    const rowCount = rowsBody.querySelectorAll('.invite-row').length;
    const rowLimit = Math.min(MAX_INVITE_ROWS, availableInviteCount);
    addRowButton.disabled = isSubmitting || rowCount >= rowLimit;
    submitButton.disabled = isSubmitting || rowCount === 0 || availableInviteCount === 0;
  }

  function setRowStatus(row, text, type) {
    const status = row.querySelector('.row-status');
    status.textContent = text;
    status.className = type === 'success'
      ? 'row-status mt-2 block text-xs font-medium text-green-700'
      : 'row-status mt-2 block text-xs font-medium text-red-700';
  }

  function createInviteRow() {
    const rowCount = rowsBody.querySelectorAll('.invite-row').length;
    if (rowCount >= Math.min(MAX_INVITE_ROWS, availableInviteCount)) {
      return;
    }

    rowSequence += 1;
    const row = document.createElement('tr');
    row.className = 'invite-row align-top';
    row.dataset.rowId = String(rowSequence);
    row.innerHTML = `
      <td class="px-3 py-4">
        <label class="sr-only" for="invite-name-${rowSequence}">이름</label>
        <input id="invite-name-${rowSequence}" data-field="name" type="text" autocomplete="name" required maxlength="100" class="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100" placeholder="이름">
      </td>
      <td class="px-3 py-4">
        <label class="sr-only" for="invite-phone-${rowSequence}">휴대폰</label>
        <input id="invite-phone-${rowSequence}" data-field="phone" type="tel" autocomplete="tel" inputmode="numeric" maxlength="11" pattern="01[016789][0-9]{7,8}" required class="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100" placeholder="01012345678">
      </td>
      <td class="px-3 py-4">
        <label class="sr-only" for="invite-email-${rowSequence}">이메일</label>
        <input id="invite-email-${rowSequence}" data-field="email" type="email" autocomplete="email" required maxlength="254" class="w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none transition focus:border-[#0066CC] focus:ring-2 focus:ring-blue-100" placeholder="member@example.com">
      </td>
      <td class="px-3 py-4">
        <button type="button" class="remove-invite-row inline-flex items-center rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-600 transition hover:border-red-300 hover:bg-red-50 hover:text-red-700">
          <i class="ri-delete-bin-line mr-1" aria-hidden="true"></i>삭제
        </button>
        <span class="row-status hidden" aria-live="polite"></span>
      </td>
    `;

    const phoneInput = row.querySelector('[data-field="phone"]');
    phoneInput.addEventListener('input', function() {
      phoneInput.value = phoneInput.value.replace(/\D/g, '');
    });

    row.querySelector('.remove-invite-row').addEventListener('click', function() {
      if (isSubmitting) {
        return;
      }
      row.remove();
      hideFormMessage();
      updateControls();
    });

    rowsBody.appendChild(row);
    updateControls();
  }

  function collectInvites() {
    const rows = Array.from(rowsBody.querySelectorAll('.invite-row'));
    const invites = [];
    const emails = new Set();

    for (const row of rows) {
      const nameInput = row.querySelector('[data-field="name"]');
      const phoneInput = row.querySelector('[data-field="phone"]');
      const emailInput = row.querySelector('[data-field="email"]');
      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput.value.trim().toLowerCase();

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
      invites.push({ row, name, phone, email });
    }

    return invites;
  }

  function setFormDisabled(disabled) {
    isSubmitting = disabled;
    rowsBody.querySelectorAll('input, button').forEach(function(element) {
      element.disabled = disabled;
    });
    submitButton.textContent = disabled ? '초대 생성 중...' : '입력한 회원 모두 초대';
    updateControls();
  }

  function renderInviteResults(results) {
    resultList.innerHTML = '';

    results.forEach(function(result) {
      const token = extractInviteToken(result);
      if (!token) {
        return;
      }

      const inviteUrl = buildInviteUrl(token);
      const item = document.createElement('div');
      item.className = 'flex flex-col gap-2 rounded-lg bg-white p-3 sm:flex-row sm:items-center';

      const label = document.createElement('span');
      label.className = 'shrink-0 text-sm font-medium text-gray-700 sm:w-24';
      label.textContent = result.name || result.email || '초대 회원';

      const input = document.createElement('input');
      input.type = 'text';
      input.readOnly = true;
      input.value = inviteUrl;
      input.className = 'min-w-0 flex-1 rounded-lg border border-blue-200 bg-white px-3 py-2 text-sm text-gray-700';

      const copyButton = document.createElement('button');
      copyButton.type = 'button';
      copyButton.className = 'rounded-lg border border-[#0066CC] px-4 py-2 text-sm font-semibold text-[#0066CC] transition hover:bg-blue-50';
      copyButton.textContent = '복사';
      copyButton.addEventListener('click', async function() {
        try {
          await navigator.clipboard.writeText(inviteUrl);
          copyMessage.textContent = `${label.textContent}님의 초대 링크를 복사했습니다.`;
        } catch (error) {
          input.select();
          copyMessage.textContent = '링크를 선택했습니다. 직접 복사해 주세요.';
        }
        copyMessage.classList.remove('hidden');
      });

      item.append(label, input, copyButton);
      resultList.appendChild(item);
    });

    resultsView.classList.toggle('hidden', resultList.children.length === 0);
  }

  function logRpcError(functionName, error) {
    console.error(`${functionName} RPC 실패:`, {
      message: error.message,
      code: error.code,
      details: error.details
    });
  }

  const { data: sessionData, error: sessionError } = await window.supabaseClient.auth.getSession();
  if (sessionError || !sessionData.session) {
    const returnTo = encodeURIComponent(window.location.href);
    window.location.replace(`login.html?returnTo=${returnTo}`);
    return;
  }

  const { data: profile, error: profileError } = await window.supabaseClient
    .from('profiles')
    .select('id')
    .eq('auth_user_id', sessionData.session.user.id)
    .single();

  if (profileError || !profile) {
    console.error('기관대표 프로필 조회 실패:', profileError);
    denyAccess('회원정보를 확인할 수 없습니다.');
    return;
  }

  const { data: membership, error: membershipError } = await window.supabaseClient
    .from('organization_members')
    .select('organization_id')
    .eq('profile_id', profile.id)
    .eq('role', 'representative')
    .is('ended_at', null)
    .maybeSingle();

  if (membershipError || !membership || !membership.organization_id) {
    if (membershipError) {
      console.error('기관대표 권한 조회 실패:', membershipError);
    }
    denyAccess('기관대표만 기관소속회원을 초대할 수 있습니다.');
    return;
  }

  organizationId = membership.organization_id;

  const [membersResult, pendingResult] = await Promise.all([
    window.supabaseClient.rpc('get_my_organization_members'),
    window.supabaseClient.rpc('get_my_organization_invites')
  ]);

  if (membersResult.error) {
    logRpcError('get_my_organization_members', membersResult.error);
    denyAccess('현재 기관 소속 인원을 확인할 수 없습니다.');
    return;
  }

  if (pendingResult.error) {
    logRpcError('get_my_organization_invites', pendingResult.error);
    denyAccess('현재 대기 중인 초대를 확인할 수 없습니다.');
    return;
  }

  const activeCount = Array.isArray(membersResult.data) ? membersResult.data.length : 0;
  const now = Date.now();
  const pendingCount = Array.isArray(pendingResult.data)
    ? pendingResult.data.filter(function(invite) {
      const expiresAt = Date.parse(invite.expires_at);
      return invite.status === 'pending'
        && invite.accepted_at == null
        && Number.isFinite(expiresAt)
        && expiresAt > now;
    }).length
    : 0;
  availableInviteCount = Math.max(0, MAX_ORGANIZATION_MEMBERS - activeCount - pendingCount);

  activeMemberCount.textContent = String(activeCount);
  pendingInviteCount.textContent = String(pendingCount);
  remainingInviteCount.textContent = String(availableInviteCount);
  loadingView.classList.add('hidden');
  contentView.classList.remove('hidden');

  if (availableInviteCount > 0) {
    createInviteRow();
  } else {
    showFormMessage('활성 소속회원과 대기 중인 초대를 포함해 기관 정원 5명이 모두 찼습니다.', 'error');
  }

  addRowButton.addEventListener('click', createInviteRow);

  form.addEventListener('submit', async function(event) {
    event.preventDefault();
    hideFormMessage();
    resultsView.classList.add('hidden');
    copyMessage.classList.add('hidden');

    const invites = collectInvites();
    if (!invites || invites.length === 0) {
      showFormMessage('초대할 회원 정보를 한 명 이상 입력해 주세요.', 'error');
      return;
    }

    if (invites.length > availableInviteCount) {
      showFormMessage(`현재 추가로 초대할 수 있는 인원은 ${availableInviteCount}명입니다.`, 'error');
      return;
    }

    setFormDisabled(true);

    try {
      let rpcName;
      let rpcArguments;

      if (invites.length === 1) {
        rpcName = 'create_organization_member_invite';
        rpcArguments = {
          p_name: invites[0].name,
          p_phone: invites[0].phone,
          p_email: invites[0].email
        };
      } else {
        rpcName = 'create_organization_member_invites_bulk';
        rpcArguments = {
          p_invites: invites.map(function(invite) {
            return {
              name: invite.name,
              phone: invite.phone,
              email: invite.email
            };
          })
        };
      }

      const { data, error } = await window.supabaseClient.rpc(rpcName, rpcArguments);
      if (error) {
        logRpcError(rpcName, error);
        throw error;
      }

      const rawResults = Array.isArray(data) ? data : [data];
      const results = invites.map(function(invite, index) {
        const matched = rawResults.find(function(result) {
          return result && typeof result === 'object'
            && String(result.email || '').toLowerCase() === invite.email;
        });
        const result = matched || rawResults[index];
        setRowStatus(invite.row, '초대 생성 완료', 'success');
        return typeof result === 'object' && result !== null
          ? result
          : { invite_token: result, name: invite.name, email: invite.email };
      });

      rowsBody.querySelectorAll('input, .remove-invite-row').forEach(function(element) {
        element.disabled = true;
      });
      availableInviteCount = Math.max(0, availableInviteCount - invites.length);
      pendingInviteCount.textContent = String(pendingCount + invites.length);
      remainingInviteCount.textContent = String(availableInviteCount);
      renderInviteResults(results);
      showFormMessage(`${invites.length}명의 초대가 생성되었습니다. 자동 이메일은 발송되지 않습니다.`, 'success');
    } catch (error) {
      showFormMessage(error.message
        ? `초대 생성에 실패했습니다: ${error.message}`
        : '초대 생성 중 문제가 발생했습니다. 잠시 후 다시 시도해 주세요.', 'error');
      setFormDisabled(false);
      return;
    }

    isSubmitting = false;
    submitButton.textContent = '입력한 회원 모두 초대';
    submitButton.disabled = true;
    addRowButton.disabled = true;
  });
});
