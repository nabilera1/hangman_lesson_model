/* 첫 화면의 '화분 키우기' 미니 게임
   규칙은 game_행맨_3_산출물예시.py 와 같다: 6번 틀리면 끝, 틀릴 때마다 물방울이 하나씩 준다. */
(function () {
  const box = document.getElementById('garden');
  if (!box) return;
  // 산출물 예시의 단어사전과 같은 단어
  const 단어사전 = {
    동물: { tiger: '호랑이', rabbit: '토끼', zebra: '얼룩말', monkey: '원숭이', turtle: '거북', penguin: '펭귄' },
    과일: { apple: '사과', grape: '포도', lemon: '레몬', banana: '바나나', cherry: '체리', orange: '오렌지' },
    정보: { list: '리스트', loop: '반복', input: '입력', python: '파이썬', output: '출력', function: '함수', algorithm: '알고리즘' },
  };
  const 최대틀림 = 6;
  const 목록 = Object.entries(단어사전).flatMap(([주제, 단어들]) => Object.entries(단어들).map(([단어, 뜻]) => ({ 주제, 단어, 뜻 })));
  const drop = '<path d="M8.5 1.5C8.5 1.5 2 9.6 2 14a6.5 6.5 0 0 0 13 0C15 9.6 8.5 1.5 8.5 1.5Z"/>';

  box.innerHTML = `
    <svg class="plant" viewBox="0 0 180 220" aria-hidden="true">
      <path class="stem" fill="none" stroke-width="7" stroke-linecap="round"/>
      <path class="leaf l1" d="M0 0C14 -20 38 -20 48 -8C36 8 14 10 0 0Z"/>
      <path class="leaf l2" d="M0 0C14 -20 38 -20 48 -8C36 8 14 10 0 0Z"/>
      <g class="head"><g class="petals">${[0, 60, 120, 180, 240, 300].map((r) => `<ellipse cx="0" cy="-19" rx="13" ry="18" transform="rotate(${r})"/>`).join('')}</g>
        <circle class="core" r="11"/></g>
      <path d="M44 160H136L126 212Q125 218 119 218H61Q55 218 54 212Z" fill="#2B62C4"/>
      <rect x="37" y="146" width="106" height="22" rx="6" fill="#3F7CE3"/>
    </svg>
    <div class="g-info"><h2>단어를 맞혀 꽃을 피워 보세요</h2><p class="g-hint"></p></div>
    <div class="g-word" role="img"></div>
    <div class="g-drops"><span class="g-d" style="display:flex;gap:4px"></span><output aria-live="polite"></output></div>
    <div class="g-keys" role="group" aria-label="알파벳 고르기">${['qwertyuiop', 'asdfghjkl', 'zxcvbnm'].map((줄) => `<div>${[...줄].map((c) => `<button type="button" data-c="${c}">${c}</button>`).join('')}</div>`).join('')}</div>
    <div class="g-act"><button class="btn small ghost g-tip" type="button">뜻 힌트 보기</button><button class="btn small ghost g-new" type="button">새 단어</button></div>`;
  const $ = (s) => box.querySelector(s);
  let 문제, 맞춘, 틀린, 끝, 힌트;

  // ---- 화분 그리기: 시듦 d (0 = 싱싱, 1 = 완전히 시듦), 꽃 b (0 = 봉오리, 1 = 활짝)
  let 지금 = { d: 0, b: 0 }, raf;
  const mix = (a, b, t) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join()})`;
  function draw({ d, b }) {
    const tip = [90 + 52 * d, 52 + 62 * d], c = [90 - 8 * d, 78 - 30 * d];
    const at = (t) => [0, 1].map((i) => (1 - t) ** 2 * [90, 150][i] + 2 * t * (1 - t) * c[i] + t * t * tip[i]);
    const green = mix([46, 158, 94], [156, 124, 72], d);
    $('.stem').setAttribute('d', `M90 150Q${c} ${tip}`);
    $('.stem').setAttribute('stroke', green);
    const [p, q] = [at(0.28), at(0.5)];
    $('.l1').setAttribute('transform', `translate(${p}) rotate(${-14 + 72 * d})`);
    $('.l2').setAttribute('transform', `translate(${q}) scale(-1 1) rotate(${-14 + 72 * d})`);
    box.querySelectorAll('.leaf').forEach((x) => x.setAttribute('fill', green));
    $('.head').setAttribute('transform', `translate(${tip}) rotate(${105 * d})`);
    $('.petals').setAttribute('transform', `scale(${0.42 + 0.68 * b})`);
    $('.petals').setAttribute('fill', mix([240, 84, 140], [170, 120, 110], d));
    $('.core').setAttribute('fill', '#FFD23F');
    $('.core').setAttribute('r', 11 * b);
  }
  function grow(목표) {
    cancelAnimationFrame(raf);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { 지금 = 목표; return draw(지금); }
    const 처음 = { ...지금 }, t0 = performance.now();
    (function step(t) {
      const x = Math.min(1, Math.max(0, (t - t0) / 550)), e = 1 - (1 - x) ** 3;
      지금 = { d: 처음.d + (목표.d - 처음.d) * e, b: 처음.b + (목표.b - 처음.b) * e };
      draw(지금);
      if (x < 1) raf = requestAnimationFrame(step);
    })(t0);
  }

  // ---- 화면 갱신
  function show(말) {
    const { 단어, 주제, 뜻 } = 문제;
    const w = $('.g-word');
    w.classList.toggle('long', 단어.length > 6);
    w.innerHTML = [...단어].map((c) => (맞춘.includes(c) ? `<span>${c}</span>` : 끝 ? `<span class="miss">${c}</span>` : '<span></span>')).join('');
    w.setAttribute('aria-label', '단어: ' + [...단어].map((c) => (맞춘.includes(c) || 끝 ? c : '빈칸')).join(' '));
    $('.g-hint').textContent = `${주제} 주제, ${단어.length}글자` + (힌트 || 끝 ? `, 뜻은 '${뜻}'` : '');
    const 남은 = 최대틀림 - 틀린.length;
    $('.g-d').innerHTML = Array.from({ length: 최대틀림 }, (_, i) => `<svg viewBox="0 0 17 22" aria-hidden="true" class="${i < 남은 ? '' : 'off'}">${drop}</svg>`).join('');
    $('output').textContent = 말 || `물방울 ${남은}개 남음`;
    box.querySelectorAll('[data-c]').forEach((b) => {
      const c = b.dataset.c, hit = 맞춘.includes(c), no = 틀린.includes(c);
      b.className = hit ? 'hit' : no ? 'no' : '';
      b.disabled = 끝 || hit || no;
    });
    $('.g-tip').disabled = 힌트 || 끝;
    $('.g-new').classList.toggle('ghost', !끝);
    $('.g-new').textContent = 끝 ? '한 판 더 하기' : '새 단어';
  }
  function start() {
    const 이전 = 문제;
    do { 문제 = 목록[Math.floor(Math.random() * 목록.length)]; } while (문제 === 이전);
    맞춘 = []; 틀린 = []; 끝 = false; 힌트 = false;
    grow({ d: 0, b: 0 });
    show();
  }
  function guess(c) {
    if (끝 || 맞춘.includes(c) || 틀린.includes(c)) return;
    (문제.단어.includes(c) ? 맞춘 : 틀린).push(c);
    const 승 = [...문제.단어].every((x) => 맞춘.includes(x)), 패 = 틀린.length >= 최대틀림;
    끝 = 승 || 패;
    grow({ d: 틀린.length / 최대틀림 * (승 ? 0 : 1), b: 승 ? 1 : 0 });
    show(승 ? '꽃이 피었어요!' : 패 ? `물이 다 떨어졌어요. 정답은 ${문제.단어}입니다.` : '');
    if (끝) $('.g-new').focus({ preventScroll: true });
  }
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) guess(b.dataset.c); });
  // 실제 키보드 입력은 게임 안을 누른 뒤에만 받는다 (아래 코드 칸 입력과 섞이지 않게)
  box.tabIndex = -1;
  box.addEventListener('keydown', (e) => { if (/^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) guess(e.key.toLowerCase()); });
  $('.g-tip').addEventListener('click', () => { 힌트 = true; show(); });
  $('.g-new').addEventListener('click', start);
  start();
})();
