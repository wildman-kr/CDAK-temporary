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

  function showError(message, showLoginLink) {
    const loading = document.getElementById('notice-detail-loading');
    const content = document.getElementById('notice-detail-content');
    const error = document.getElementById('notice-detail-error');
    const login = document.getElementById('notice-detail-login');
    if (loading) loading.classList.add('hidden');
    if (content) content.classList.add('hidden');
    if (error) {
      error.textContent = message;
      error.classList.remove('hidden');
    }
    if (login) login.classList.toggle('hidden', !showLoginLink);
  }

  function renderNotice(notice) {
    const loading = document.getElementById('notice-detail-loading');
    const content = document.getElementById('notice-detail-content');
    if (loading) loading.classList.add('hidden');
    if (!content) return;

    const pinned = document.getElementById('notice-detail-pinned');
    const title = document.getElementById('notice-detail-title');
    const visibility = document.getElementById('notice-detail-visibility');
    const publishedAt = document.getElementById('notice-detail-published-at');
    const author = document.getElementById('notice-detail-author');
    const body = document.getElementById('notice-detail-body');

    if (pinned) pinned.classList.toggle('hidden', notice.is_pinned !== true);
    if (title) title.textContent = notice.title || '제목 없음';
    if (visibility) visibility.textContent = visibilityLabels[notice.visibility] || '-';
    if (publishedAt) publishedAt.textContent = formatDate(notice.published_at);
    if (author) author.textContent = notice.author_name || '관리자';
    if (body) body.textContent = notice.content || '';
    content.classList.remove('hidden');
  }

  async function loadNoticeDetail() {
    const rawId = new URLSearchParams(window.location.search).get('id');
    if (!rawId || !/^\d+$/.test(rawId) || !Number.isSafeInteger(Number(rawId)) || Number(rawId) < 1) {
      showError('잘못된 공지사항 주소입니다.', false);
      return;
    }

    const { data, error } = await window.supabaseClient.rpc('get_published_notice_detail', {
      p_notice_id: Number(rawId)
    });

    if (error) {
      const isNotFound = /Published notice not found/i.test(error.message || '');
      showError(
        isNotFound ? '공지를 찾을 수 없거나 열람 권한이 없습니다.' : '공지사항을 불러오는 중 오류가 발생했습니다.',
        isNotFound
      );
      return;
    }

    const notice = Array.isArray(data) ? data[0] : data;
    if (!notice) {
      showError('공지를 찾을 수 없거나 열람 권한이 없습니다.', true);
      return;
    }
    renderNotice(notice);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!window.supabaseClient) {
      showError('공지사항을 불러오는 중 오류가 발생했습니다.', false);
      return;
    }
    loadNoticeDetail().catch(function () {
      showError('공지사항을 불러오는 중 오류가 발생했습니다.', false);
    });
  });
}());
