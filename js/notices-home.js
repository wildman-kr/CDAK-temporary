(function () {
  function formatDate(value) {
    if (!value) return '-';
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return '-';
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  }

  function createNoticeItem(notice) {
    const row = document.createElement('a');
    row.href = `notice-detail.html?id=${encodeURIComponent(notice.notice_id)}`;
    row.className = 'flex items-center gap-3 px-5 py-4 transition hover:bg-gray-50';

    if (notice.is_pinned === true) {
      const badge = document.createElement('span');
      badge.className = 'shrink-0 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-primary';
      badge.textContent = '중요';
      row.appendChild(badge);
    }

    const title = document.createElement('span');
    title.className = 'min-w-0 flex-1 truncate font-medium text-gray-800';
    title.textContent = notice.title || '제목 없음';
    row.appendChild(title);

    const publishedAt = document.createElement('time');
    publishedAt.className = 'shrink-0 text-sm text-gray-500';
    publishedAt.dateTime = notice.published_at || '';
    publishedAt.textContent = formatDate(notice.published_at);
    row.appendChild(publishedAt);

    return row;
  }

  async function loadHomeNotices() {
    const list = document.getElementById('home-notice-list');
    const message = document.getElementById('home-notice-message');
    if (!list || !message || !window.supabaseClient) return;

    const { data, error } = await window.supabaseClient.rpc('get_published_notices', { p_limit: 5 });
    list.replaceChildren();

    if (error) {
      const item = document.createElement('div');
      item.className = 'px-5 py-10 text-center text-sm text-gray-500';
      item.textContent = '공지사항을 불러오는 중 오류가 발생했습니다.';
      list.appendChild(item);
      return;
    }

    const notices = Array.isArray(data) ? data : [];
    if (notices.length === 0) {
      const item = document.createElement('div');
      item.className = 'px-5 py-10 text-center text-sm text-gray-500';
      item.textContent = '등록된 공지사항이 없습니다.';
      list.appendChild(item);
      return;
    }

    notices.forEach((notice) => list.appendChild(createNoticeItem(notice)));
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadHomeNotices().catch(function () {
      const list = document.getElementById('home-notice-list');
      if (list) {
        list.textContent = '공지사항을 불러오는 중 오류가 발생했습니다.';
        list.className = 'rounded-xl border border-gray-200 bg-white px-5 py-10 text-center text-sm text-gray-500';
      }
    });
  });
}());
