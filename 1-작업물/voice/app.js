/* 말로 만드는 결과표 — 상태 · 기록 · 패널 조립(FLIP) · 음성 */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clone = o => JSON.parse(JSON.stringify(o));
const now = () => { const d = new Date(); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`; };
const DEC = {};      // 면접관이 직접 확정한 판정 (기록 되돌리기와 따로 남아요)
const RECAPS = [];
let S = { panels: [], ctx: { person: null, comp: null, compare: null } };
let H = [{ id: 0, text: '', label: '빈 작업대', diff: [], state: clone(S), at: now() }];
let cur = 0, pid = 1, hid = 1;

const CHIPS = ['윤태오 결과표 열어 줘', '윤태오 협업 근거만 모아 줘', '2차에서 물어볼 질문 뽑아 줘', '48명 중 분석력 상위 5명 비교해 줘', '최종 3명 비교해 줘', '경영진 리캡용으로 저장해 줘'];
const EXTRA = ['영상 빼 줘', '비교 크게 해 줘', '질문을 맨 앞으로', '방금 거 되돌려 줘', '윤태오 통과시켜 줘'];

/* ── 동작 ── */
const mk = (type, a, src) => ({ id: 'p' + (pid++), type, a, src, big: false });
const find = type => S.panels.find(p => p.type === type);
function upsert(type, a, src, list) {
  const old = S.panels.find(p => p.type === type);
  if (old) return { ...old, a, src };
  return mk(type, a, src);
}
function apply(cmd, src) {
  const st = clone(S); S = st; const ps = st.panels, ctx = st.ctx;
  const keepQ = () => ps.filter(p => p.type === 'questions' || p.type === 'decision' || p.type === 'recap');
  switch (cmd.act) {
    case 'open': {
      ctx.person = cmd.person; ctx.comp = null;
      st.panels = [upsert('profile', { person: cmd.person }, src), upsert('range', { person: cmd.person }, src), upsert('video', { person: cmd.person }, src), upsert('judges', { person: cmd.person }, src), ...keepQ().filter(p => p.a.person === cmd.person)];
      return `${cmd.person} 결과표를 펼쳤어요.`;
    }
    case 'gather': {
      ctx.person = cmd.person; ctx.comp = cmd.comp;
      const ev = upsert('evidence', { person: cmd.person, comp: cmd.comp }, src), vd = upsert('video', { person: cmd.person, comp: cmd.comp }, src), jd = upsert('judges', { person: cmd.person, comp: cmd.comp }, src);
      if (cmd.only) st.panels = [ev, vd, jd];
      else {
        const rest = ps.filter(p => !['evidence', 'video', 'judges'].includes(p.type)).map(p => (p.type === 'range' && p.a.person === cmd.person) ? { ...p, a: { ...p.a, comp: cmd.comp }, src } : p);
        st.panels = [ev, vd, jd, ...rest];
      }
      const n = evidence(P(cmd.person), cmd.comp).length;
      return cmd.only ? `${cmd.comp} 근거 ${n}개만 남겼어요.` : `${cmd.comp} 근거 ${n}개를 모았어요.`;
    }
    case 'questions': {
      ctx.person = cmd.person;
      const q = upsert('questions', { person: cmd.person, comp: cmd.comp }, src);
      st.panels = find('questions') ? ps.map(p => p.type === 'questions' ? q : p) : [...ps, q];
      return `${cmd.person}에게 물어볼 질문 ${questionsFor(P(cmd.person), cmd.comp).length}개를 뽑았어요.`;
    }
    case 'top': {
      const top = topN(cmd.comp, cmd.n).map(p => p.n);
      ctx.comp = cmd.comp; ctx.compare = top;
      st.panels = [upsert('rank', { comp: cmd.comp, n: cmd.n }, src), upsert('compare', { people: top, comp: cmd.comp, label: `${cmd.comp} 상위 ${cmd.n}명 비교` }, src), ...keepQ()];
      return `${cmd.comp} 상위 ${cmd.n}명을 나란히 놓았어요.`;
    }
    case 'compare': {
      ctx.compare = cmd.people; if (cmd.comp) ctx.comp = cmd.comp;
      const c = upsert('compare', { people: cmd.people, comp: cmd.comp || null, label: cmd.label }, src);
      st.panels = [c, ...keepQ()];
      return `${cmd.people.join(', ')}을 비교해요.`;
    }
    case 'dist': {
      ctx.comp = cmd.comp;
      st.panels = [...ps.filter(p => p.type !== 'dist'), upsert('dist', { comp: cmd.comp, person: cmd.person }, src)];
      return `${cmd.comp} 분포를 놓았어요.`;
    }
    case 'remove': {
      if (cmd.person) {
        const c = ps.find(p => p.type === 'compare');
        const people = c.a.people.filter(n => n !== cmd.person);
        ctx.compare = people;
        st.panels = ps.map(p => p === c ? { ...p, a: { ...p.a, people, label: `${people.length}명 비교` }, src } : p);
        return `비교에서 ${cmd.person}을 뺐어요.`;
      }
      const hit = ps.filter(p => p.type === cmd.type);
      if (!hit.length) return { miss: `${TNAME[cmd.type]} 패널은 지금 없어요.` };
      st.panels = ps.filter(p => p.type !== cmd.type);
      return `${TNAME[cmd.type]} 패널을 뺐어요.`;
    }
    case 'size': {
      const tg = cmd.type ? ps.find(p => p.type === cmd.type) : lastTouched(ps);
      if (!tg) return { miss: cmd.type ? `${TNAME[cmd.type]} 패널은 지금 없어요.` : '바꿀 패널이 없어요.' };
      st.panels = ps.map(p => p.id === tg.id ? { ...p, big: cmd.big, src } : p);
      if (cmd.big) st.panels = [st.panels.find(p => p.id === tg.id), ...st.panels.filter(p => p.id !== tg.id)];
      return cmd.big ? `${TNAME[tg.type]} 패널을 크게 펼쳤어요.` : `${TNAME[tg.type]} 패널을 줄였어요.`;
    }
    case 'reorder': {
      if (ps.length < 2) return { miss: '바꿀 패널이 하나뿐이에요.' };
      let tg = cmd.type ? ps.find(p => p.type === cmd.type) : lastTouched(ps);
      if (!tg) return { miss: `${TNAME[cmd.type]} 패널은 지금 없어요.` };
      if (ps[0].id === tg.id) { st.panels = [ps[1], ps[0], ...ps.slice(2)]; tg = ps[1]; }
      else st.panels = [tg, ...ps.filter(p => p.id !== tg.id)];
      st.panels = st.panels.map(p => p.id === tg.id ? { ...p, src } : p);
      return `${TNAME[tg.type]} 패널을 맨 앞으로 옮겼어요.`;
    }
    case 'verdict': {
      ctx.person = cmd.person;
      const d = upsert('decision', { person: cmd.person, said: cmd.v }, src);
      st.panels = [d, ...ps.filter(p => p.type !== 'decision')];
      return `판정은 직접 눌러 확정해요. ${cmd.v} 버튼을 표시해 뒀어요.`;
    }
    case 'save': {
      const items = ps.filter(p => p.type !== 'recap' && p.type !== 'decision');
      if (!items.length) return { miss: '저장할 패널이 아직 없어요.' };
      const people = [...new Set(items.flatMap(p => p.a.people || (p.a.person ? [p.a.person] : [])))];
      const rid = 'r' + (RECAPS.length + 1);
      RECAPS.push({ id: rid, at: now(), items: items.map(p => ({ type: p.type, ...PANELS[p.type](p.a) })).map(x => ({ type: x.type, t: x.t, s: x.s })), people });
      st.panels = [...ps.filter(p => p.type !== 'recap'), mk('recap', { rid }, src)];
      updateSaved();
      return `경영진 리캡으로 저장했어요. 패널 ${items.length}개예요.`;
    }
  }
}
function lastTouched(ps) {
  const hi = ps.map(p => p.src ? p.src.hid : -1);
  return ps[hi.indexOf(Math.max(...hi))];
}

/* ── 말 하나 처리 ── */
function run(text, how = 'type') {
  text = text.trim(); if (!text) return;
  clearAsk();
  const ctx = { ...S.ctx, panels: S.panels };
  const r = parse(text, ctx);
  if (!r) return;
  if (r.act === 'undo') {
    if (cur === 0) { reply('더 되돌릴 게 없어요.'); return; }
    restore(cur - 1, true); return;
  }
  if (r.ask) { ask(text, closest(text, ctx, r.e || {}, r.ask === 'remove')); return; }
  const before = S, id = hid++;
  const msg = apply(r, { text, hid: id });
  if (msg && msg.miss) { S = before; hid--; reply(msg.miss); return; }
  H = H.slice(0, cur + 1);
  H.push({ id, text, how, diff: diffOf(before.panels, S.panels), state: clone(S), at: now(), msg });
  cur = H.length - 1;
  render(); rail(); reply(msg); nextHint();
}
function diffOf(a, b) {
  const out = [], ai = new Map(a.map(p => [p.id, p]));
  b.forEach(p => { const o = ai.get(p.id); if (!o) out.push(['+', TNAME[p.type]]); else if (JSON.stringify(o.a) !== JSON.stringify(p.a) || o.big !== p.big) out.push(['~', TNAME[p.type]]); });
  if (a.length === b.length && !out.length && a.some((p, i) => p.id !== b[i].id)) out.push(['~', '순서']);
  a.forEach(p => { if (!b.find(q => q.id === p.id)) out.push(['−', TNAME[p.type]]); });
  return out;
}
function restore(i, byVoice) {
  cur = i; S = clone(H[i].state);
  render(); rail();
  reply(byVoice ? `한 단계 되돌렸어요.` : i === 0 ? '빈 작업대로 돌아왔어요.' : `“${H[i].text}” 시점으로 돌아왔어요.`);
}

/* ── 배치: 줄마다 12칸을 꽉 채워요 ── */
function layout(ps) {
  const rows = []; let row = [], sum = 0;
  const close = () => { if (!row.length) return; let left = 12 - sum; let k = row.length - 1; while (left > 0) { row[k].sp++; left--; k = (k - 1 + row.length) % row.length; } rows.push(row); row = []; sum = 0; };
  ps.forEach(p => {
    const [pref, min] = p.big ? [12, 12] : (p.type === 'compare' && p.a.people.length >= 5 ? [8, 7] : SPAN[p.type]);
    if (sum + pref <= 12) { row.push({ p, sp: pref }); sum += pref; }
    else if (12 - sum >= min) { row.push({ p, sp: 12 - sum }); sum = 12; }
    else { close(); row.push({ p, sp: pref }); sum = pref; }
    if (sum === 12) close();
  });
  close();
  const m = new Map(); rows.flat().forEach(x => m.set(x.p.id, x.sp)); return m;
}

/* ── 그리기 (FLIP) ── */
const bench = $('#bench'), grid = $('#grid');
function panelHTML(p) {
  const d = PANELS[p.type](p.a);
  return `<header class="ph"><span class="gt">${svg(GL[p.type])}</span><div class="pt"><h3>${d.t}</h3><small>${d.s}</small></div>
    ${p.src ? `<button class="src" data-h="${p.src.hid}" title="${esc(p.src.text)}">${svg(ICS.say)}<span>${esc(p.src.text)}</span></button>` : ''}
    <button class="cl" data-close="${p.id}" aria-label="패널 빼기">${svg(ICS.x)}</button></header><div class="pb">${d.h}</div>`;
}
function render() {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const first = new Map($$('.pn', grid).map(el => [el.dataset.id, el.getBoundingClientRect()]));
  const sp = layout(S.panels), keep = new Set(S.panels.map(p => p.id));
  const gr = grid.getBoundingClientRect();
  // 나가는 패널
  $$('.pn', grid).forEach(el => {
    if (keep.has(el.dataset.id)) return;
    const r = first.get(el.dataset.id);
    const ghost = el; ghost.classList.add('out'); ghost.removeAttribute('data-id');
    Object.assign(ghost.style, { position: 'absolute', left: (r.left - gr.left) + 'px', top: (r.top - gr.top) + 'px', width: r.width + 'px', height: r.height + 'px', margin: 0 });
    const an = ghost.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(.96) translateY(.5rem)' }], { duration: reduce ? 1 : 260, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' });
    an.onfinish = () => ghost.remove();
  });
  const fresh = [], changed = [];
  S.panels.forEach((p, i) => {
    let el = $(`.pn[data-id="${p.id}"]`, grid);
    const sig = JSON.stringify([p.a, p.src && p.src.hid, DEC[p.a.person] || null, RECAPS.length]);
    if (!el) { el = document.createElement('section'); el.className = 'pn'; el.dataset.id = p.id; el.dataset.type = p.type; fresh.push(el); }
    else if (el.dataset.sig !== sig && JSON.stringify(p.a) !== el.dataset.a) changed.push(el);
    if (el.dataset.sig !== sig) { el.innerHTML = panelHTML(p); el.dataset.sig = sig; el.dataset.a = JSON.stringify(p.a); }
    el.dataset.src = p.src ? p.src.hid : '';
    el.style.gridColumn = `span ${sp.get(p.id)}`;
    el.classList.toggle('big', !!p.big);
    grid.appendChild(el);
  });
  $$('.pn.out', grid).forEach(g => grid.appendChild(g));
  $('#empty').classList.toggle('on', !S.panels.length);
  // 남는 패널: 자리 옮김
  const dock = $('#mic').getBoundingClientRect();
  $$('.pn:not(.out)', grid).forEach(el => {
    const r1 = el.getBoundingClientRect(), r0 = first.get(el.dataset.id);
    if (fresh.includes(el)) {
      const dx = dock.left + dock.width / 2 - (r1.left + r1.width / 2), dy = dock.top - (r1.top + r1.height / 2);
      const k = fresh.indexOf(el);
      el.classList.add('fresh'); setTimeout(() => el.classList.remove('fresh'), 1400);
      el.animate([{ opacity: 0, transform: `translate(${dx * .35}px,${dy * .35}px) scale(.86)` }, { opacity: 1, transform: 'none' }], { duration: reduce ? 1 : 620, delay: reduce ? 0 : 80 + k * 70, easing: 'cubic-bezier(.2,.7,.1,1)', fill: 'backwards' });
    } else if (r0) {
      const dx = r0.left - r1.left, dy = r0.top - r1.top, sx = r0.width / r1.width;
      if (Math.abs(dx) > 1 || Math.abs(dy) > 1 || Math.abs(sx - 1) > .01) el.animate([{ transform: `translate(${dx}px,${dy}px)`, width: r0.width + 'px' }, { transform: 'none', width: r1.width + 'px' }], { duration: reduce ? 1 : 520, easing: 'cubic-bezier(.2,.7,.1,1)' });
    }
    if (changed.includes(el)) {
      el.classList.add('fresh', 'chg'); setTimeout(() => el.classList.remove('fresh', 'chg'), 1400);
      $('.pb', el).animate([{ opacity: .25 }, { opacity: 1 }], { duration: reduce ? 1 : 420, easing: 'ease-out' });
    }
  });
  const c = S.ctx, cx = [];
  if (c.compare && S.panels.some(p => p.type === 'compare')) cx.push(`<span>대상 <b>${c.compare.length}명</b></span>`);
  else if (c.person && S.panels.length) cx.push(`<span>대상 <b>${c.person}</b></span>`);
  if (c.comp && S.panels.length) cx.push(`<span>역량 <b>${c.comp}</b></span>`);
  $('#ctx').innerHTML = cx.join('');
  const tgt = fresh[0] || changed[0];
  if (tgt) setTimeout(() => { const r = tgt.getBoundingClientRect(), b = bench.getBoundingClientRect(); if (r.top < b.top || r.top > b.bottom - 120) bench.scrollTo({ top: bench.scrollTop + r.top - b.top - 16, behavior: 'smooth' }); }, 120);
}

/* ── 기록 줄 ── */
function rail() {
  const el = $('#log');
  el.innerHTML = H.map((h, i) => `<li class="${i === cur ? 'cur' : ''} ${i > cur ? 'fut' : ''}" data-i="${i}" data-hid="${h.id}">
    <button class="lr"><span class="lt">${h.at}${h.how === 'voice' ? ' · 음성' : h.how === 'chip' ? '' : h.how === 'hand' ? ' · 직접' : ''}</span>
    ${i === 0 ? `<b class="lq">빈 작업대</b>` : `<b class="lq">${esc(h.text)}</b>`}
    ${h.diff && h.diff.length ? `<span class="ld">${h.diff.map(d => `<em class="${d[0] === '+' ? 'a' : d[0] === '−' ? 'r' : 'c'}">${d[0]}${d[1]}</em>`).join('')}</span>` : ''}</button></li>`).join('');
  const c = $('li.cur', el); if (c) c.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  $('#count').textContent = H.length - 1;
}
$('#log').addEventListener('click', e => { const li = e.target.closest('li'); if (li) restore(+li.dataset.i); });
$('#log').addEventListener('mouseover', e => { const li = e.target.closest('li'); $$('.pn').forEach(p => p.classList.toggle('lit', !!li && p.dataset.src === li.dataset.hid)); });
$('#log').addEventListener('mouseleave', () => $$('.pn.lit').forEach(p => p.classList.remove('lit')));

/* ── 패널 안 버튼 ── */
grid.addEventListener('click', e => {
  const s = e.target.closest('.src');
  if (s) { const li = $(`#log li[data-hid="${s.dataset.h}"]`); if (li) { li.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); li.classList.remove('ping'); void li.offsetWidth; li.classList.add('ping'); } return; }
  const c = e.target.closest('[data-close]');
  if (c) { const p = S.panels.find(x => x.id === c.dataset.close); if (p) handRun(`${TNAME[p.type]} 패널을 직접 뺐어요`, () => { S.panels = S.panels.filter(x => x.id !== p.id); }); return; }
  const d = e.target.closest('[data-dec]');
  if (d) { const [n, v] = d.dataset.dec.split('|'); DEC[n] = { v, at: now() }; render(); reply(`${n} 1차 판정을 ${v}(으)로 확정했어요.`); toast(`${n} · ${v} 확정`); return; }
  const u = e.target.closest('[data-undec]');
  if (u) { delete DEC[u.dataset.undec]; render(); reply('확정을 취소했어요.'); return; }
  const cp = e.target.closest('[data-copy]');
  if (cp) { const url = location.href.split('#')[0] + '#recap-' + cp.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('리캡 링크를 복사했어요'), () => toast('리캡 링크를 만들었어요')); return; }
  if (e.target.closest('[data-pdf]')) toast('PDF를 만들고 있어요');
});
function handRun(label, fn) {
  const before = S; S = clone(S); fn(); const id = hid++;
  H = H.slice(0, cur + 1); H.push({ id, text: label, how: 'hand', diff: diffOf(before.panels, S.panels), state: clone(S), at: now() }); cur = H.length - 1;
  render(); rail();
}

/* ── 응답 · 되묻기 · 알림 ── */
const cap = $('#cap');
function reply(t) { cap.className = 'cap reply'; cap.innerHTML = `<span class="rp">${esc(t)}</span>`; }
function ask(text, opts) {
  cap.className = 'cap ask';
  cap.innerHTML = `<span class="heard">“${esc(text)}”</span><span class="aq">이 중 어느 쪽이에요?</span>${opts.map(o => `<button class="chip alt" data-say="${esc(o)}">${esc(o)}</button>`).join('')}`;
}
function clearAsk() { }
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); }
function updateSaved() { $('#saved').textContent = RECAPS.length; $('#savedw').classList.toggle('on', RECAPS.length > 0); }

/* 예시 칩: 다음에 할 말을 살짝 앞에 둬요 */
function chips() {
  $('#chips').innerHTML = CHIPS.map((c, i) => `<button class="chip" data-say="${c}"><span class="cn">${i + 1}</span>${c}</button>`).join('') + `<span class="sep"></span>` + EXTRA.map(c => `<button class="chip sub" data-say="${c}">${c}</button>`).join('');
  nextHint();
}
function nextHint() {
  const done = new Set(H.slice(1, cur + 1).map(h => h.text));
  const nx = CHIPS.find(c => !done.has(c));
  $$('#chips .chip').forEach(b => { b.classList.toggle('nx', b.dataset.say === nx); b.classList.toggle('dn', done.has(b.dataset.say)); });
}
document.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b && !busy) simulate(b.dataset.say); });

/* ── 음성 ── */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, listening = false, busy = false, typed = false, finalT = '', interimT = '', meter = null;
const dockEl = $('#dock'), wave = $$('#wave i');
function setMode(m) { dockEl.dataset.mode = m; }
function showLive(fin, intr) { cap.className = 'cap live'; cap.innerHTML = `<span class="fin">${esc(fin)}</span><span class="int">${esc(intr)}</span>`; }

function waveLoop(src) {
  let t0 = performance.now();
  const step = () => {
    if (!listening) { wave.forEach(w => w.style.transform = 'scaleY(.12)'); return; }
    const lv = src();
    wave.forEach((w, i) => { const ph = Math.sin((performance.now() - t0) / 260 + i * .9) * .5 + .5; w.style.transform = `scaleY(${Math.max(.12, Math.min(1, lv * (.55 + ph * .45)))})`; });
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
async function startMeter() {
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ac = new (window.AudioContext || window.webkitAudioContext)(), an = ac.createAnalyser(); an.fftSize = 256;
    ac.createMediaStreamSource(st).connect(an); const buf = new Uint8Array(an.fftSize);
    meter = { st, ac, lv: () => { an.getByteTimeDomainData(buf); let s = 0; for (const v of buf) s += ((v - 128) / 128) ** 2; return Math.min(1, Math.sqrt(s / buf.length) * 6); } };
  } catch (e) { meter = null; }
}
function stopMeter() { if (meter) { meter.st.getTracks().forEach(t => t.stop()); meter.ac.close(); meter = null; } }

function fallback(why) {
  typed = true; setMode('type'); listening = false; stopMeter();
  reply(why || '글자로 받을게요.');
  $('#inp').focus();
}
function listenStart() {
  if (busy || listening || typed) return;
  if (!SR) { fallback('이 브라우저는 음성 인식을 지원하지 않아요. 글자로 말해 주세요.'); return; }
  finalT = ''; interimT = ''; listening = true; setMode('listen'); showLive('', '듣고 있어요…');
  startMeter().then(() => waveLoop(() => meter ? meter.lv() : .35));
  try {
    rec = new SR(); rec.lang = 'ko-KR'; rec.interimResults = true; rec.continuous = true; rec.maxAlternatives = 1;
    rec.onresult = ev => { let f = '', it = ''; for (const r of ev.results) (r.isFinal ? (f += r[0].transcript) : (it += r[0].transcript)); finalT = f; interimT = it; showLive(f, it); };
    rec.onerror = ev => {
      if (['not-allowed', 'service-not-allowed', 'audio-capture'].includes(ev.error)) fallback('마이크를 쓸 수 없어서 글자로 받아요.');
      else if (ev.error === 'network') fallback('음성 인식 서버에 닿지 않아서 글자로 받아요.');
    };
    rec.onend = () => {
      const t = (finalT + interimT).trim(); const was = listening; listening = false; stopMeter();
      if (!typed) setMode('idle');
      if (t) run(t, 'voice'); else if (was && !typed) reply('잘 못 들었어요. 한 번 더 말해 주세요.');
    };
    rec.start();
  } catch (e) { fallback('마이크를 쓸 수 없어서 글자로 받아요.'); }
}
function listenStop() { if (rec && listening) { try { rec.stop(); } catch (e) { } } }

const mic = $('#mic');
mic.addEventListener('pointerdown', e => { e.preventDefault(); if (typed) { $('#inp').focus(); return; } mic.setPointerCapture(e.pointerId); listenStart(); });
mic.addEventListener('pointerup', listenStop);
mic.addEventListener('pointercancel', listenStop);
let spT = null, spOn = false;
document.addEventListener('keydown', e => {
  if (e.code !== 'Space' || e.repeat || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  e.preventDefault(); spT = setTimeout(() => { spOn = true; listenStart(); }, 160);
});
document.addEventListener('keyup', e => {
  if (e.code !== 'Space') return; clearTimeout(spT); if (spOn) { spOn = false; listenStop(); }
});
$('#kb').addEventListener('click', () => { if (typed) { typed = false; setMode('idle'); reply('마이크로 돌아왔어요.'); } else fallback(''); });
$('#inp').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.value.trim()) { const v = e.target.value; e.target.value = ''; run(v, 'type'); } });
$('#send').addEventListener('click', () => { const i = $('#inp'); if (i.value.trim()) { const v = i.value; i.value = ''; run(v, 'type'); } });

/* 칩: 그 말을 한 것처럼 자막이 흘러가요 */
function simulate(text) {
  if (busy) return; busy = true;
  const wasTyped = typed; setMode('listen'); listening = true; waveLoop(() => .3 + Math.random() * .45);
  const words = text.split(' '); let k = 0;
  showLive('', '');
  const tick = () => {
    k++; showLive(words.slice(0, Math.max(0, k - 1)).join(' ') + (k > 1 ? ' ' : ''), words[k - 1] || '');
    if (k < words.length) setTimeout(tick, 150 + Math.random() * 90);
    else setTimeout(() => { showLive(text, ''); setTimeout(() => { listening = false; busy = false; setMode(wasTyped ? 'type' : 'idle'); run(text, 'chip'); }, 260); }, 220);
  };
  setTimeout(tick, 200);
}

/* 시작 */
chips(); rail(); render(); updateSaved();
cap.className = 'cap idle'; cap.innerHTML = `<span class="ph0">누른 채로 말해요</span><kbd>스페이스바</kbd>`;
