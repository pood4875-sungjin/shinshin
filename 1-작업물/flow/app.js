/* 결과표 · 전체 흐름 프로토타입. 데이터는 모두 가상이에요. */
(() => {
'use strict';

/* ───────── 아이콘 ───────── */
const P = {
  home: '<path d="M4 11l8-6.5 8 6.5"/><path d="M6.5 9.5V19h11V9.5"/>',
  sliders: '<path d="M5 7h9M18 7h1M5 17h3M12 17h7"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
  judge: '<rect x="4.5" y="4.5" width="15" height="15" rx="4"/><path d="M8.5 12.2l2.4 2.4 4.6-4.8"/>',
  sheet: '<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 8.5h6M9 12h6M9 15.5h3.5"/>',
  ask: '<path d="M5 6.5A2.5 2.5 0 0 1 7.5 4h9A2.5 2.5 0 0 1 19 6.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4 3.5V16h0.5A2.5 2.5 0 0 1 5 13.5z"/><path d="M10.3 8.6a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1"/><path d="M12 13.2v.1"/>',
  compare: '<rect x="4" y="5" width="4.5" height="14" rx="1.5"/><rect x="10" y="9" width="4.5" height="10" rx="1.5"/><rect x="16" y="3" width="4.5" height="16" rx="1.5"/>',
  send: '<path d="M4.5 12L19.5 4.5 15 19.5l-3.5-6z"/><path d="M11.5 13.5L19.5 4.5"/>',
  bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  arrow: '<path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/>',
  back: '<path d="M19 12H6M11 6.5L5.5 12l5.5 5.5"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  lock: '<rect x="5.5" y="10.5" width="13" height="9" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  reset: '<path d="M5 12a7 7 0 1 0 2.1-5"/><path d="M5 4.5V8h3.5"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  q: '<circle cx="12" cy="12" r="8"/><path d="M9.8 9.6a2.3 2.3 0 1 1 3 2.2c-.6.2-.8.7-.8 1.3"/><path d="M12 16.2v.1"/>',
  expand: '<path d="M14 4.5h5.5V10M10 19.5H4.5V14M19.5 4.5L13.5 10.5M4.5 19.5l6-6"/>',
  doc: '<path d="M7 3.5h7l4 4V20.5H7z"/><path d="M14 3.5V8h4"/><path d="M12 11v6M9.5 14.5L12 17l2.5-2.5"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  print: '<path d="M7 9V3.5h10V9"/><rect x="4" y="9" width="16" height="7.5" rx="2"/><path d="M7 14h10v6.5H7z"/>',
  bolt: '<path d="M13 3L5.5 13.5H12L11 21l7.5-10.5H12z"/>',
  team: '<circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10" r="2.3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0M14 19a4.5 4.5 0 0 1 7-3.7"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  star: '<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',
  play: '<rect x="3.5" y="5" width="17" height="14" rx="3"/><path d="M10.5 9.5v5l4-2.5z"/>',
  file: '<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M9 9h6M9 13h6"/>',
  people: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>',
  gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 16l3.5-4.5"/>',
  heart: '<path d="M12 19s-7-4.4-7-9.5A3.8 3.8 0 0 1 12 7.4a3.8 3.8 0 0 1 7 2.1C19 14.6 12 19 12 19z"/>',
  history: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4.5 4.5v3.7h3.7"/><path d="M12 8v4l2.5 1.5"/>'
};
const ic = (n, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24">${P[n] || ''}</svg>`;
const COMP_IC = ['star', 'bolt', 'arrow', 'reset', 'ask', 'team'];

/* ───────── 데이터 ───────── */
const NAMES = ['분석력', '문제해결', '실행력', '적응', '소통', '협업'];
const COL = { 보라: '#8b5cf6', 파랑: '#3b82f6', 초록: '#22c55e', 주황: '#f97316', 노랑: '#eab308' };
const IMG = n => `../sheet2/img/c${n}.jpg`;
const PEOPLE = {
  me: { name: '오세린', img: 10, role: 'HR' },
  r1: { name: '이도현', img: 7, role: '1차 면접관' },
  r2: { name: '최민서', img: 8, role: '1차 면접관' },
  lead: { name: '강지후', img: 9, role: '데이터팀 리드' },
  i2: { name: '김도윤', img: 11, role: '2차 면접관' }
};
const C = [
  { name: '윤태오', img: 1, c: COL.파랑, yrs: 6, sc: 82, s: [82, 76, 71, 72, 68, 64], line: '데이터를 끝까지 파고드는 분석가예요. 혼자 결론 내는 습관은 확인이 필요해요.' },
  { name: '박서연', img: 2, c: COL.초록, yrs: 4, sc: 79, s: [74, 79, 77, 70, 82, 80], line: '사람을 엮어 일을 굴리는 타입이에요. 분석 깊이는 2차에서 봐요.' },
  { name: '정유나', img: 3, c: COL.보라, yrs: 5, sc: 77, s: [80, 72, 70, 76, 71, 73], line: '가설부터 세우고 움직여요. 낯선 환경에도 빨리 붙어요.' },
  { name: '김하린', img: 4, c: COL.주황, yrs: 3, sc: 75, s: [70, 74, 79, 73, 72, 66], line: '맡은 일은 끝까지 밀어붙여요. 협업 신호가 약해요.' },
  { name: '한승민', img: 5, c: COL.노랑, yrs: 7, sc: 74, s: [77, 70, 66, 78, 69, 71], line: '변화에 강하고 숫자 감각이 좋아요. 실행 속도는 확인이 필요해요.' },
  { name: '임채원', img: 6, c: COL.초록, yrs: 2, sc: 73, s: [68, 71, 75, 70, 78, 72], line: '설명이 쉽고 분명해요. 분석 경험은 짧아요.' },
  { name: '신재윤', img: 0, c: COL.주황, yrs: 4, sc: 72, s: [73, 75, 69, 64, 70, 74], line: '원인을 잘 짚어요. 새 환경 적응은 확인이 필요해요.' },
  { name: '장민규', img: null, c: COL.보라, yrs: 3, sc: 71, s: [72, 68, 74, 69, 66, 70], line: '꾸준히 끝내는 실행형이에요. 소통 방식은 지켜봐요.' },
  { name: '류하은', img: null, c: COL.파랑, yrs: 2, sc: 70, s: [66, 70, 68, 75, 73, 69], line: '적응이 빠르고 말이 또렷해요. 분석 깊이는 얕아요.' },
  { name: '배지호', img: null, c: COL.노랑, yrs: 5, sc: 69, s: [71, 66, 70, 67, 64, 72], line: '협업 태도가 좋아요. 소통 근거가 부족해요.' },
  { name: '송다인', img: null, c: COL.보라, yrs: 1, sc: 68, s: [64, 69, 72, 70, 68, 65], line: '실행력은 고르게 좋아요. 분석력이 기준 아래예요.' },
  { name: '조현우', img: null, c: COL.파랑, yrs: 3, sc: 66, s: [69, 63, 65, 71, 62, 67], line: '적응은 좋지만 소통이 기준 아래예요.' }
];
C.forEach((p, i) => p.id = i);
const QUOTE = {
  분석력: ['“수치가 튀면 수집부터 다시 봐요”', '“분석은 주로 툴이 해 줬어요”'],
  문제해결: ['“원인을 세 갈래로 나눠 봤어요”', '“일단 해 보고 고쳤어요”'],
  실행력: ['“A/B 테스트를 2주 만에 끝냈어요”', '“마감은 팀장님이 챙겨 줬어요”'],
  적응: ['“새 툴은 주말에 먼저 써 봐요”', '“바뀐 방식이 처음엔 힘들었어요”'],
  소통: ['“디자이너와 지표를 같이 정했어요”', '“설명은 문서로 대신했어요”'],
  협업: ['“막히면 바로 물어봐요”', '“쿼리는 분석팀에 요청했어요”']
};
const ASKQ = {
  분석력: '가장 오래 붙잡은 데이터 문제는 무엇이었나요?',
  문제해결: '대안을 여러 개 비교한 경험이 있나요?',
  실행력: '실험 분석에서 직접 맡은 범위는 어디까지였나요?',
  적응: '일하는 방식이 갑자기 바뀐 적이 있나요?',
  소통: '숫자를 모르는 사람에게 설명한 경험은?',
  협업: '혼자 결론을 냈다가 팀과 부딪힌 적이 있나요?'
};
const Q2 = [
  { id: 'q1', type: '약점 보완', q: '혼자 결론을 냈다가 팀과 부딪힌 적이 있나요?', fu: '그때 누구와 어떻게 풀었나요?', good: '상대 입장을 먼저 말함', bad: '남 탓', comp: '협업', m: 8, ic: 'team' },
  { id: 'q2', type: '이력서 검증', q: '실험 분석에서 직접 맡은 범위는 어디까지였나요?', fu: '설계부터 했나요, 분석만 했나요?', good: '본인 몫을 구체적으로 구분', bad: '“우리 팀이”만 반복', comp: '이력서', m: 7, ic: 'file' },
  { id: 'q3', type: '강점 검증', q: '가장 오래 붙잡은 데이터 문제는 무엇이었나요?', fu: '왜 포기하지 않았나요?', good: '가설·검증 순서가 분명', bad: '결과만 말함', comp: '분석력', m: 6, ic: 'star' },
  { id: 'q4', type: '추가 확인', q: '분석팀과 일을 나누는 기준이 있나요?', fu: '경계가 애매할 땐요?', good: '기준을 말로 설명', bad: '그때그때 다름', comp: '협업', m: 6, ic: 'team' },
  { id: 'q5', type: '강점 검증', q: '숫자를 모르는 사람에게 설명한 경험은?', fu: '상대가 이해했는지 어떻게 알았나요?', good: '비유·그림 사용', bad: '전문 용어 고집', comp: '소통', m: 7, ic: 'ask' },
  { id: 'q6', type: '약점 보완', q: '대안을 여러 개 비교한 경험이 있나요?', fu: '버린 대안은 왜 버렸나요?', good: '기준표로 비교', bad: '직감으로 선택', comp: '문제해결', m: 6, ic: 'bolt' },
  { id: 'q7', type: '이력서 검증', q: '팀 리드 2년 동안 몇 명과 일했나요?', fu: '가장 어려웠던 팀원은?', good: '숫자·역할 구체', bad: '모호', comp: '이력서', m: 5, ic: 'file' }
];
const P2 = [0, 1, 2, 3, 5]; // 2차 대상
const FIN = [
  { id: 0, s: [88, 80, 76, 74, 72, 70], wk: 4, lead: 2 },
  { id: 1, s: [76, 78, 80, 72, 85, 84], wk: 2, lead: 0 },
  { id: 2, s: [82, 76, 73, 80, 74, 75], wk: 0, lead: 1 }
];
const TEAM = [74, 72, 75, 71, 73, 76];
const PRI = [
  { k: 'an', t: '분석 깊이', sub: '분석력 · 문제해결', ic: 'star', f: c => ((c.s[0] - 75) * .7 + (c.s[1] - 75) * .3) * .32 },
  { k: 'co', t: '팀과 협업', sub: '협업 · 소통', ic: 'team', f: c => ((c.s[5] - 75) * .6 + (c.s[4] - 75) * .4) * .32 },
  { k: 'fast', t: '빠른 합류', sub: '2월 프로젝트 시작', ic: 'clock', f: c => (4 - c.wk) * .55 },
  { k: 'lead', t: '리드 경험', sub: '주니어 2명 합류 예정', ic: 'people', f: c => c.lead * .8 }
];
const WIDGETS = [
  { k: 'comp', t: '역량', sub: '요구 수준 대비', ic: 'compare' },
  { k: 'sure', t: '확실한 것 · 확인할 것', sub: '근거 장면 기준', ic: 'check' },
  { k: 'pred', t: '업무 예측', sub: '입사 후 6개월', ic: 'gauge' },
  { k: 'fit', t: '우리 팀과 궁합', sub: '닮음 · 보완', ic: 'team' },
  { k: 'scene', t: '근거 장면', sub: '영상 3곳', ic: 'play' },
  { k: 'trait', t: '성향', sub: '응답 패턴', ic: 'heart' },
  { k: 'resume', t: '이력서 검증', sub: '2건', ic: 'file' },
  { k: 'past', t: '지난 합격자', sub: '같은 직군 5명', ic: 'history' }
];
const SHEET_PRESET = {
  '면접관': ['comp', 'sure', 'scene', 'trait', 'resume'],
  '실무 리더': ['comp', 'pred', 'fit', 'scene', 'past'],
  'HR': ['comp', 'sure', 'pred', 'fit', 'scene', 'trait'],
  '경영진': ['pred', 'fit', 'past']
};

/* 48명 예시 분포: sheet13과 같은 고정 시드 */
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function gauss(r) { let u = 0; while (!u) u = r(); const v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
const POOL = (() => {
  const r = mulberry(2036), out = [];
  for (let i = 0; i < 47; i++) {
    const g = 60 + gauss(r) * 9, s = [];
    for (let k = 0; k < 6; k++) s.push(Math.max(50, Math.min(95, Math.round(g + gauss(r) * 4.5))));
    out.push({ id: i + 1, s, me: false });
  }
  out.push({ id: 0, s: C[0].s.slice(), me: true });
  return out;
})();
const PRESETS = [
  { k: 'base', label: '기본 70', by: 'me', on: [1, 1, 1, 1, 1, 1], req: [70, 70, 70, 70, 70, 70], w: [1, 1, 1, 1, 1, 1], cut: 70, n: 2 },
  { k: 'an', label: '분석 중시', by: 'lead', on: [1, 1, 1, 1, 1, 1], req: [72, 68, 64, 60, 60, 55], w: [2, 1.5, 1, 1, 1, .5], cut: 68, n: 1 },
  { k: 'co', label: '협업 중시', by: 'r1', on: [1, 1, 1, 1, 1, 1], req: [62, 64, 64, 64, 66, 68], w: [1, 1, 1, 1, 1.5, 2], cut: 66, n: 1 },
  { k: 'last', label: '지난 공고', by: 'r2', on: [1, 1, 1, 0, 1, 0], req: [70, 65, 65, 70, 65, 70], w: [1.5, 1, 1, 1, 1, 1], cut: 66, n: 1 }
];
const WS = [.5, 1, 1.5, 2];
function evaluate(st) {
  const rows = POOL.map(c => {
    let a = 0, b = 0, miss = 0;
    for (let i = 0; i < 6; i++) { if (!st.on[i]) continue; a += c.s[i] * st.w[i]; b += st.w[i]; if (c.s[i] < st.req[i]) miss++; }
    const ov = b ? a / b : 0;
    return { c, ov, miss, ok: ov + 1e-9 >= st.cut && miss <= st.n };
  });
  const me = rows.find(x => x.c.me);
  const rank = 1 + rows.filter(x => !x.c.me && x.ov > me.ov + 1e-9).length;
  return { rows, me, rank, count: rows.filter(x => x.ok).length };
}

/* ───────── 상태 ───────── */
const clone = o => JSON.parse(JSON.stringify(o));
const S = {
  scr: 'home',
  crit: Object.assign(clone(PRESETS[1]), { open: 0 }),
  critSaved: 'an',
  applied: clone(PRESETS[1]),
  sel1: 0, scene: 0, judge: {}, ask: {}, imm: false,
  p2: 0, focus: null, open2: 'q1', sent: {},
  q2sel: { 0: ['q1', 'q2', 'q4', 'q5'], 1: ['q3', 'q6'], 2: ['q1', 'q5', 'q6'], 3: ['q1', 'q4'], 5: ['q3'] },
  q2min: {}, fromJ: {},
  fin: { sel: 0, on: { an: 1, co: 0, fast: 0, lead: 0 }, w: { an: 2, co: 1, fast: 1, lead: 1 }, open: 'an', done: false, pick: 0 },
  recap: { on: { stage: 1, hire: 1, voice: 1, why: 0, pdf: 1 }, open: 'hire', sent: false, prev: false },
  sheet: { on: ['comp', 'sure', 'pred', 'fit', 'scene', 'trait'], preset: 'HR', open: null },
  homeOpen: 'judge'
};
// 1차 판정 앞부분 미리 채움 (진행 중인 느낌)
const PRE = { 4: '통과', 6: '보류', 8: '탈락', 10: '탈락', 11: '탈락' };
Object.assign(S.judge, PRE);

/* ───────── 도움 함수 ───────── */
const $ = s => document.querySelector(s);
const fmt = n => (Math.round(n * 10) / 10).toFixed(1);
const jong = w => { const c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 && c % 28 > 0; };
const iga = w => w + (jong(w) ? '이' : '가');
const eunneun = w => w + (jong(w) ? '은' : '는');
const face = (p, cls = '') => p.img != null ? `<img class="fc ${cls}" src="${IMG(p.img)}" alt="${p.name}">` : `<span class="fc ini ${cls}" style="--pc:${p.c || '#cfd4db'}">${p.name[0]}</span>`;
const pct = (v, lo, hi) => Math.max(0, Math.min(100, (v - lo) / (hi - lo) * 100));
function seedVals(seed, n, base, amp) { const r = mulberry(seed); const out = []; let v = base; for (let i = 0; i < n; i++) { v += (r() - .5) * amp; v = v * .8 + base * .2; out.push(Math.max(8, Math.min(98, v + (r() - .5) * amp * .6))); } return out; }

const tg = (on, a, v) => `<button class="tg ${on ? 'on' : ''}" data-a="${a}" data-v="${v}" aria-label="켜기"></button>`;
const stp = (val, a, v, unit = '') => `<div class="stp"><button data-a="${a}" data-v="${v}|-1" aria-label="빼기">−</button><b>${val}${unit}</b><button data-a="${a}" data-v="${v}|1" aria-label="더하기">+</button></div>`;
const met = (l, v) => `<div class="met"><small>${l}</small><b>${v}</b></div>`;
const chip = (l, v) => `<div class="chip"><small>${l}</small><b>${v}</b></div>`;

function sureCheck(p) {
  const req = () => 70; // 역량 요구 수준(사람에 대한 사실). 통과 여부는 passRule이 따로 봐요
  const idx = [0, 1, 2, 3, 4, 5];
  const sure = idx.filter(i => p.s[i] >= req(i) + 2).sort((a, b) => (p.s[b] - req(b)) - (p.s[a] - req(a))).slice(0, 3);
  let check = idx.filter(i => p.s[i] < req(i)).sort((a, b) => (p.s[a] - req(a)) - (p.s[b] - req(b))).slice(0, 3);
  return { sure, check, req };
}
function passRule(p, st = S.applied) {
  let a = 0, b = 0, miss = 0;
  for (let i = 0; i < 6; i++) { if (!st.on[i]) continue; a += p.s[i] * st.w[i]; b += st.w[i]; if (p.s[i] < st.req[i]) miss++; }
  return b && a / b + 1e-9 >= st.cut && miss <= st.n;
}
function scenesOf(p) {
  const { sure, check } = sureCheck(p);
  if (p.id === 0) {
    const fixed = [[0, 4.2, 1], [5, 7.7, 0], [2, 9.5, 1], [1, 12.5, 1], [4, 16.7, 0]];
    return fixed.map(([ci, t, ok]) => ({ ci, t, ok: !!ok }));
  }
  const r = mulberry(91 + p.id * 7); const out = [];
  [...sure.slice(0, 2).map(i => [i, 1]), ...check.slice(0, 2).map(i => [i, 0])].forEach(([ci, ok], k) => out.push({ ci, ok: !!ok, t: 2.5 + k * 4.3 + r() * 2.4 }));
  return out.sort((a, b) => a.t - b.t);
}
const tstr = t => `${String(Math.floor(t)).padStart(2, '0')}:${String(Math.round((t % 1) * 60)).padStart(2, '0')}`;

/* ───────── 화면들 ───────── */
const STEPS = [
  { k: 'crit', t: '기준' }, { k: 'judge', t: '1차' }, { k: 'prep', t: '2차' }, { k: 'final', t: '최종' }, { k: 'recap', t: '리캡' }
];
const RAIL = [
  { k: 'home', ic: 'home', t: '홈' },
  { k: 'crit', ic: 'sliders', t: '직무 기준' },
  { k: 'judge', ic: 'judge', t: '1차 판정' },
  { k: 'sheet', ic: 'sheet', t: '한 명 결과표' },
  { k: 'prep', ic: 'ask', t: '2차 준비' },
  { k: 'final', ic: 'compare', t: '최종 비교' },
  { k: 'recap', ic: 'send', t: '리캡' }
];
const judgedCount = () => C.filter(p => S.judge[p.id]).length;

const V = {};

/* 홈 · 결과 목록 */
V.home = () => {
  const ev = evaluate(S.applied);
  const sorted = ev.rows.slice().sort((a, b) => b.ov - a.ov);
  const done = judgedCount();
  const pass = Object.values(S.judge).filter(v => v === '통과').length;
  const meIdx = sorted.findIndex(r => r.c.me);
  const bars = sorted.map((r, i) => `<div class="col"><i class="b ${r.ok ? '' : 'f'} ${r.c.me ? 'hi' : ''}" data-k="h${i}" style="height:${pct(r.ov, 48, 90)}%"></i></div>`).join('');
  const L = i => ((i + .5) / sorted.length * 100);
  const rows = [
    { k: 'crit', ic: 'sliders', t: '직무 기준 정하기', sub: `${PEOPLE.lead.name} · 실무 리더`, v: S.critSaved ? '정했어요' : '정할 차례' },
    { k: 'judge', ic: 'judge', t: '1차 판정', sub: `남은 ${C.length - done}명 · 이도현 · 최민서`, v: `${done}/${C.length}` },
    { k: 'prep', ic: 'ask', t: '2차 질문지', sub: '12월 22일 오후 2:00', v: `${Object.keys(S.sent).length}/5` },
    { k: 'final', ic: 'compare', t: '최종 비교', sub: '3명 · 12월 26일까지', v: S.fin.done ? '확정' : '대기' },
    { k: 'recap', ic: 'send', t: '경영진 리캡', sub: '링크 하나 · PDF 포함', v: S.recap.sent ? '보냄' : '대기' }
  ];
  const rowHtml = rows.map(r => `<div class="row ${S.homeOpen === r.k ? 'on open' : ''}">
      <button class="rh" data-a="homeOpen" data-v="${r.k}"><span class="ri">${ic(r.ic)}</span><span class="rt"><b>${r.t}</b><small>${r.sub}</small></span><span class="rv">${r.v}</span></button>
      <div class="rx"><div><div class="rb"><button class="bk" style="height:2.1rem" data-a="go" data-v="${r.k}">열기 ${ic('arrow')}</button></div></div></div>
    </div>`).join('');
  const stageCards = [
    { k: 'judge', t: '1차 판정', n: done, u: `/ ${C.length}명`, s: `통과 ${pass}명`, d: '진행 중', p: done / C.length },
    { k: 'prep', t: '2차 면접', n: 5, u: '명', s: '12.22–12.23', d: `준비 ${Object.keys(S.sent).length}/5`, p: Object.keys(S.sent).length / 5 },
    { k: 'final', t: '최종 비교', n: 3, u: '명', s: '12.26까지', d: S.fin.done ? '확정' : '대기', p: S.fin.done ? 1 : 0 },
    { k: 'recap', t: '경영진 리캡', n: S.fin.done ? 1 : 0, u: '명 합격', s: '링크 하나', d: S.recap.sent ? '보냄' : '대기', p: S.recap.sent ? 1 : 0 }
  ];
  return {
    crumb: ['결과', '데이터 분석가 채용'],
    title: '48명의 결과가 모였어요',
    mets: [met('응시 마감', '12월 18일'), met('판정', `${done} / ${C.length}명`), met('업데이트', '6분 전')],
    btn: `<button class="bk" data-a="go" data-v="judge">${ic('judge')}1차 판정 이어 하기</button>`,
    hero: `<div class="top"><div><div class="lb">1차 · 직무 기준 ${PRESETS.find(p => p.k === S.critSaved)?.label || '수정 중'}<span class="badge">진행 중</span></div>
        <div class="big"><b data-n="${ev.count}">${ev.count}</b><span>명 기준 충족</span></div>
        <div class="sub">1차 판정이 <b>${C.length - done}명</b> 남았어요.</div></div>
        <div class="chips">${chip('응시', '48명')}${chip('기준선', S.applied.cut + '점')}${chip('윤태오', meIdx + 1 + '등')}</div></div>
      <div class="leg"><span><i></i>기준 충족</span><span><i class="h"></i>기준 아래</span><span><i class="ln"></i>기준선</span></div>
      <div class="plot"><div class="bars">${bars}</div>
        <div class="hl" style="bottom:calc(1.3rem + (100% - 3.2rem) * ${pct(S.applied.cut, 48, 90) / 100})"><span>기준선 ${S.applied.cut}</span></div>
        <div class="vl solid" style="left:${(ev.count / 48 * 100)}%"></div>
        <div class="mk" style="left:${L(meIdx)}%;--stem:${(100 - pct(sorted[meIdx].ov, 48, 90)) * .01 * 8 + .3}rem">${face(C[0])}윤태오 ${fmt(sorted[meIdx].ov)}</div>
        <div class="axis"><span style="left:0">1등</span><span class="on" style="left:${ev.count / 48 * 100}%">${ev.count}등</span><span style="left:75%">36등</span><span style="left:98%">48등</span></div>
      </div>`,
    panel: `<div class="ph"><h2>할 일</h2><button class="icb" data-a="toast" data-v="새로 고쳤어요">${ic('reset')}</button></div>
      <div class="rows">${rowHtml}</div>
      <div class="pf"><div class="imp"><div style="flex:1"><small>전체 진행</small><div class="tr"><i style="width:${(done / C.length * 40 + Object.keys(S.sent).length * 4 + (S.fin.done ? 20 : 0) + (S.recap.sent ? 20 : 0))}%"></i></div></div></div>
      <div class="res"><small>다음 할 일</small><b>1차 판정<span>${C.length - done}명</span></b></div>
      <div class="acts"><button class="wt" data-a="go" data-v="crit">기준 보기</button><button class="bk" data-a="go" data-v="judge">이어 하기</button></div></div>`,
    cards: `<div class="cards">${stageCards.map(c => `<button class="cd ${c.k === 'judge' ? 'on' : ''}" data-a="go" data-v="${c.k}"><div class="t"><span>${c.t}</span><span class="badge ${c.k === 'judge' ? 'dk' : ''}">${c.d}</span></div><div class="n">${c.n}<span>${c.u}</span></div><div class="s"><span>${c.s}</span></div><div class="pg"><i style="width:${c.p * 100}%"></i></div></button>`).join('')}</div>`
  };
};

/* 직무 기준 시나리오 (sheet13) */
V.crit = () => {
  const st = S.crit, ev = evaluate(st), base = evaluate(PRESETS[0]);
  const match = PRESETS.find(p => JSON.stringify(p.on) === JSON.stringify(st.on) && JSON.stringify(p.req) === JSON.stringify(st.req) && JSON.stringify(p.w) === JSON.stringify(st.w) && p.cut === st.cut && p.n === st.n);
  const sorted = ev.rows.slice().sort((a, b) => b.ov - a.ov);
  const meIdx = sorted.findIndex(r => r.c.me);
  const bars = sorted.map((r, i) => `<div class="col"><i class="b ${r.ok ? '' : 'f'} ${r.c.me ? 'hi' : ''}" data-k="c${i}" style="height:${pct(r.ov, 45, 92)}%"></i></div>`).join('');
  const d = ev.count - base.count;
  const same = ['on', 'req', 'w', 'cut', 'n'].every(k => JSON.stringify(st[k]) === JSON.stringify(S.applied[k]));
  const ghost = same ? '' : evaluate(S.applied).rows.map(r => r.ov).sort((a, b) => b - a).map((ov, i) => `<div class="dash gh" style="left:calc(${i / 48 * 100}% + .08rem);width:calc(${100 / 48}% - .38rem);bottom:calc(1.3rem + (100% - 3.2rem) * ${pct(ov, 45, 92) / 100})"></div>`).join('');
  const wl = w => w === .5 ? '0.5×' : w + '×';
  const compRows = NAMES.map((n, i) => {
    const on = st.on[i], open = st.open === i && on;
    return `<div class="row ${on ? 'on' : ''} ${open ? 'open' : ''}">
      <div class="rh" data-a="critOpen" data-v="${i}"><span class="ri">${ic(COMP_IC[i])}</span><span class="rt"><b>${n}</b><small>${on ? `요구 ${st.req[i]} · 비중 ${wl(st.w[i])} · 윤태오 ${C[0].s[i]}` : '이번 기준에서 빼요'}</small></span>${tg(on, 'critOn', i)}</div>
      <div class="rx"><div><div class="rb">
        <div class="ln2"><span>요구 수준</span>${stp(st.req[i], 'critReq', i)}</div>
        <div class="ln2"><span>비중</span><div class="seg" style="width:62%">${WS.map(w => `<button class="${st.w[i] === w ? 'on' : ''}" data-a="critW" data-v="${i}|${w}">${wl(w)}</button>`).join('')}</div></div>
      </div></div></div></div>`;
  }).join('');
  const cutRow = `<div class="row on ${st.open === 'cut' ? 'open' : ''}">
      <div class="rh" data-a="critOpen" data-v="cut"><span class="ri">${ic('sliders')}</span><span class="rt"><b>통과선</b><small>평균 ${st.cut}점 · 미달 ${st.n}개까지</small></span><span class="rv">${st.cut}</span></div>
      <div class="rx"><div><div class="rb">
        <div class="ln2"><span>평균 점수</span>${stp(st.cut, 'critCut', 0)}</div>
        <div class="ln2"><span>허용 미달</span>${stp(st.n, 'critN', 0, '개')}</div>
      </div></div></div></div>`;
  const pcard = (p, i) => {
    const e = evaluate(p), dd = e.count - base.count, by = PEOPLE[p.by];
    return `<button class="cd ${match && match.k === p.k ? 'on' : ''}" data-a="critPreset" data-v="${i}"><div class="t"><span>${p.label}</span><img class="fc" src="${IMG(by.img)}" alt="${by.name}"></div>
      <div class="n">${e.count}<span>명 통과</span></div><div class="s"><span>윤태오 ${e.rank}등 · ${e.me.ok ? '충족' : '미달'}</span><b>${dd > 0 ? '+' : ''}${dd}명</b></div><div class="pg"><i style="width:${e.count / 48 * 100}%"></i></div></button>`;
  };
  return {
    crumb: ['1차 준비', '직무 기준', '실무 리더 강지후'],
    title: '어떤 사람을 통과시킬까요',
    mets: [met('지원자', '48명'), met('기본 기준', `${base.count}명 통과`), met('저장', S.critSaved ? (PRESETS.find(p => p.k === S.critSaved)?.label || '내 기준') : '안 함')],
    btn: `<button class="bk" data-a="go" data-v="judge">${ic('arrow')}이 기준으로 1차 판정</button>`,
    hero: `<div class="top"><div><div class="lb">${match ? match.label : '내 기준'}<span class="badge ${S.critSaved && match && match.k === S.critSaved ? '' : 'dk'}">${S.critSaved && match && match.k === S.critSaved ? '저장됨' : '수정 중'}</span></div>
        <div class="big"><b data-n="${ev.count}">${ev.count}</b><span>명 통과</span></div>
        <div class="sub">평균 ${st.cut}점 이상, 요구 수준 미달은 ${st.n}개까지예요.</div></div>
        <div class="chips">${chip('통과선', st.cut + '점')}${chip('윤태오', ev.rank + '등')}${chip('기본 대비', (d > 0 ? '+' : '') + d + '명')}</div></div>
      <div class="leg"><span><i></i>통과</span><span><i class="h"></i>탈락</span><span><i class="ln"></i>통과선</span><span><i style="background:#fff;box-shadow:0 0 .4rem #fff"></i>윤태오</span>${same ? '' : '<span><i class="ln" style="border-top-style:solid"></i>저장한 기준</span>'}</div>
      <div class="plot"><div class="bars">${bars}</div>${ghost}
        <div class="hl" style="bottom:calc(1.3rem + (100% - 3.2rem) * ${pct(st.cut, 45, 92) / 100})"><span>평균 ${st.cut}</span></div>
        <div class="mk" style="left:${(meIdx + .5) / 48 * 100}%;--stem:.6rem">${face(C[0])}윤태오 ${ev.rank}등 · ${ev.me.ok ? '통과' : '탈락'}</div>
        <div class="axis"><span style="left:0">1등</span><span class="on" style="left:${Math.min(92, ev.count / 48 * 100)}%">${ev.count}등</span><span style="left:98%">48등</span></div>
      </div>`,
    panel: `<div class="ph"><h2>기준 만들기</h2><button class="icb" data-a="critReset" aria-label="되돌리기">${ic('reset')}</button></div>
      <div class="rows">${cutRow}<div class="sec">역량</div>${compRows}</div>
      <div class="pf"><div class="imp"><div style="flex:1"><small>통과 인원</small><div class="tr"><i style="width:${ev.count / 48 * 100}%"></i></div></div><b>${ev.count} / 48</b></div>
      <div class="res"><small>윤태오</small><b>${ev.rank}등<span>${ev.me.ok ? (ev.me.miss ? `통과 · 확인 ${ev.me.miss}` : '통과') : '탈락'}</span></b></div>
      <div class="acts"><button class="wt" data-a="critReset">되돌리기</button><button class="bk" data-a="critSave">기준 저장</button></div></div>`,
    cards: `<div class="cards">${PRESETS.map(pcard).join('')}</div>`
  };
};

/* 1차 판정 · 목록 + 상세 */
V.judge = () => {
  const p = C[S.sel1];
  const { sure, check, req } = sureCheck(p);
  const sc = scenesOf(p);
  const act = sc[Math.min(S.scene, sc.length - 1)];
  const vals = seedVals(300 + p.id, 64, 60, 30);
  const bars = vals.map((v, i) => {
    const t = i / 64 * 20;
    const near = sc.find(s => Math.abs(s.t - t) < .35);
    return `<div class="col"><i class="b ${t > 17.5 ? 'f' : ''} ${near && near === act ? 'hi' : ''}" data-k="j${i}" style="height:${v}%"></i></div>`;
  }).join('');
  const my = S.judge[p.id];
  const done = judgedCount();
  const pass = Object.values(S.judge).filter(v => v === '통과').length;
  const ev = evaluate(S.applied);
  const okByRule = passRule(p);
  const others = { 0: ['통과', '보류'], 1: ['통과', '통과'], 2: ['보류', '통과'], 3: ['보류', '탈락'] }[p.id] || (p.sc >= 72 ? ['통과', '보류'] : ['탈락', '보류']);
  const sureRows = sure.map(i => `<div class="row"><button class="rh" data-a="scene" data-v="${sc.findIndex(s => s.ci === i)}"><span class="ri ok">${ic('check')}</span><span class="rt"><b>${NAMES[i]} ${p.s[i]}</b><small>${QUOTE[NAMES[i]][0]}</small></span><span class="rv">+${p.s[i] - req(i)}</span></button></div>`).join('');
  const key = i => `${p.id}-${i}`;
  const checkRows = check.length ? check.map(i => `<div class="row ${S.ask[key(i)] ? 'on open' : ''}">
      <div class="rh" data-a="scene" data-v="${sc.findIndex(s => s.ci === i)}"><span class="ri">${ic('q')}</span><span class="rt"><b>${NAMES[i]} ${p.s[i]}</b><small>${S.ask[key(i)] ? '2차에서 물어요' : `요구 ${req(i)}보다 ${req(i) - p.s[i]} 낮아요`}</small></span>${tg(S.ask[key(i)], 'ask', i)}</div>
      <div class="rx"><div><div class="rb"><div class="qt"><b>2차 질문</b>${ASKQ[NAMES[i]]}</div></div></div></div></div>`).join('') : `<div class="row"><div class="rh"><span class="ri ok">${ic('check')}</span><span class="rt"><b>모두 요구 수준 이상</b><small>확인할 것이 없어요</small></span></div></div>`;
  const q = C.map(c => {
    const j = S.judge[c.id];
    return `<button class="cd ${c.id === S.sel1 ? 'on' : ''}" data-a="sel1" data-v="${c.id}"><div class="t"><span>${c.name}</span>${face(c, 'pc')}</div>
      <div class="n">${c.sc}<span>점</span></div><div class="s"><span>${c.yrs}년</span>${j ? `<b>${j}</b>` : '<span>판정 전</span>'}</div><div class="pg"><i style="width:${pct(c.sc, 50, 95)}%;${j ? '' : 'background:#c9ced6'}"></i></div></button>`;
  }).join('');
  return {
    crumb: ['1차 판정', `기준 ${PRESETS.find(x => x.k === S.critSaved)?.label || '내 기준'}`, '면접관 이도현'],
    title: '누구를 2차로 보낼까요',
    mets: [met('판정', `${done} / ${C.length}명`), met('통과', `${pass}명`), met('기준 충족', `${ev.count}명`)],
    btn: `<button class="bk" data-a="imm">${ic('expand')}몰입해서 보기</button>`,
    hero: `<div class="top"><div><div class="lb">${p.name} · 데이터 분석가 ${p.yrs}년<span class="badge">${okByRule ? '기준 충족' : '기준 아래'}</span>${my ? `<span class="badge dk">내 판정 ${my}</span>` : ''}</div>
        <div class="big"><b data-n="${p.sc}">${p.sc}</b><span>점</span></div>
        <div class="sub">${p.line}</div></div>
        <div class="chips">${chip('48명 중', (p.id === 0 ? ev.rank : p.id + 2) + '등')}${chip('확실한 것', sure.length + '개')}${chip('확인할 것', check.length + '개')}</div></div>
      <div class="leg"><span><i></i>면접 몰입</span><span><i class="h"></i>마무리 문항</span><span class="q"><time>${tstr(act.t)}</time>${QUOTE[NAMES[act.ci]][act.ok ? 0 : 1]}</span></div>
      <div class="plot"><div class="bars">${bars}</div>
        ${sc.map((s, i) => `<div class="mk btn ${s === act ? '' : 'sm'}" data-a="scene" data-v="${i}" style="left:${Math.max(4, Math.min(96, s.t / 20 * 100))}%;--stem:${s === act ? 1.1 : .5}rem">${s === act ? face(p) : ''}${NAMES[s.ci]}${s === act ? (s.ok ? ' · 확실' : ' · 확인') : ''}</div>`).join('')}
        <div class="axis"><span style="left:0">00:00</span><span style="left:25%">05:00</span><span style="left:50%">10:00</span><span style="left:75%">15:00</span><span style="left:97%">20:00</span></div>
      </div>`,
    panel: `<div class="ph"><h2>${p.name} 판정</h2><button class="icb" data-a="go" data-v="sheet" aria-label="결과표 열기">${ic('sheet')}</button></div>
      <div class="rows"><div class="sec">확실한 것</div>${sureRows || `<div class="row"><div class="rh"><span class="ri">${ic('q')}</span><span class="rt"><b>뚜렷한 강점이 없어요</b><small>요구 수준 +2 이상 없음</small></span></div></div>`}<div class="sec">확인할 것</div>${checkRows}</div>
      <div class="pf">
        <div class="jg">${['통과', '보류', '탈락'].map((t, i) => `<button class="${my === t ? 'on' : ''}" data-a="judgeSet" data-v="${t}">${t}<kbd>${i + 1}</kbd></button>`).join('')}</div>
        <div class="others">${my ? `<div class="op"><img class="fc" src="${IMG(PEOPLE.r1.img)}" alt="">이도현<span class="vote">${others[0]}</span></div><div class="op"><img class="fc" src="${IMG(PEOPLE.r2.img)}" alt="">최민서<span class="vote">${others[1]}</span></div>`
          : `<div class="fcs"><img class="fc blur" src="${IMG(PEOPLE.r1.img)}" alt=""><img class="fc blur" src="${IMG(PEOPLE.r2.img)}" alt=""></div><div class="lk">${ic('lock')}다른 판정은 내 판정 뒤에 열려요</div>`}</div>
        <div class="acts"><button class="wt" data-a="go" data-v="sheet">결과표</button><button class="bk ${my ? '' : 'off'}" data-a="next1">다음 사람 ${ic('arrow')}</button></div>
      </div>`,
    cards: `<div class="cards q" id="queue">${q}</div>`
  };
};

/* 한 명 결과표 (sheet2 · sheet16) */
V.sheet = () => {
  const p = C[S.sel1];
  const ev = evaluate(PRESETS[0]);
  const sorted = ev.rows.slice().sort((a, b) => b.ov - a.ov);
  const meIdx = p.id === 0 ? sorted.findIndex(r => r.c.me) : Math.min(46, p.id + 2);
  const bars = sorted.map((r, i) => `<div class="col"><i class="b ${i === meIdx ? 'hi' : i > meIdx ? 'f' : ''}" data-k="s${i}" style="height:${pct(r.ov, 45, 92)}%"></i></div>`).join('');
  const { sure, check, req } = sureCheck(p);
  const sc = scenesOf(p).slice(0, 3);
  const my = S.judge[p.id];
  const pred = Math.round(p.sc * .95);
  const W = {
    comp: () => `<div class="bd">${NAMES.map((n, i) => `<div class="cb"><span>${n}</span><div class="tr"><i class="${p.s[i] < req(i) ? 'lo' : ''}" style="width:${pct(p.s[i], 40, 100)}%"></i><u style="left:${pct(req(i), 40, 100)}%"></u></div><b>${p.s[i]}</b></div>`).join('')}</div>`,
    sure: () => `<div class="bd ls">${sure.map(i => `<div><i></i>${NAMES[i]} ${p.s[i]} · ${QUOTE[NAMES[i]][0]}</div>`).join('')}${check.map(i => `<div><i class="c"></i>${NAMES[i]} ${p.s[i]} · ${QUOTE[NAMES[i]][1]}</div>`).join('')}</div>`,
    pred: () => { const a = pred / 100 * 180; const rad = (180 - a) * Math.PI / 180; const x = 60 + 48 * Math.cos(rad), y = 62 - 48 * Math.sin(rad);
      return `<div class="bd"><div class="gauge"><svg viewBox="0 0 120 70"><path d="M12 62a48 48 0 0 1 96 0" fill="none" stroke="#eef0f3" stroke-width="9" stroke-linecap="round"/><path d="M12 62A48 48 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="#111418" stroke-width="9" stroke-linecap="round"/></svg><b>${pred}<span>%</span></b></div>
        <div class="gk"><div>적응<b>${p.s[3]}</b></div><div>성과<b>${Math.round((p.s[0] + p.s[2]) / 2)}</b></div><div>유지<b>${Math.round((p.s[4] + p.s[5]) / 2)}</b></div></div></div>`; },
    fit: () => { const team = [['김하린', COL.파랑, 24, 30, 4], ['박서연', COL.초록, 40, 22, 2], ['정유나', COL.파랑, 30, 62, 3], ['한승민', COL.노랑, 62, 70, 5], ['신재윤', COL.주황, 78, 40, 0]];
      return `<div class="bd fit"><span style="left:.6rem">닮음</span><span style="right:.6rem">보완</span>${team.map(t => `<div class="p" style="left:${t[2]}%;top:${t[3]}%"><img class="fc pc" style="--pc:${t[1]}" src="${IMG([4, 2, 3, 5, 0][team.indexOf(t)])}" alt=""></div>`).join('')}<div class="p me" style="left:58%;top:48%">${face(p, 'pc')}</div></div>`; },
    scene: () => `<div class="bd scn">${sc.map(s => `<div><time>${tstr(s.t)}</time>${QUOTE[NAMES[s.ci]][s.ok ? 0 : 1]}</div>`).join('')}</div>`,
    trait: () => `<div class="bd trait"><span class="x">호기심<b>92</b></span><span>자신감<b>78</b></span><span>전달력<b>71</b></span><span>꼼꼼함<b>69</b></span><span>속도<b>64</b></span></div>`,
    resume: () => `<div class="bd rv2"><div>팀 리드 2년<em>확인됨</em></div><div>실험 분석 담당 범위<em>면접에서 확인</em></div></div>`,
    past: () => `<div class="bd"><div class="past">${[['합격 A', 78], ['합격 B', 74], ['합격 C', 81], ['합격 D', 76], [p.name, p.sc]].map((x, i) => `<div class="${i === 4 ? 'me' : ''}"><i style="height:${pct(x[1], 50, 90)}%"></i>${x[0]}</div>`).join('')}</div></div>`
  };
  const on = S.sheet.on;
  const grid = on.length ? on.map(k => { const w = WIDGETS.find(x => x.k === k); return `<div class="w"><h3>${w.t}<small>${w.sub}</small></h3>${W[k]()}</div>`; }).join('') : `<div class="empty">패널을 켜 주세요</div>`;
  const rows = WIDGETS.map(w => `<div class="row ${on.includes(w.k) ? 'on' : ''}"><div class="rh" data-a="wTog" data-v="${w.k}"><span class="ri">${ic(w.ic)}</span><span class="rt"><b>${w.t}</b><small>${w.sub}</small></span>${tg(on.includes(w.k), 'wTog', w.k)}</div></div>`).join('');
  return {
    crumb: ['한 명 결과표', p.name, `양식 ${S.sheet.preset}`],
    title: `${p.name} 결과표`,
    mets: [met('응시', '12월 18일'), met('면접', '20분 · 12문항'), met('내 판정', my || '판정 전')],
    btn: `<button class="bk" data-a="go" data-v="judge">${ic('judge')}판정하러 가기</button>`,
    hero: `<div class="top"><div><div class="lb">${p.name} · 데이터 분석가 ${p.yrs}년<span class="badge">종합</span></div>
        <div class="big"><b data-n="${p.sc}">${p.sc}</b><span>점</span></div>
        <div class="sub">${p.line}</div></div>
        <div class="chips">${chip('48명 중', meIdx + 1 + '등')}${chip('상위', Math.round((meIdx + 1) / 48 * 100) + '%')}${chip('업무 예측', pred + '%')}</div></div>
      <div class="plot"><div class="bars">${bars}</div>
        <div class="mk" style="left:${(meIdx + .5) / 48 * 100}%;--stem:.6rem">${face(p)}${p.name}</div>
        <div class="axis"><span style="left:0">1등</span><span style="left:50%">24등</span><span style="left:98%">48등</span></div></div>`,
    panel: `<div class="ph"><h2>패널 고르기</h2><button class="icb" data-a="sheetPreset" data-v="HR" aria-label="되돌리기">${ic('reset')}</button></div>
      <div class="rows">${rows}</div>
      <div class="pf"><div class="seg">${Object.keys(SHEET_PRESET).map(k => `<button class="${S.sheet.preset === k ? 'on' : ''}" data-a="sheetPreset" data-v="${k}">${k}</button>`).join('')}</div>
      <div class="res"><small>보이는 패널</small><b>${on.length}<span>/ ${WIDGETS.length}</span></b></div>
      <div class="acts"><button class="wt" data-a="toast" data-v="PDF로 받았어요">PDF</button><button class="bk" data-a="toast" data-v="'${S.sheet.preset}' 양식으로 저장했어요">양식 저장</button></div></div>`,
    cards: `<div class="wg">${grid}</div>`,
    cls: 'sheet'
  };
};

/* 2차 준비 (sheet11 · sheet2 깊이 보기) */
V.prep = () => {
  const pid = P2[S.p2], p = C[pid];
  const sel = S.q2sel[pid];
  const minOf = q => S.q2min[`${pid}-${q.id}`] ?? q.m;
  const total = sel.reduce((a, id) => a + minOf(Q2.find(q => q.id === id)), 0);
  const sent = S.sent[pid];
  const cover = [['협업', ['q1', 'q4']], ['소통', ['q5']], ['이력서', ['q2', 'q7']]].map(([k, ids]) => [k, ids.some(id => sel.includes(id))]);
  const r = mulberry(50 + pid);
  let bi = 0;
  const groups = NAMES.map((n, i) => { const items = Array.from({ length: 9 }, () => Math.max(45, Math.min(97, p.s[i] + (r() - .5) * 22))); return { n, i, items }; });
  const bars = [];
  groups.forEach((g, gi) => {
    g.items.forEach(v => bars.push(`<div class="col ck" data-a="focus" data-v="${g.n}"><i class="b ${p.s[g.i] < 70 ? 'f' : ''} ${S.focus === g.n ? 'hi' : ''}" data-k="p${bi++}" style="height:${pct(v, 40, 100)}%"></i></div>`));
    if (gi < 5) bars.push(`<div style="flex:1.6"></div>`);
  });
  const unit = 100 / (6 * 9 + 5 * 1.6);
  const gx = gi => (gi * (9 + 1.6) + 4.5) * unit;
  const low = groups.slice().sort((a, b) => p.s[a.i] - p.s[b.i])[0];
  const rows = Q2.map(q => {
    const on = sel.includes(q.id), open = S.open2 === q.id && on;
    const dim = S.focus && q.comp !== S.focus;
    return `<div class="row ${on ? 'on' : ''} ${open ? 'open' : ''} ${dim ? 'dim' : ''} ${S.focus === q.comp ? 'lit' : ''}">
      <div class="rh" data-a="q2open" data-v="${q.id}"><span class="ri">${ic(q.ic)}</span><span class="rt"><b>${q.q}</b><small>${S.fromJ[`${pid}-${q.id}`] ? '1차에서 담음' : q.type} · ${q.comp}${on ? ` · ${minOf(q)}분` : ''}</small></span>${tg(on, 'q2tog', q.id)}</div>
      <div class="rx"><div><div class="rb">
        <div class="ln2"><span>시간</span>${stp(minOf(q), 'q2min', q.id, '분')}</div>
        <div class="qt"><b>꼬리 질문</b>${q.fu}</div>
        <div class="pair"><div><b>좋은 답</b>${q.good}</div><div><b>걱정 답</b>${q.bad}</div></div>
      </div></div></div></div>`;
  }).join('');
  const cards = P2.map((id, i) => {
    const c = C[id], s = S.q2sel[id], m = s.reduce((a, qid) => a + (S.q2min[`${id}-${qid}`] ?? Q2.find(q => q.id === qid).m), 0);
    return `<button class="cd ${i === S.p2 ? 'on' : ''}" data-a="p2" data-v="${i}"><div class="t"><span>${c.name}</span>${face(c, 'pc')}</div><div class="n">${s.length}<span>질문 · ${m}분</span></div>
      <div class="s"><span>12.${22 + (i > 2 ? 1 : 0)} ${['오후 2:00', '오후 3:00', '오후 4:00', '오전 10:00', '오전 11:00'][i]}</span><b>${S.sent[id] ? '보냄' : '초안'}</b></div><div class="pg"><i style="width:${Math.min(100, m / 40 * 100)}%"></i></div></button>`;
  });
  return {
    crumb: ['2차 면접', '질문지', `면접관 ${PEOPLE.i2.name} · ${PEOPLE.lead.name}`],
    title: `${p.name}에게 무엇을 물을까요`,
    mets: [met('면접', `12월 ${22 + (S.p2 > 2 ? 1 : 0)}일 ${['오후 2:00', '오후 3:00', '오후 4:00', '오전 10:00', '오전 11:00'][S.p2]}`), met('보냄', `${Object.keys(S.sent).length} / 5명`), met('1차 판정', S.judge[pid] || '통과')],
    btn: `<button class="bk" data-a="go" data-v="final">${ic('arrow')}최종 비교로</button>`,
    hero: `<div class="top"><div><div class="lb">${p.name} · 2차 면접<span class="badge ${sent ? 'dk' : ''}">${sent ? '보냄' : '초안'}</span></div>
        <div class="big"><b data-n="${total}">${total}</b><span>분</span><em>/</em><span>40분</span></div>
        <div class="sub"><b>${low.n} ${p.s[low.i]}</b>점이 가장 낮아요. 역량을 누르면 맞는 질문만 보여요.</div></div>
        <div class="chips">${cover.map(([k, ok]) => chip(k, ok ? '담음' : '빠짐')).join('')}</div></div>
      <div class="leg"><span><i></i>문항별 점수</span><span><i class="h"></i>요구 수준 아래</span><span><i class="ln"></i>요구 70</span></div>
      <div class="plot"><div class="bars" style="gap:.18rem;bottom:2.6rem">${bars.join('')}</div>
        <div class="hl" style="bottom:calc(2.6rem + (100% - 4.5rem) * ${pct(70, 40, 100) / 100})"><span>요구 70</span></div>
        <div class="mk ${S.focus ? 'sm' : ''}" style="--sb:2.6rem;left:${gx(low.i)}%;--stem:.9rem">${face(p)}${low.n} · 확인할 것</div>
        ${groups.map((g, gi) => `<div class="gl ${S.focus === g.n ? 'on' : ''}" style="left:${gx(gi)}%"><b>${p.s[g.i]}</b>${g.n}</div>`).join('')}
      </div>`,
    panel: `<div class="ph"><h2>질문 만들기</h2>${S.focus ? `<button class="icb" data-a="focus" data-v="${S.focus}" aria-label="필터 풀기">${ic('x')}</button>` : `<button class="icb" data-a="toast" data-v="추천 질문을 새로 받았어요">${ic('reset')}</button>`}</div>
      <div class="rows">${rows}</div>
      <div class="pf"><div class="imp"><div style="flex:1"><small>시간</small><div class="tr"><i class="${total > 40 ? 'o' : ''}" style="width:${Math.min(100, total / 40 * 100)}%"></i></div></div><b>${total} / 40분</b></div>
      <div class="res"><small>질문지</small><b>${sel.length}<span>질문</span></b></div>
      <div class="acts"><button class="wt" data-a="toast" data-v="질문지를 인쇄했어요">${ic('print')}인쇄</button><button class="bk" data-a="send2">${sent ? '다시 보내기' : '면접관에게 보내기'}</button></div></div>`,
    cards: `<div class="cards" style="grid-auto-columns:calc((100% - 4 * .75rem) / 5)">${cards.join('')}</div>`
  };
};

/* 최종 비교 (C셸 v3 최종 + 시나리오) */
const finScore = c => { let v = c.s.reduce((a, b) => a + b, 0) / 6; PRI.forEach(p => { if (S.fin.on[p.k]) v += p.f(c) * S.fin.w[p.k]; }); return v; };
const H = () => C[FIN[S.fin.pick].id];
const finBase = c => c.s.reduce((a, b) => a + b, 0) / 6;
V.final = () => {
  const F = S.fin;
  const scored = FIN.map(c => ({ c, v: finScore(c) }));
  const rank = c => 1 + scored.filter(x => x.v > finScore(c) + 1e-9).length;
  const cur = FIN[F.sel], p = C[cur.id];
  const v = finScore(cur);
  const teamAvg = TEAM.reduce((a, b) => a + b) / 6;
  const best = [0, 1, 2, 3, 4, 5].sort((a, b) => (cur.s[b] - Math.max(...FIN.filter(x => x !== cur).map(x => x.s[b]))) - (cur.s[a] - Math.max(...FIN.filter(x => x !== cur).map(x => x.s[a]))))[0];
  // 그룹 막대: 역량 6 × 후보 3
  const T = 4, GAP = 1.2, SG = 4; // 후보당 얇은 막대 4개, 후보 사이 1.2칸, 역량 사이 4칸
  const gw = 3 * T + 2 * GAP;
  const unit = 100 / (6 * gw + 5 * SG);
  const html = [];
  let k = 0;
  NAMES.forEach((n, i) => {
    FIN.forEach((c, j) => {
      for (let t = 0; t < T; t++) html.push(`<div class="col" style="flex:1"><i class="b ${j === F.sel ? '' : 'f'} ${j === F.sel ? 'hi' : ''}" data-k="f${k++}" style="height:${pct(c.s[i] - (t === 0 || t === T - 1 ? .6 : 0), 55, 92)}%"></i></div>`);
      if (j < 2) html.push(`<div style="flex:${GAP}"></div>`);
    });
    if (i < 5) html.push(`<div style="flex:${SG}"></div>`);
  });
  const gx = i => i * (gw + SG) * unit;
  const cx = (i, j) => gx(i) + (j * (T + GAP) + T / 2) * unit;
  const dashes = NAMES.map((n, i) => `<div class="dash" style="left:calc(${gx(i)}% - .3rem);width:calc(${gw * unit}% + .6rem);bottom:calc(2.6rem + (100% - 4.5rem) * ${pct(TEAM[i], 55, 92) / 100})"></div>`).join('');
  const rows = PRI.map(pr => {
    const on = F.on[pr.k], open = F.open === pr.k && on;
    return `<div class="row ${on ? 'on' : ''} ${open ? 'open' : ''}">
      <div class="rh" data-a="priOpen" data-v="${pr.k}"><span class="ri">${ic(pr.ic)}</span><span class="rt"><b>${pr.t}</b><small>${pr.sub}${on ? ` · 중요도 ${F.w[pr.k]}` : ''}</small></span>${tg(on, 'priOn', pr.k)}</div>
      <div class="rx"><div><div class="rb">
        <div class="ln2"><span>중요도</span><div class="seg" style="width:62%">${[1, 2, 3].map(w => `<button class="${F.w[pr.k] === w ? 'on' : ''}" data-a="priW" data-v="${pr.k}|${w}">${['보통', '높음', '최우선'][w - 1]}</button>`).join('')}</div></div>
        <div class="ln2"><span>후보별 영향</span><span style="display:flex;gap:.6rem">${FIN.map(c => `<b style="color:var(--ink);font-weight:650">${C[c.id].name} ${pr.f(c) * F.w[pr.k] >= 0 ? '+' : ''}${fmt(pr.f(c) * F.w[pr.k])}</b>`).join('')}</span></div>
      </div></div></div></div>`;
  }).join('');
  const votes = { 0: ['윤태오', '윤태오', '박서연'] };
  const cards = [
    `<div class="cd ghost"><div class="t"><span>우리 팀 평균</span><span class="badge">기준</span></div><div class="n">${fmt(teamAvg)}<span>점</span></div><div class="s"><span>데이터팀 7명</span></div><div class="pg"><i style="width:${pct(teamAvg, 60, 95)}%"></i></div></div>`,
    ...FIN.map((c, i) => { const s = finScore(c), d = s - finBase(c), pp = C[c.id];
      return `<button class="cd ${i === F.sel ? 'on' : ''}" data-a="finSel" data-v="${i}"><div class="t"><span>${pp.name}${F.done && i === F.pick ? ' · 확정' : ''}</span>${face(pp, 'pc')}</div><div class="n">${fmt(s)}<span>점 · ${rank(c)}위</span></div>
        <div class="s"><span>합류 ${c.wk ? c.wk + '주' : '바로'}</span><b>${d >= 0 ? '+' : ''}${fmt(d)}</b></div><div class="pg"><i style="width:${pct(s, 60, 95)}%"></i></div></button>`; })
  ];
  return {
    crumb: ['최종', '3명 비교', `${PEOPLE.lead.name} · ${PEOPLE.i2.name} · 오세린`],
    title: '누구와 함께할까요',
    mets: [met('후보', '48 → 3명'), met('2차 면접관', '3명'), met('마감', '12월 26일')],
    btn: `<button class="bk ${F.done ? '' : 'off'}" data-a="${F.done ? 'go' : 'toast'}" data-v="${F.done ? 'recap' : '먼저 한 명을 확정해요'}">${ic('send')}경영진 리캡</button>`,
    hero: `<div class="top"><div><div class="lb">${p.name} · 2차 합산${F.done && F.sel === F.pick ? '<span class="badge dk">확정</span>' : `<span class="badge">${rank(cur)}위</span>`}</div>
        <div class="big"><b data-n="${v}" data-d="1">${fmt(v)}</b><span>점</span></div>
        <div class="sub">세 명 중 <b>${NAMES[best]}</b>${jong(NAMES[best]) ? '이' : '가'} 가장 높아요. 합류는 ${cur.wk ? cur.wk + '주 뒤' : '바로'}예요.</div></div>
        <div class="chips">${chip('순위', rank(cur) + '위')}${chip('팀 평균 대비', (v - teamAvg >= 0 ? '+' : '') + fmt(v - teamAvg))}${chip('우선순위 영향', (v - finBase(cur) >= 0 ? '+' : '') + fmt(v - finBase(cur)))}</div></div>
      <div class="leg"><span><i></i>${p.name}</span><span><i style="opacity:.4"></i>다른 후보</span><span><i class="ln" style="border-top-style:solid"></i>팀 평균</span></div>
      <div class="plot"><div class="bars" style="bottom:2.6rem;gap:.14rem">${html.join('')}</div>${dashes}
        <div class="mk" style="--sb:2.6rem;left:${Math.max(5, cx(best, F.sel))}%;--stem:${(1 - pct(cur.s[best], 55, 92) / 100) * 6 + .4}rem">${face(p)}${NAMES[best]} ${cur.s[best]}</div>
        ${NAMES.map((n, i) => `<div class="gl ${i === best ? 'on' : ''}" style="left:${gx(i) + gw / 2 * unit}%"><b>${cur.s[i]}</b>${n}</div>`).join('')}
      </div>`,
    panel: `<div class="ph"><h2>우선순위 넣어 보기</h2><button class="icb" data-a="finReset" aria-label="되돌리기">${ic('reset')}</button></div>
      <div class="rows">${rows}
        <div class="sec">2차 면접관 의견</div>
        <div class="others">${F.done ? `<div class="op"><img class="fc" src="${IMG(PEOPLE.lead.img)}" alt="">강지후<span class="vote">윤태오</span></div><div class="op"><img class="fc" src="${IMG(PEOPLE.i2.img)}" alt="">김도윤<span class="vote">박서연</span></div>`
          : `<div class="fcs"><img class="fc blur" src="${IMG(PEOPLE.lead.img)}" alt=""><img class="fc blur" src="${IMG(PEOPLE.i2.img)}" alt=""></div><div class="lk">${ic('lock')}확정하면 열려요</div>`}</div>
      </div>
      <div class="pf"><div class="imp"><div style="flex:1"><small>${p.name} · 우선순위 반영</small><div class="tr"><i style="width:${pct(v, 60, 95)}%"></i></div></div><b>${(v - finBase(cur) >= 0 ? '+' : '') + fmt(v - finBase(cur))}</b></div>
      <div class="res"><small>1위</small><b>${C[scored.slice().sort((a, b) => b.v - a.v)[0].c.id].name}<span>${fmt(Math.max(...scored.map(x => x.v)))}점</span></b></div>
      <div class="acts"><button class="wt" data-a="toast" data-v="우선순위를 저장했어요">저장</button>${F.done ? `<button class="bk" data-a="go" data-v="recap">리캡 만들기 ${ic('arrow')}</button>` : `<button class="bk hold" data-hold="fin"><span>길게 눌러 ${p.name} 확정</span></button>`}</div></div>`,
    cards: `<div class="cards">${cards.join('')}</div>`
  };
};

/* 경영진 리캡 */
const RC = [
  { k: 'stage', t: '단계별 숫자', sub: '48 → 12 → 5 → 3 → 1', ic: 'compare' },
  { k: 'hire', t: '합격자 한 장', sub: '결과 한 문장', ic: 'people' },
  { k: 'voice', t: '면접관 의견', sub: '6명 · 최종 의견 3줄', ic: 'ask' },
  { k: 'why', t: '탈락 이유 분포', sub: '역량별 미달 수', ic: 'grid' },
  { k: 'pdf', t: 'PDF 받기', sub: '리캡 안에 버튼으로', ic: 'doc' }
];
const funnelBars = () => {
  const ev = evaluate(PRESETS[0]);
  const sorted = ev.rows.slice().sort((a, b) => b.ov - a.ov);
  // 단계: 0 합격, 1~2 최종, 3~4 2차, 5~11 1차 통과, 나머지 탈락
  const stage = i => i === 0 ? 4 : i < 3 ? 3 : i < 5 ? 2 : i < 12 ? 1 : 0;
  return sorted.map((r, i) => `<div class="col"><i class="b ${['f', 'm', '', '', 'hi'][stage(i)]}" style="height:${[22, 46, 64, 80, 96][stage(i)] - (i % 3) * 2}%" data-k="r${i}"></i></div>`).join('');
};
const funnelMarks = () => [[0, 1, H().name, true], [8, 12, '1차 통과 12'], [30, 48, '1차 탈락 36']].map(([i, n, t, f]) => `<div class="mk ${f ? '' : 'sm'}" style="left:${Math.max(3, (i + .5) / 48 * 100)}%;--stem:.5rem">${f ? face(H()) : ''}${t}</div>`).join('');
V.recap = () => {
  const R = S.recap;
  const rows = RC.map(r => {
    const on = R.on[r.k], open = R.open === r.k && on;
    const body = r.k === 'hire' ? `<div class="qt"><b>결과 한 문장</b>${H().line}</div>` : r.k === 'voice' ? `<div class="qt"><b>강지후 · 데이터팀 리드</b>“문제를 끝까지 파는 힘은 팀에 없던 거예요.”</div>` : r.k === 'pdf' ? `<div class="ln2"><span>파일</span><b style="color:var(--ink)">데이터분석가-채용-리캡.pdf</b></div>` : r.k === 'stage' ? `<div class="ln2"><span>기간</span><b style="color:var(--ink)">12월 4일 – 12월 26일</b></div>` : `<div class="ln2"><span>가장 많은 미달</span><b style="color:var(--ink)">협업 14명</b></div>`;
    return `<div class="row ${on ? 'on' : ''} ${open ? 'open' : ''}"><div class="rh" data-a="rcOpen" data-v="${r.k}"><span class="ri">${ic(r.ic)}</span><span class="rt"><b>${r.t}</b><small>${r.sub}</small></span>${tg(on, 'rcOn', r.k)}</div>
      <div class="rx"><div><div class="rb">${body}</div></div></div></div>`;
  }).join('');
  const stages = [['1차 통과', 12, '명', '48명 중', 12 / 48, 'stage'], ['2차 면접', 5, '명', '12.22–12.23', 5 / 48, 'stage'], ['최종 비교', 3, '명', '12.26', 3 / 48, 'stage'], ['합격', 1, '명', '윤태오', 1 / 48, 'hire']];
  return {
    crumb: ['보고', '경영진 리캡', '받는 사람 2명'],
    title: '채용 결과를 한 링크로 보내요',
    mets: [met('기간', '12.04 – 12.26'), met('참여 면접관', '6명'), met('합격', S.fin.done ? H().name : '확정 전')],
    btn: `<button class="bk" data-a="rcPrev">${ic('expand')}받는 화면 보기</button>`,
    hero: `<div class="top"><div><div class="lb">데이터 분석가 채용<span class="badge ${R.sent ? 'dk' : ''}">${R.sent ? '보냄' : '초안'}</span></div>
        <div class="big"><b>48</b><em>→</em><b data-n="1">1</b><span>명</span></div>
        <div class="sub"><b>${H().name}</b>${jong(H().name) ? '으로' : '로'} 정했어요. ${H().line.split('. ')[0]}.</div></div>
        <div class="chips">${chip('1차 통과', '12명')}${chip('2차', '5명')}${chip('기간', '22일')}</div></div>
      <div class="leg"><span><i></i>최종까지</span><span><i style="opacity:.45"></i>1차 통과</span><span><i class="h"></i>1차 탈락</span></div>
      <div class="plot"><div class="bars">${funnelBars()}</div>${funnelMarks()}
        <div class="axis"><span style="left:0">합격</span><span style="left:5%">최종</span><span style="left:9%">2차</span><span style="left:25%">1차</span><span style="left:97%">48명</span></div></div>`,
    panel: `<div class="ph"><h2>리캡에 담을 것</h2><button class="icb" data-a="rcPrev" aria-label="미리 보기">${ic('expand')}</button></div>
      <div class="rows">${rows}</div>
      <div class="pf"><div class="others" style="justify-content:space-between"><div class="op"><span class="fc ini" style="--pc:#cfd4db">대</span>대표<span class="fc ini" style="--pc:#cfd4db;margin-left:.4rem">C</span>CTO</div><div class="op" style="color:var(--g2)">${ic('link')}링크 하나</div></div>
      <div class="res"><small>담은 것</small><b>${Object.values(R.on).filter(Boolean).length}<span>/ ${RC.length}</span></b></div>
      <div class="acts"><button class="wt" data-a="rcPrev">미리 보기</button><button class="bk" data-a="rcSend">${R.sent ? '다시 보내기' : '링크 보내기'}</button></div></div>`,
    cards: `<div class="cards">${stages.map(s => `<button class="cd" data-a="rcOpen" data-v="${s[5]}"><div class="t"><span>${s[0]}</span>${s[0] === '합격' ? face(H(), 'pc') : `<span class="badge">${Math.round(s[4] * 100)}%</span>`}</div><div class="n">${s[1]}<span>${s[2]}</span></div><div class="s"><span>${s[3]}</span></div><div class="pg"><i style="width:${s[4] * 100}%"></i></div></button>`).join('')}</div>`
  };
};

/* ───────── 그리기 ───────── */
let lastScr = null;
const numPrev = {};
function render() {
  const v = V[S.scr]();
  const changed = lastScr !== S.scr;
  const prevH = {};
  if (!changed) document.querySelectorAll('[data-k]').forEach(e => prevH[e.dataset.k] = e.style.height);
  const qs = $('#queue')?.scrollLeft;
  $('#steps').innerHTML = STEPS.map((s, i) => { const idx = STEPS.findIndex(x => x.k === S.scr); return `<button class="${s.k === S.scr ? 'on' : ''} ${idx > i ? 'dn' : ''}" data-a="go" data-v="${s.k}"><i>${i + 1}</i>${s.t}</button>`; }).join('');
  $('#rail').innerHTML = RAIL.map((r, i) => `${i === 1 ? '<span class="gap"></span>' : ''}<button class="${r.k === S.scr ? 'on' : ''}" data-a="go" data-v="${r.k}" data-tip="${r.t}" aria-label="${r.t}">${ic(r.ic)}</button>`).join('') +
    `<button class="bt" data-a="toast" data-v="설정은 준비 중이에요" data-tip="설정" aria-label="설정">${ic('gear')}</button>`;
  $('#head').innerHTML = `<div class="tt"><div class="crumb">${v.crumb.map((c, i) => i ? `<span>·</span><b>${c}</b>` : `<span>${c}</span>`).join('')}</div><h1>${v.title}</h1></div><div class="mets">${v.mets.join('')}</div>${v.btn}`;
  const view = $('#view');
  view.className = 'view ' + (v.cls || '') + (changed ? ' in' : '');
  view.innerHTML = `<section class="hero">${v.hero}</section><aside class="panel">${v.panel}</aside>${v.cards}`;
  // 막대 높이 이어서 움직이기
  const ks = document.querySelectorAll('#view [data-k]');
  ks.forEach((e, i) => {
    const to = e.style.height;
    const from = changed ? '0%' : prevH[e.dataset.k];
    if (from == null || from === to) return;
    e.style.transition = 'none'; e.style.height = from; void e.offsetHeight;
    e.style.transition = ''; if (changed) e.style.transitionDelay = (i * 7) + 'ms';
    e.style.height = to;
  });
  // 큰 숫자 이어서 바꾸기
  document.querySelectorAll('#view [data-n]').forEach(e => {
    const key = S.scr + (e.closest('.big') ? 'big' : '');
    const to = +e.dataset.n, dec = e.dataset.d ? 1 : 0;
    const from = changed ? 0 : (numPrev[key] ?? to);
    numPrev[key] = to;
    if (from === to) return;
    const t0 = performance.now();
    const step = now => { const k = Math.min(1, (now - t0) / 600), ee = 1 - Math.pow(1 - k, 3); const val = from + (to - from) * ee; e.textContent = dec ? fmt(val) : Math.round(val); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  if (S.scr === 'judge') { const q = $('#queue'); if (q) { if (qs != null && !changed) { q.style.scrollBehavior = 'auto'; q.scrollLeft = qs; q.style.scrollBehavior = ''; } const on = q.querySelector('.cd.on'); if (on) { const l = on.offsetLeft - q.offsetLeft, r = l + on.offsetWidth; if (l < q.scrollLeft || r > q.scrollLeft + q.clientWidth) q.scrollLeft = l - q.clientWidth / 2 + on.offsetWidth / 2; } } }
  lastScr = S.scr;
  renderOv();
}

/* 덮개: 인트로 · 몰입해서 보기 · 리캡 미리 보기 */
function renderOv() {
  const ov = $('#ov');
  if (S.intro) {
    const ev = evaluate(PRESETS[0]);
    const sorted = ev.rows.slice().sort((a, b) => b.ov - a.ov);
    ov.innerHTML = `<div class="ov"><section class="hero intro"><div class="top"><div><div class="lb">12월 18일 · 데이터 분석가 채용<span class="badge">처음 도착</span></div>
      <div class="big"><b data-n="48" id="introN">48</b><span>명</span></div><h2>1차 결과가 도착했어요</h2></div></div>
      <div class="plot"><div class="bars">${sorted.map((r, i) => `<div class="col"><i class="b ${i > 30 ? 'f' : ''}" style="height:0%;transition-delay:${200 + i * 18}ms" data-h="${pct(r.ov, 45, 92)}"></i></div>`).join('')}</div></div>
      <div class="ft"><div class="fcs">${[1, 2, 3, 4, 5].map(n => `<img src="${IMG(n)}" alt="">`).join('')}</div><small>윤태오 외 47명 · 영상 면접 20분</small><button class="bk" style="margin-left:auto" data-a="introClose">결과 보기 ${ic('arrow')}</button></div></section></div>`;
    requestAnimationFrame(() => requestAnimationFrame(() => ov.querySelectorAll('[data-h]').forEach(e => e.style.height = e.dataset.h + '%')));
    return;
  }
  if (S.imm) {
    const queue = C.filter(p => !S.judge[p.id]);
    const cur = queue[0], nxt = queue[1];
    const cardH = (p, back) => {
      if (!p) return '';
      const { sure, check } = sureCheck(p);
      return `<div class="card ${back ? 'back' : ''}" ${back ? '' : 'id="card"'}><div class="ph2" style="--pc:${p.c}">${p.img != null ? `<img src="${IMG(p.img)}" alt="">` : `<span class="ini">${p.name[0]}</span>`}<i style="background:${p.c}"></i></div>
        <div class="tx"><div class="nm">${p.name}<small>데이터 분석가 ${p.yrs}년</small></div><div class="big"><b>${p.sc}</b><span>점</span></div><div class="one">${p.line}</div>
        <div class="tags">${sure.map(i => `<span>${NAMES[i]} ${p.s[i]}</span>`).join('')}${check.map(i => `<span class="c">${NAMES[i]} ${p.s[i]}</span>`).join('')}</div></div><div class="stamp" id="stamp"></div></div>`;
    };
    ov.innerHTML = `<div class="ov"><div class="imm"><div class="hd"><b>몰입해서 보기</b><div class="pgs">${C.map(p => `<i class="${S.judge[p.id] ? 'd' : p === cur ? 'c' : ''}"></i>`).join('')}</div><span>남은 ${queue.length}명</span></div>
      <div class="deck">${cur ? cardH(nxt, true) + cardH(cur) : `<section class="hero" style="position:absolute;inset:0;justify-content:center;align-items:center;text-align:center"><div class="big" style="justify-content:center"><b>${C.length}</b><span>명 판정</span></div><div class="sub">모두 끝냈어요</div></section>`}</div>
      <div class="jg">${cur ? ['탈락', '보류', '통과'].map((t, i) => `<button data-a="immSet" data-v="${t}">${i === 0 ? ic('back') : i === 2 ? '' : ''}${t}${i === 2 ? ic('arrow') : ''}<kbd>${['←', '↓', '→'][i]}</kbd></button>`).join('') : `<span></span><button class="on" data-a="immClose">목록으로</button><span></span>`}</div></div>
      <button class="x" data-a="immClose" aria-label="닫기">${ic('x')}</button></div>`;
    bindDrag();
    return;
  }
  if (S.recap.prev) {
    const R = S.recap.on;
    ov.innerHTML = `<div class="ov"><div class="rc"><div class="rtb">${ic('link')}<span class="url">리캡 링크 · 데이터 분석가 채용</span><button class="bk" style="height:2.1rem" data-a="toast" data-v="PDF를 받았어요" ${R.pdf ? '' : 'disabled style="display:none"'}>${ic('doc')}PDF 받기</button></div>
      <div class="rbd"><div class="crumb"><span>경영진 리캡</span><span>·</span><b>12월 26일</b></div><h2>데이터 분석가, ${H().name}${jong(H().name) ? '으로' : '로'} 정했어요</h2>
      ${R.stage ? `<section class="hero"><div class="top"><div><div class="lb">48명 중 1명</div><div class="big"><b>48</b><em>→</em><b>1</b><span>명</span></div></div><div class="chips">${chip('1차 통과', '12명')}${chip('2차', '5명')}${chip('최종', '3명')}</div></div><div class="plot"><div class="bars">${funnelBars()}</div>${funnelMarks()}</div></section>` : ''}
      <div class="three">${R.hire ? `<div class="cd"><div class="t"><span>합격 · ${H().name}</span>${face(H(), 'pc')}</div><div class="n">${fmt(finScore(FIN[S.fin.pick]))}<span>점</span></div><div class="s" style="white-space:normal"><span>${H().line}</span></div></div>` : ''}
        ${R.voice ? `<div class="cd"><div class="t"><span>면접관 의견</span><img class="fc" src="${IMG(9)}" alt=""></div><div class="s" style="white-space:normal;font-size:.8rem;color:var(--g1);line-height:1.5"><span>“문제를 끝까지 파는 힘은 팀에 없던 거예요.” · 강지후</span></div><div class="s" style="white-space:normal;font-size:.8rem;color:var(--g1);line-height:1.5"><span>“협업 방식은 온보딩 때 같이 잡아요.” · 김도윤</span></div></div>` : ''}
        ${R.why ? `<div class="cd"><div class="t"><span>탈락 이유</span></div>${NAMES.map((n, i) => `<div class="cb"><span>${n}</span><div class="tr"><i style="width:${[30, 22, 26, 18, 34, 48][i]}%"></i></div><b>${[9, 6, 8, 5, 10, 14][i]}</b></div>`).join('')}</div>` : ''}</div></div></div>
      <button class="x" data-a="rcPrevClose" aria-label="닫기">${ic('x')}</button></div>`;
    return;
  }
  ov.innerHTML = '';
}

/* 카드 끌어서 판정 */
function bindDrag() {
  const card = $('#card'); if (!card) return;
  let x0 = 0, y0 = 0, dx = 0, dy = 0, on = false;
  const stamp = $('#stamp');
  card.addEventListener('pointerdown', e => { on = true; x0 = e.clientX; y0 = e.clientY; card.setPointerCapture(e.pointerId); card.style.transition = 'none'; });
  card.addEventListener('pointermove', e => {
    if (!on) return; dx = e.clientX - x0; dy = e.clientY - y0;
    card.style.transform = `translate(${dx}px,${dy * .3}px) rotate(${dx / 25}deg)`;
    const t = dx > 80 ? '통과' : dx < -80 ? '탈락' : dy > 80 ? '보류' : '';
    stamp.textContent = t; stamp.style.opacity = t ? 1 : 0; stamp.style.transform = t ? 'scale(1)' : 'scale(.8)';
  });
  const up = () => {
    if (!on) return; on = false; card.style.transition = '';
    const t = dx > 120 ? '통과' : dx < -120 ? '탈락' : dy > 120 ? '보류' : '';
    if (t) fly(t, dx, dy); else { card.style.transform = ''; stamp.style.opacity = 0; }
    dx = dy = 0;
  };
  card.addEventListener('pointerup', up); card.addEventListener('pointercancel', up);
}
function fly(t, dx = 0, dy = 0) {
  const card = $('#card'); const cur = C.find(p => !S.judge[p.id]); if (!card || !cur) return;
  const vx = t === '통과' ? 1 : t === '탈락' ? -1 : 0;
  card.style.transform = `translate(${vx * 900}px,${t === '보류' ? 600 : dy * .3}px) rotate(${vx * 25}deg)`; card.style.opacity = 0;
  const st = $('#stamp'); st.textContent = t; st.style.opacity = 1;
  setTimeout(() => { S.judge[cur.id] = t; S.sel1 = cur.id; toast(`${cur.name} · ${t}`); render(); }, 320);
}

/* ───────── 동작 ───────── */
let toastT;
function toast(m) { const t = $('#toast'); t.querySelector('span').textContent = m; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1900); }
const A = {
  go: v => { S.scr = v; S.focus = null; render(); },
  toast: v => toast(v),
  intro: () => { S.intro = true; renderOv(); },
  introClose: () => { S.intro = false; try { localStorage.setItem('flow.intro.seen', '1'); } catch (e) {} renderOv(); },
  homeOpen: v => { S.homeOpen = S.homeOpen === v ? null : v; render(); },
  critOpen: v => { const k = v === 'cut' ? 'cut' : +v; if (k !== 'cut' && !S.crit.on[k]) return; S.crit.open = S.crit.open === k ? null : k; render(); },
  critOn: v => { const i = +v; S.crit.on[i] = S.crit.on[i] ? 0 : 1; if (!S.crit.on.some(Boolean)) { S.crit.on[i] = 1; toast('역량을 하나는 남겨요'); return; } S.crit.open = S.crit.on[i] ? i : S.crit.open; render(); },
  critReq: v => { const [i, d] = v.split('|').map(Number); S.crit.req[i] = Math.max(50, Math.min(90, S.crit.req[i] + d * 5)); render(); },
  critW: v => { const [i, w] = v.split('|').map(Number); S.crit.w[i] = w; render(); },
  critCut: v => { const d = +v.split('|')[1]; S.crit.cut = Math.max(60, Math.min(85, S.crit.cut + d)); render(); },
  critN: v => { const d = +v.split('|')[1]; S.crit.n = Math.max(0, Math.min(3, S.crit.n + d)); render(); },
  critPreset: v => { const o = S.crit.open; S.crit = Object.assign(clone(PRESETS[+v]), { open: o }); render(); },
  critReset: () => { S.crit = Object.assign(clone(S.applied), { open: S.crit.open }); render(); toast('저장한 기준으로 되돌렸어요'); },
  critSave: () => { const m = PRESETS.find(p => JSON.stringify(p.on) === JSON.stringify(S.crit.on) && JSON.stringify(p.req) === JSON.stringify(S.crit.req) && JSON.stringify(p.w) === JSON.stringify(S.crit.w) && p.cut === S.crit.cut && p.n === S.crit.n);
    if (!m) { const mine = { k: 'mine', label: '내 기준', by: 'lead', on: S.crit.on.slice(), req: S.crit.req.slice(), w: S.crit.w.slice(), cut: S.crit.cut, n: S.crit.n }; const at = PRESETS.findIndex(p => p.k === 'mine'); if (at >= 0) PRESETS[at] = mine; else PRESETS[3] = mine; S.critSaved = 'mine'; } else S.critSaved = m.k;
    S.applied = clone(S.crit); render(); toast('기준을 저장했어요. 1차 판정에 바로 반영돼요'); },
  sel1: v => { S.sel1 = +v; S.scene = 0; render(); },
  scene: v => { const i = +v; if (i >= 0) { S.scene = i; render(); } },
  ask: v => { const k = `${S.sel1}-${v}`; S.ask[k] = !S.ask[k];
    const q = Q2.find(x => x.comp === NAMES[+v]); const sel = S.q2sel[S.sel1];
    if (q && sel) { const fk = `${S.sel1}-${q.id}`; if (S.ask[k] && !sel.includes(q.id)) { sel.push(q.id); S.fromJ[fk] = 1; } else if (!S.ask[k] && S.fromJ[fk]) { sel.splice(sel.indexOf(q.id), 1); delete S.fromJ[fk]; } }
    render(); if (S.ask[k]) toast('2차 질문지에 담았어요'); },
  judgeSet: v => { const p = C[S.sel1]; S.judge[p.id] = S.judge[p.id] === v ? undefined : v; if (!S.judge[p.id]) delete S.judge[p.id]; render(); },
  next1: () => { if (!S.judge[S.sel1]) { toast('먼저 판정해요'); return; } const n = C.find(p => !S.judge[p.id] && p.id > S.sel1) || C.find(p => !S.judge[p.id]); if (!n) { toast('모두 판정했어요'); return; } S.sel1 = n.id; S.scene = 0; render(); },
  imm: () => { S.imm = true; renderOv(); },
  immClose: () => { S.imm = false; render(); },
  immSet: v => fly(v),
  p2: v => { S.p2 = +v; S.open2 = null; render(); },
  q2open: v => { const sel = S.q2sel[P2[S.p2]]; if (!sel.includes(v)) return; S.open2 = S.open2 === v ? null : v; render(); },
  q2tog: v => { const sel = S.q2sel[P2[S.p2]]; const i = sel.indexOf(v); if (i >= 0) sel.splice(i, 1); else { sel.push(v); S.open2 = v; } render(); },
  q2min: v => { const [id, d] = v.split('|'); const k = `${P2[S.p2]}-${id}`; const q = Q2.find(x => x.id === id); S.q2min[k] = Math.max(2, Math.min(15, (S.q2min[k] ?? q.m) + +d)); render(); },
  focus: v => { S.focus = S.focus === v ? null : v; render(); },
  send2: () => { const id = P2[S.p2]; S.sent[id] = true; render(); toast(`${C[id].name} 질문지를 보냈어요`); },
  finSel: v => { S.fin.sel = +v; render(); },
  priOpen: v => { if (!S.fin.on[v]) return; S.fin.open = S.fin.open === v ? null : v; render(); },
  priOn: v => { S.fin.on[v] = S.fin.on[v] ? 0 : 1; if (S.fin.on[v]) S.fin.open = v; render(); },
  priW: v => { const [k, w] = v.split('|'); S.fin.w[k] = +w; render(); },
  finReset: () => { S.fin.on = { an: 1, co: 0, fast: 0, lead: 0 }; S.fin.w = { an: 2, co: 1, fast: 1, lead: 1 }; render(); },
  rcOpen: v => { if (!S.recap.on[v]) { S.recap.on[v] = 1; } S.recap.open = S.recap.open === v ? null : v; render(); },
  rcOn: v => { S.recap.on[v] = S.recap.on[v] ? 0 : 1; if (S.recap.on[v]) S.recap.open = v; render(); },
  rcPrev: () => { S.recap.prev = true; renderOv(); },
  rcPrevClose: () => { S.recap.prev = false; renderOv(); },
  rcSend: () => { if (!S.fin.done) { toast('최종 확정 뒤에 보내요'); return; } S.recap.sent = true; render(); toast('대표 · CTO에게 리캡 링크를 보냈어요'); },
  wTog: v => { const on = S.sheet.on; const i = on.indexOf(v); if (i >= 0) on.splice(i, 1); else on.push(v); S.sheet.preset = '직접'; render(); },
  sheetPreset: v => { S.sheet.on = SHEET_PRESET[v].slice(); S.sheet.preset = v; render(); }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-a]'); if (!el || el.disabled) return;
  const f = A[el.dataset.a]; if (f) { e.stopPropagation(); f(el.dataset.v, el); }
});
// 길게 눌러 확정
let holdT = null, holdRaf = null;
document.addEventListener('pointerdown', e => {
  const el = e.target.closest('[data-hold]'); if (!el) return;
  const t0 = performance.now();
  const tick = now => { const k = Math.min(1, (now - t0) / 1100); el.style.setProperty('--h', k); if (k < 1) holdRaf = requestAnimationFrame(tick); else { S.fin.done = true; S.fin.pick = S.fin.sel; render(); toast(H().name + '님으로 확정했어요. 면접관 의견이 열렸어요'); } };
  holdRaf = requestAnimationFrame(tick);
  const stop = () => { cancelAnimationFrame(holdRaf); el.style.setProperty('--h', 0); document.removeEventListener('pointerup', stop); };
  document.addEventListener('pointerup', stop);
});
// 키보드
document.addEventListener('keydown', e => {
  if (S.imm) { if (e.key === 'ArrowRight') fly('통과'); else if (e.key === 'ArrowLeft') fly('탈락'); else if (e.key === 'ArrowDown') fly('보류'); else if (e.key === 'Escape') A.immClose(); return; }
  if (e.key === 'Escape') { if (S.recap.prev) A.rcPrevClose(); if (S.intro) A.introClose(); return; }
  if (S.scr === 'judge' && ['1', '2', '3'].includes(e.key)) A.judgeSet(['통과', '보류', '탈락'][+e.key - 1]);
});
// 아래 목록 가로 휠
document.addEventListener('wheel', e => { const q = e.target.closest('.cards'); if (q && Math.abs(e.deltaY) > Math.abs(e.deltaX) && q.scrollWidth > q.clientWidth) { q.style.scrollBehavior = 'auto'; q.scrollLeft += e.deltaY; q.style.scrollBehavior = ''; e.preventDefault(); } }, { passive: false });

/* 시작 */
const qp = new URLSearchParams(location.search);
if (qp.get('s') && V[qp.get('s')]) S.scr = qp.get('s');
if (qp.get('done')) S.fin.done = true;
let seen = false; try { seen = !!localStorage.getItem('flow.intro.seen'); } catch (e) {}
S.intro = qp.get('intro') === '1' || (!seen && !qp.get('s'));
render();
})();
