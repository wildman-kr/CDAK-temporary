tailwind.config = {
  theme: {
    extend: {
      colors: {
        primary: '#0066CC',
        secondary: '#4A90E2'
      },
      borderRadius: {
        'none': '0px',
        'sm': '4px',
        DEFAULT: '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
        '3xl': '32px',
        'full': '9999px',
        'button': '8px'
      }
    }
  }
};

document.addEventListener('DOMContentLoaded', function() {
  const header = document.querySelector('header');
  const mobileMenuButton = document.querySelector('button.md\\:hidden');
  const nav = document.querySelector('nav');
  const authLink = document.querySelector('#home-auth-link');
  const signupButton = document.querySelector('#home-signup-button');

  function updateAuthMenu(session) {
    if (!authLink) {
      return;
    }

    if (session) {
      authLink.innerHTML = '<i class="ri-user-line text-base" aria-hidden="true"></i><span>My CDAK</span>';
      authLink.href = 'member-dashboard.html';
      authLink.className = 'invisible inline-flex h-9 items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3.5 text-sm font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-50';
      if (signupButton) {
        signupButton.classList.add('hidden');
      }
    } else {
      authLink.textContent = '로그인';
      authLink.href = 'login.html';
      authLink.className = 'invisible text-gray-600 hover:text-primary';
      if (signupButton) {
        signupButton.classList.remove('hidden');
      }
    }

    authLink.classList.remove('invisible');
    if (signupButton) {
      signupButton.classList.remove('invisible');
    }
  }

  if (window.supabaseClient) {
    window.supabaseClient.auth.getSession().then(function(result) {
      if (result.error) {
        console.error('홈 로그인 상태 확인 실패:', result.error);
      }
      updateAuthMenu(result.data && result.data.session);
    }).catch(function(error) {
      console.error('홈 로그인 상태 확인 실패:', error);
      updateAuthMenu(null);
    });

    window.supabaseClient.auth.onAuthStateChange(function(event, session) {
      updateAuthMenu(session);
    });
  } else {
    updateAuthMenu(null);
  }

  // 스크롤 시 헤더 그림자
  window.addEventListener('scroll', () => {
    if (window.scrollY > 0) {
      header.classList.add('shadow');
    } else {
      header.classList.remove('shadow');
    }
  });

  // 모바일 메뉴 토글 (안전하게 체크)
  if (mobileMenuButton && nav) {
    mobileMenuButton.addEventListener('click', () => {
      nav.classList.toggle('hidden');
    });
  }

  // 스무스 스크롤 (#만 있는 링크 제외)
  document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth'
        });
      }
    });
  });

  // form 이 있을 때만 submit 핸들러 등록
  const form = document.querySelector('form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      const formData = new FormData(form);
      console.log('Form submitted:', Object.fromEntries(formData));
      form.reset();
    });
  }
});
