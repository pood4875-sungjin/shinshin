/* 규칙 해석기 — 외부 API 없이 말에서 대상 · 역량 · 동작을 뽑아요. */
const COMP_WORDS = { 분석력: ['분석력', '분석'], 문제해결: ['문제해결', '해결력', '문제 해결'], 소통: ['소통', '커뮤니케이션', '의사소통'], 협업: ['협업', '팀워크', '협력'], 실행력: ['실행력', '실행'], 적응: ['적응력', '적응'] };
const TYPE_WORDS = [['video', /영상|장면/], ['judges', /면접관|갈림|갈린/], ['questions', /질문/], ['evidence', /근거|증거/], ['compare', /비교/], ['rank', /상위|순위|랭킹/], ['dist', /분포/], ['profile', /요약|프로필/], ['range', /위치|범위/], ['decision', /판정/], ['recap', /리캡/]];
const NUMW = { 한: 1, 하나: 1, 두: 2, 둘: 2, 세: 3, 셋: 3, 네: 4, 넷: 4, 다섯: 5, 여섯: 6, 일곱: 7, 여덟: 8, 아홉: 9, 열: 10 };

function entities(text, ctx) {
  const t = text.replace(/\s+/g, ''), e = { people: [], comp: null, n: null, all: false, final: false, types: [] };
  PEOPLE.forEach(p => { const i = t.indexOf(p.n); const j = i < 0 ? t.indexOf(p.n.slice(1)) : -1; if (i >= 0 || (j >= 0 && p.img)) e.people.push([i >= 0 ? i : j, p.n]); });
  e.people = e.people.sort((a, b) => a[0] - b[0]).map(x => x[1]);
  if (/(이|그|저)사람|이분|그분|이친구/.test(t) && ctx.person && !e.people.length) e.people = [ctx.person];
  for (const [c, ws] of Object.entries(COMP_WORDS)) if (ws.some(w => t.includes(w.replace(/\s/g, '')))) { e.comp = c; break; }
  e.all = /48명|전체|모두|전원|지원자들/.test(t);
  e.final = /최종/.test(t);
  const m = [...t.matchAll(/(\d+)명/g)].map(x => +x[1]).filter(x => x !== 48);
  const w = t.match(/(한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)명/) || t.match(/상위(하나|둘|셋|넷|다섯|여섯|일곱|여덟|아홉|열)/);
  e.n = m.length ? m[0] : w ? NUMW[w[1]] : (t.match(/상위(\d+)/) || [])[1] ? +t.match(/상위(\d+)/)[1] : null;
  TYPE_WORDS.forEach(([k, re]) => { if (re.test(t)) e.types.push(k); });
  return e;
}

function parse(text, ctx) {
  const t = text.replace(/\s+/g, ''), e = entities(text, ctx);
  const person = e.people[0] || ctx.person;
  const has = re => re.test(t);
  if (!t) return null;

  if (has(/되돌|원래대로|이전으로|뒤로가|방금(거|것)?취소|실행취소/)) return { act: 'undo' };
  if (has(/불합격|탈락|떨어뜨|합격|통과|보류/) && has(/시켜|처리|줘|할게|해|하자|으로/) && !has(/질문|근거|비교/)) {
    const v = has(/불합격|탈락|떨어뜨/) ? '불합격' : has(/보류/) ? '보류' : '통과';
    if (person) return { act: 'verdict', person, v };
  }
  if (has(/저장|보관|리캡|경영진|공유/)) return { act: 'save' };
  if (has(/빼|지워|없애|닫아|치워|내려/)) {
    if (e.people.length && ctx.compare && ctx.compare.includes(e.people[0]) && !e.types.length) return { act: 'remove', person: e.people[0] };
    if (e.types.length) return { act: 'remove', type: e.types[0] };
    return { ask: 'remove', e };
  }
  if (has(/크게|키워|넓게|확대|펼쳐/)) return { act: 'size', type: e.types[0] || null, big: true };
  if (has(/작게|줄여|좁게|접어/)) return { act: 'size', type: e.types[0] || null, big: false };
  if (has(/순서|맨앞|앞으로|위로|먼저보|맨위|첫번째/)) return { act: 'reorder', type: e.types[0] || null };

  if (has(/질문/) && has(/뽑|만들|물어|준비|정리|추려|줘|보여/)) {
    if (person) return { act: 'questions', person, comp: e.comp || ctx.comp };
  }
  if (e.comp && (e.n || has(/상위|잘하는|높은|순위/))) return { act: 'top', comp: e.comp, n: Math.min(e.n || 5, 8) };
  if (e.final && has(/비교|보여|열어|모아|나란히/)) return { act: 'compare', people: FINAL, label: '최종 3명 비교', comp: e.comp };
  if (e.people.length >= 2 && has(/비교|나란히|같이/)) return { act: 'compare', people: e.people.slice(0, 6), label: `${e.people.length}명 비교`, comp: e.comp };
  if (has(/분포/) && e.comp) return { act: 'dist', comp: e.comp, person: e.people[0] || ctx.person };
  if (e.comp && has(/근거|증거|모아|찾아|장면|보여|어디서/) && person) return { act: 'gather', person, comp: e.comp, only: has(/만|만모|만보|만남/) };
  if (e.people.length && has(/결과표|열어|보여|띄워|봐|요약|어때/)) return { act: 'open', person: e.people[0] };
  return { ask: true, e };
}

/* 못 알아들으면: 가장 가까운 해석 2개 */
function bigrams(s) { s = s.replace(/\s+/g, ''); const o = []; for (let i = 0; i < s.length - 1; i++) o.push(s.slice(i, i + 2)); return o; }
function sim(a, b) { const A = bigrams(a), B = bigrams(b); if (!A.length || !B.length) return 0; let n = 0; const bb = [...B]; A.forEach(x => { const k = bb.indexOf(x); if (k >= 0) { n++; bb.splice(k, 1); } }); return 2 * n / (A.length + B.length); }
function closest(text, ctx, e, rm) {
  const p = (e.people[0] || ctx.person || '윤태오'), c = e.comp || ctx.comp || '협업';
  const pool = [
    `${p} 결과표 열어 줘`, `${p} ${c} 근거만 모아 줘`, `${p} 2차에서 물어볼 질문 뽑아 줘`,
    `48명 중 ${c} 상위 5명 비교해 줘`, '최종 3명 비교해 줘', `${c} 분포 보여 줘`,
    '경영진 리캡용으로 저장해 줘', '방금 거 되돌려 줘',
  ];
  if (rm) { pool.length = 0; (ctx.panels || []).forEach(pn => pool.push(`${TNAME[pn.type]} 빼 줘`)); if (pool.length < 2) pool.push('방금 거 되돌려 줘', '경영진 리캡용으로 저장해 줘'); }
  const t = text.replace(/\s+/g, '');
  const sc = pool.map(s => {
    let v = sim(t, s);
    if (e.people.length && s.includes(e.people[0])) v += .25;
    if (e.comp && s.includes(e.comp)) v += .25;
    return [s, v];
  }).sort((a, b) => b[1] - a[1]);
  const out = []; sc.forEach(([s]) => { if (out.length < 2 && !out.includes(s)) out.push(s); });
  return out;
}
