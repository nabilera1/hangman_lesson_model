/* 퀴즈 화면 – data/quiz.js 의 문제를 보여 주고 채점·풀이를 보여 준다.
   주소 예: quiz.html?set=lesson6 */
(function () {
  const sets = window.HM_QUIZ || [];
  const tabs = document.getElementById('quiz-tabs');
  const area = document.getElementById('quiz-area');
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const L = ['①', '②', '③', '④', '⑤', '⑥'];

  function shuffle(n) {                    // 보기 순서를 섞는다 (정답이 늘 같은 자리에 있지 않게)
    const idx = [...Array(n).keys()];
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return idx;
  }

  tabs.innerHTML = sets.map((s) => `<button type="button" data-id="${s.id}">${esc(s.who)} · ${esc(s.title)} <small>(${s.questions.length})</small></button>`).join('');
  tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) show(b.dataset.id, true); });

  function show(id, push, only) {
    const set = sets.find((s) => s.id === id) || sets[0];
    tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.id === set.id));
    if (push) history.replaceState(null, '', '?set=' + set.id);
    const list = only ? set.questions.map((q, i) => [q, i]).filter(([, i]) => only.includes(i)) : set.questions.map((q, i) => [q, i]);
    const state = { total: list.length, done: 0, right: 0, wrong: [] };

    area.innerHTML = `<p class="lead">${esc(set.desc)}${only ? ' – 틀린 문제만 다시 풀기' : ''}</p>
      <div class="scorebar"><b class="sc-text">0 / ${list.length} 문항 풀이</b><div class="meter"><b></b></div><span class="sc-right">정답 0</span></div>
      <div class="qs"></div>
      <div class="summary"></div>`;
    const qs = area.querySelector('.qs');

    list.forEach(([q, qi], n) => {
      const order = shuffle(q.opts.length);
      const card = document.createElement('section');
      card.className = 'q';
      card.id = 'q' + (qi + 1);
      card.innerHTML = `<div class="q-num">문제 ${qi + 1}</div>
        <div class="q-text">${esc(q.q)}</div>
        ${q.code ? `<pre class="static-code"><code class="language-python">${esc(q.code)}</code></pre>` : ''}
        <div class="opts">${order.map((o, k) => `<button type="button" class="opt" data-o="${o}"><span class="mark">${L[k]}</span><span>${esc(q.opts[o])}</span></button>`).join('')}</div>
        <div class="explain"><div class="verdict"></div>${q.exp}</div>`;
      qs.append(card);
      card.querySelector('.opts').addEventListener('click', (e) => {
        const b = e.target.closest('.opt');
        if (!b || card.dataset.done) return;
        card.dataset.done = 1;
        const pick = +b.dataset.o, ok = pick === q.a;
        card.querySelectorAll('.opt').forEach((x) => {
          x.disabled = true;
          if (+x.dataset.o === q.a) x.classList.add('right');
        });
        if (!ok) b.classList.add('wrong');
        const ex = card.querySelector('.explain');
        const v = ex.querySelector('.verdict');
        v.className = 'verdict ' + (ok ? 'ok' : 'no');
        v.textContent = ok ? '정답입니다.' : '아쉬워요. 초록색 보기가 정답입니다. 풀이를 읽어 보세요.';
        if (q.run && !ex.querySelector('.cell')) {
          const cell = document.createElement('div');
          cell.className = 'cell';
          cell.dataset.title = '코드로 직접 확인하기';
          const ta = document.createElement('textarea');
          ta.value = q.run;
          cell.append(ta);
          ex.append(cell);
          HM_makeCell(cell);
        }
        ex.classList.add('show');
        HM_highlight(card);
        state.done++; if (ok) state.right++; else state.wrong.push(qi);
        area.querySelector('.sc-text').textContent = `${state.done} / ${state.total} 문항 풀이`;
        area.querySelector('.sc-right').textContent = `정답 ${state.right}`;
        area.querySelector('.meter b').style.width = (state.done / state.total * 100) + '%';
        if (state.done === state.total) finish();
      });
    });
    HM_highlight(area);

    function finish() {
      const sm = area.querySelector('.summary');
      const pct = Math.round(state.right / state.total * 100);
      const msg = pct === 100 ? '모두 맞혔습니다. 다음 차시로 넘어가도 좋아요.'
        : pct >= 70 ? '잘했습니다. 틀린 문제의 풀이와 코드를 한 번 더 실행해 보세요.'
        : '학습 페이지의 코드 칸을 다시 실행해 보고, 틀린 문제만 다시 풀어 보세요.';
      sm.innerHTML = `<div class="stat">${state.right} / ${state.total}</div><p>${msg}</p>
        ${state.wrong.length ? `<p>틀린 문제: ${state.wrong.map((i) => `<a href="#q${i + 1}" style="color:#B7E0B0">문제 ${i + 1}</a>`).join(', ')}</p>` : ''}
        <div class="btns">${state.wrong.length ? '<button class="btn" type="button" data-act="wrong">틀린 문제만 다시 풀기</button>' : ''}
        <button class="btn ghost" type="button" data-act="all">처음부터 다시 풀기</button></div>`;
      sm.classList.add('show');
      sm.querySelector('[data-act="all"]').onclick = () => { show(set.id); window.scrollTo(0, area.offsetTop - 80); };
      const w = sm.querySelector('[data-act="wrong"]');
      if (w) w.onclick = () => { show(set.id, false, state.wrong.slice()); window.scrollTo(0, area.offsetTop - 80); };
    }
  }

  const want = new URLSearchParams(location.search).get('set');
  show(want || sets[0].id, false);
})();
