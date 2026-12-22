/* 행맨 수업 모형 사이트 – 공통 머리글·바닥글·코드 칸
   각 페이지 <body data-root="../" data-page="lesson5"> 처럼 위치와 메뉴 이름을 적어 둔다. */
(function () {
  const CFG = window.HM_CONFIG;
  const root = document.body.dataset.root || '';
  const page = document.body.dataset.page || '';

  // ---- 주소 만들기 (한글 파일 이름은 encodeURI로 주소용으로 바꾼다)
  const enc = (p) => p.split('/').map(encodeURIComponent).join('/');
  window.HM_URL = {
    blob: (p) => `https://github.com/${CFG.repo}/blob/${CFG.branch}/${enc(p)}`,
    raw: (p) => `https://raw.githubusercontent.com/${CFG.repo}/${CFG.branch}/${enc(p)}`,
    colab: (p) => `https://colab.research.google.com/github/${CFG.repo}/blob/${CFG.branch}/${enc(p)}`,
    zip: () => `https://github.com/${CFG.repo}/archive/refs/heads/${CFG.branch}.zip`,
    repo: () => `https://github.com/${CFG.repo}`,
    local: (p) => root + enc(p),   // 같은 사이트 안의 파일 (내려받기용)
  };

  // ---- 머리글
  const menu = [
    ['home', '홈', 'index.html'],
    ['training', '연수 안내', 'site/training.html'],
    ['steps', '단계별 실습', 'site/steps.html'],
    ['lesson5', '5차시', 'site/lesson5.html'],
    ['lesson6', '6차시', 'site/lesson6.html'],
    ['lesson7', '7차시', 'site/lesson7.html'],
    ['extra', '심화', 'site/extra.html'],
    ['playground', '코드 실험실', 'site/playground.html'],
    ['quiz', '퀴즈', 'site/quiz.html'],
    ['downloads', '자료실', 'site/downloads.html'],
    ['board', '소통 게시판', 'site/board.html'],
  ];
  const header = document.createElement('header');
  header.className = 'top';
  header.innerHTML = `<div class="wrap">
      <a class="brand" href="${root}index.html"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 21V11" stroke="#2E9E5E" stroke-width="2.6"/><g fill="#F0548C"><circle cx="16" cy="4.6" r="3.4"/><circle cx="20.4" cy="9" r="3.4"/><circle cx="16" cy="13.2" r="3.4"/><circle cx="11.6" cy="9" r="3.4"/></g><circle cx="16" cy="9" r="2.7" fill="#FFD23F"/><path d="M7 19H25V23H23.5L22.4 31H9.6L8.5 23H7Z" fill="#3F7CE3"/></svg>행맨으로 배우는 알고리즘</a>
      <button class="menu-btn" type="button" aria-expanded="false">메뉴</button>
      <nav class="nav" aria-label="주 메뉴">${menu.map(([k, t, h]) => `<a href="${root}${h}" ${k === page ? 'class="on" aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
      <button class="theme-btn" type="button" aria-label="밝은 화면과 어두운 화면 바꾸기" title="밝은 화면/어두운 화면"><svg class="moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z"/></svg><svg class="sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg></button>
    </div>`;
  document.body.prepend(header);
  const btn = header.querySelector('.menu-btn'), nav = header.querySelector('.nav');
  btn.addEventListener('click', () => { nav.classList.toggle('open'); btn.setAttribute('aria-expanded', nav.classList.contains('open')); });

  // ---- 밝은/어두운 화면 (처음 값은 각 페이지 head의 짧은 스크립트가 정한다)
  header.querySelector('.theme-btn').addEventListener('click', () => {
    const el = document.documentElement;
    el.dataset.theme = el.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('hm-theme', el.dataset.theme); } catch (_) { /* 저장이 막힌 브라우저 */ }
  });

  // ---- 바닥글 (저자 연락처)
  const footer = document.createElement('footer');
  footer.className = 'foot';
  footer.innerHTML = `<div class="wrap">
      <div>김동균(nabilera1@naver.com)<br><a href="https://teacher.wikidocs.net/">teacher.wikidocs.net</a></div>
      <div class="foot-links"><a href="${HM_URL.repo()}">깃허브 저장소</a><a href="${HM_URL.zip()}">전체 자료 내려받기(zip)</a></div>
    </div>`;
  document.body.append(footer);

  // ---- data-link 속성으로 링크 채우기: <a data-blob="source/x.py"> 등
  document.querySelectorAll('[data-blob],[data-raw],[data-colab],[data-zip],[data-repo],[data-local]').forEach((a) => {
    const d = a.dataset;
    if (d.blob) a.href = HM_URL.blob(d.blob);
    else if (d.raw) a.href = HM_URL.raw(d.raw);
    else if (d.colab) a.href = HM_URL.colab(d.colab);
    else if ('zip' in d) a.href = HM_URL.zip();
    else if ('repo' in d) a.href = HM_URL.repo();
    else if (d.local) { a.href = HM_URL.local(d.local); a.setAttribute('download', d.local.split('/').pop()); }
    if (!d.local && !a.target) { a.target = '_blank'; a.rel = 'noopener'; }
  });

  // ---- 읽기 전용 코드 색칠 (highlight.js가 있으면)
  window.HM_highlight = function (scope) {
    if (window.hljs) (scope || document).querySelectorAll('pre.static-code code').forEach((el) => { if (!el.dataset.hl) { hljs.highlightElement(el); el.dataset.hl = 1; } });
  };
  window.addEventListener('load', () => HM_highlight());

  // ---- 실행 가능한 코드 칸 만들기
  // <div class="cell" data-title="제목" data-file="source/파일.py"><textarea>코드</textarea></div>
  window.HM_makeCell = function (div) {
    if (div.dataset.ready) return;
    div.dataset.ready = 1;
    let ta = div.querySelector('textarea');
    if (!ta) { ta = document.createElement('textarea'); div.append(ta); }
    if (div.dataset.file && window.HM_SOURCES) ta.value = HM_SOURCES[div.dataset.file] || '# 파일을 찾지 못했습니다: ' + div.dataset.file;
    ta.value = ta.value.replace(/^\n/, '').replace(/\s+$/, '') + '\n';
    ta.spellcheck = false;
    ta.setAttribute('autocapitalize', 'off');
    ta.setAttribute('aria-label', (div.dataset.title || '코드') + ' 편집 칸');
    const original = ta.value;
    const head = document.createElement('div');
    head.className = 'cell-head';
    head.innerHTML = `<span class="cell-title">${div.dataset.title || '직접 실행해 보기'}</span>
      <button class="btn small run" type="button">실행</button>
      <button class="btn small ghost stop" type="button" disabled>멈춤</button>
      <button class="btn small ghost reset" type="button">처음 코드로</button>
      <button class="btn small ghost copy" type="button">복사</button>`;
    div.prepend(head);
    const out = document.createElement('div');
    out.className = 'console';
    out.setAttribute('aria-live', 'polite');
    div.append(out);
    if (!('nofoot' in div.dataset)) {
      const foot = document.createElement('div');
      foot.className = 'cell-foot';
      foot.textContent = div.dataset.note || '코드를 고쳐서 다시 실행해 보세요. 실행: Ctrl+Enter · 입력을 묻는 줄이 나오면 아래 입력 칸에 쓰고 Enter';
      div.append(foot);
    }
    // 높이 자동 맞춤
    const maxH = 'full' in div.dataset ? 100000 : 620;   // data-full 이면 전체 코드를 펼쳐서 보여 준다
    const fit = () => { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 4, maxH) + 'px'; };
    ta.addEventListener('input', fit);
    requestAnimationFrame(fit);
    // Tab = 공백 4칸, Ctrl+Enter = 실행
    ta.addEventListener('keydown', (e) => {
      if (e.key === 'Tab') {
        e.preventDefault();
        const s = ta.selectionStart, en = ta.selectionEnd;
        ta.setRangeText('    ', s, en, 'end');
      } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault(); run();
      }
    });
    const runBtn = head.querySelector('.run'), stopBtn = head.querySelector('.stop');
    async function run() {
      runBtn.disabled = true; stopBtn.disabled = false;
      await HM_PY.run(ta.value, out, div.dataset.path || (div.dataset.file ? '/hm/' + div.dataset.file : '/hm/source/내코드.py'));
      runBtn.disabled = false; stopBtn.disabled = true;
    }
    runBtn.addEventListener('click', run);
    stopBtn.addEventListener('click', () => HM_PY.stop());
    head.querySelector('.reset').addEventListener('click', () => { ta.value = original; fit(); });
    head.querySelector('.copy').addEventListener('click', async (e) => {
      try { await navigator.clipboard.writeText(ta.value); e.target.textContent = '복사됨'; } catch (_) { ta.select(); document.execCommand('copy'); e.target.textContent = '복사됨'; }
      setTimeout(() => (e.target.textContent = '복사'), 1500);
    });
    div.HM = { textarea: ta, run, fit, setCode: (c) => { ta.value = c; fit(); } };
  };
  document.querySelectorAll('.cell').forEach(HM_makeCell);
  // 코드 칸 높이가 정해진 뒤 주소의 #위치로 다시 이동 (예: steps.html#appendix)
  if (location.hash) requestAnimationFrame(() => requestAnimationFrame(() => {
    const t = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (t) t.scrollIntoView();
  }));
})();
