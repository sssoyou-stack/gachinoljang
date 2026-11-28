// 가치놀장 협동조합 — 공통 스크립트
document.documentElement.classList.add('js');

// 모바일 메뉴 열기/닫기
const header = document.querySelector('.site-header');
const toggle = document.querySelector('.nav-toggle');

if (header && toggle) {
  toggle.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && header.classList.contains('nav-open')) {
      header.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', '메뉴 열기');
      toggle.focus();
    }
  });
}

// 캐릭터 가치까치: 화면에 보이면 등장, 마우스를 올리거나 누르면 폴짝
const kkachis = document.querySelectorAll('.kkachi');

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35 });
  kkachis.forEach((el) => io.observe(el));
} else {
  kkachis.forEach((el) => el.classList.add('is-in'));
}

kkachis.forEach((el) => {
  const poke = () => {
    el.classList.remove('is-poke');
    void el.offsetWidth; // 애니메이션 다시 시작
    el.classList.add('is-poke');
  };
  el.addEventListener('click', poke);
  el.addEventListener('mouseenter', poke);
  el.addEventListener('animationend', (e) => {
    if (e.animationName === 'kk-jump') el.classList.remove('is-poke');
  });
});

// 푸터 연도
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
