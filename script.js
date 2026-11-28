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

// 문의 페이지 빠른 문의: 적은 내용을 정리해 복사하고 카카오톡 상담방을 연다
const inquiry = document.querySelector('#inquiry');

if (inquiry) {
  const status = inquiry.querySelector('.inquiry-status');
  const copyBox = inquiry.querySelector('.inquiry-copy');
  const value = (name) => (inquiry.elements[name].value || '').trim();

  inquiry.addEventListener('submit', (e) => {
    e.preventDefault();

    // 성함·연락처는 꼭 받는다
    const missing = ['name', 'contact'].filter((name) => {
      const empty = !value(name);
      inquiry.elements[name].setAttribute('aria-invalid', String(empty));
      return empty;
    });
    if (missing.length) {
      status.textContent = '성함·소속과 연락처를 적어 주세요.';
      inquiry.elements[missing[0]].focus();
      return;
    }

    const pans = [...inquiry.querySelectorAll('input[name="pan"]:checked')].map((el) => el.value);
    const text = [
      '[가치놀장 홈페이지 문의]',
      '■ 성함·소속: ' + value('name'),
      '■ 연락처: ' + value('contact'),
      '■ 사업 지역: ' + (value('region') || '-'),
      '■ 필요한 판: ' + (pans.join(', ') || '-'),
      '■ 희망 일정: ' + (value('schedule') || '-'),
      '■ 예산·재원: ' + (value('budget') || '-'),
      '■ 하고 싶은 이야기: ' + (value('message') || '-'),
    ].join('\n');

    // 복사 실패에 대비해 내용을 보여 주고 직접 복사할 수 있게 둔다
    copyBox.value = text;
    copyBox.hidden = false;
    copyBox.select();
    copyBox.setSelectionRange(0, text.length);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch (err) { copied = false; }
    if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});

    const kakao = inquiry.dataset.kakao;
    if (!kakao) {
      status.textContent = '카카오톡 상담방을 준비하고 있어요. 아래 내용을 복사해 두셨다가 연락처로 보내 주세요.';
      return;
    }
    status.textContent = copied
      ? '문의 내용이 복사됐어요! 열린 카카오톡 상담방에 붙여넣기 해 주세요.'
      : '카카오톡 상담방이 열려요. 아래 내용을 길게 눌러 복사한 뒤 붙여넣기 해 주세요.';
    const win = window.open(kakao, '_blank'); // 'noopener'를 주면 항상 null이 돌아와 판단이 안 된다
    if (win) win.opener = null;
    else location.href = kakao;
  });

  // 다시 적기 시작하면 빨간 표시를 지운다
  inquiry.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true' && e.target.value.trim()) {
      e.target.setAttribute('aria-invalid', 'false');
    }
  });
}

// 푸터 연도
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = new Date().getFullYear();
});
