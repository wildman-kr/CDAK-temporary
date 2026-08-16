document.addEventListener('DOMContentLoaded', async function() {
  const loadingView = document.querySelector('#dashboard-loading');
  const errorView = document.querySelector('#dashboard-error');
  const errorMessage = document.querySelector('#dashboard-error-message');
  const contentView = document.querySelector('#dashboard-content');
  const logoutButton = document.querySelector('#dashboard-logout-button');
  const MAX_ORGANIZATION_MEMBERS = 5;
  const MAX_INVITE_ROWS = 4;
  const HISTORY_PAGE_SIZE = 5;
  const PHONE_PATTERN = /^01[016789][0-9]{7,8}$/;
  const historyList = document.querySelector('#organization-member-history-list');
  const historyEmpty = document.querySelector('#organization-member-history-empty');
  const historyMoreButton = document.querySelector('#organization-member-history-more');
  let historyDisplayedCount = 0;
  let historyTotalCount = 0;
  let historyLoading = false;
  let historyRequestVersion = 0;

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
        .select('name')
        .eq('id', divisionResult.data.division_id)
        .single();
      if (error) {
        logSupabaseError('divisions', error);
      } else {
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

      if (isRepresentative) {
        await showOrganizationManagement();
      }
    } else if (!organizationMemberResult.error) {
      document.querySelector('#organization-signup-entry-card').classList.remove('hidden');
    }

    loadingView.classList.add('hidden');
    contentView.classList.remove('hidden');
  } catch (error) {
    console.error('회원 대시보드 처리 실패:', error);
    showError('회원정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
  }
});
