(function () {
  const visibilityLabels = {
    public: '전체 공개',
    members: '회원 전용'
  };

  function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  }

  function createNoticeRow(notice) {
    const item = document.createElement('article');
    item.className = 'grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-5';

    const status = document.createElement('div');
    status.className = 'flex items-center gap-2';
    if (notice.is_pinned === true) {
      const badge = document.createElement('span');
      badge.className = 'rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-primary';
      badge.textContent = '중요';
      status.appendChild(badge);
    }
    const visibility = document.createElement('span');
    visibility.className = 'text-xs text-gray-500';
    visibility.textContent = visibilityLabels[notice.visibility] || '-';
    status.appendChild(visibility);
    item.appendChild(status);

    const titleLink = document.createElement('a');
    titleLink.href = `notice-detail.html?id=${encodeURIComponent(notice.notice_id)}`;
    titleLink.className = 'min-w-0 text-base font-semibold text-gray-800 hover:text-primary hover:underline';
    titleLink.textContent = notice.title || '제목 없음';
    item.appendChild(titleLink);

    const meta = document.createElement('div');
    meta.className = 'flex items-center gap-3 text-sm text-gray-500 sm:justify-end';
    const author = document.createElement('span');
    author.textContent = notice.author_name || '관리자';
    const date = document.createElement('time');
    date.dateTime = notice.published_at || '';
    date.textContent = formatDate(notice.published_at);
    meta.append(author, date);
    item.appendChild(meta);

    return item;
  }

  function renderMessage(container, message) {
    container.replaceChildren();
    const item = document.createElement('div');
    item.className = 'px-5 py-14 text-center text-sm text-gray-500';
    item.textContent = message;
    container.appendChild(item);
  }

  async function loadNotices() {
    const list = document.getElementById('notice-list');
    if (!list || !window.supabaseClient) return;

    const { data, error } = await window.supabaseClient.rpc('get_published_notices', { p_limit: 50 });
    if (error) {
      renderMessage(list, '공지사항을 불러오는 중 오류가 발생했습니다.');
      return;
    }

    const notices = Array.isArray(data) ? data : [];
    if (notices.length === 0) {
      renderMessage(list, '등록된 공지사항이 없습니다.');
      return;
    }

    list.replaceChildren();
    notices.forEach((notice) => list.appendChild(createNoticeRow(notice)));
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadNotices().catch(function () {
      const list = document.getElementById('notice-list');
      if (list) renderMessage(list, '공지사항을 불러오는 중 오류가 발생했습니다.');
    });
  });
}());
