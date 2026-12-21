/* 패널 부품 — panels/index.html의 시각 언어(역량 범위 · 영상 흐름 · 면접관 갈림 · 질문 바구니 · 비교)를 옮겨 왔어요.
   패널 하나 = 결과표의 질문 하나. 모두 rem 단위예요. */
const GL = {
  profile: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>',
  range: '<path d="M4 6.5h16M4 12h16M4 17.5h16" stroke-opacity=".35"/><path d="M8 6.5h7M10 12h8M6 17.5h6" stroke-width="3"/>',
  evidence: '<path d="M5 5.5h14v10H10l-4 3.5v-3.5H5z"/><path d="M8.5 9.5h7M8.5 12.5h4"/>',
  video: '<path d="M3.5 17h17"/><circle cx="7" cy="17" r="1.5" fill="currentColor"/><circle cx="14" cy="17" r="1.5"/><path d="M9 5.5l6 3.5-6 3.5z"/>',
  judges: '<path d="M4 7h16M4 12h16M4 17h16" stroke-opacity=".35"/><circle cx="9" cy="7" r="1.8" fill="currentColor"/><circle cx="15" cy="12" r="1.8"/><circle cx="7" cy="17" r="1.8"/>',
  questions: '<path d="M4.5 9h15l-1.6 10.5H6.1z"/><path d="M8.5 9l2-4.5M15.5 9l-2-4.5"/>',
  rank: '<path d="M4 19h16"/><circle cx="6" cy="15.5" r="1.4"/><circle cx="9.5" cy="14" r="1.4"/><circle cx="13" cy="11" r="1.4"/><circle cx="16.5" cy="8.5" r="1.6" fill="currentColor"/><circle cx="19.5" cy="6" r="1.6" fill="currentColor"/>',
  compare: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>',
  dist: '<path d="M4 19.5h16"/><path d="M6 19.5v-4M9 19.5v-8M12 19.5v-11M15 19.5v-7M18 19.5v-3"/>',
  decision: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8.5 12l2.4 2.4 4.6-4.8"/>',
  recap: '<path d="M6 3.5h8.5l3.5 3.5v13.5H6z"/><path d="M9 11h6M9 14.5h6M9 18h3.5"/>',
};
const ICS = {
  mic: '<rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v2.5"/>',
  kb: '<rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M7 10.5h.01M10.3 10.5h.01M13.7 10.5h.01M17 10.5h.01M8 14h8"/>',
  x: '<path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/>',
  say: '<path d="M4 6.5h16v9H11l-4 3.5v-3.5H4z"/>',
  link: '<path d="M9 15l6-6"/><path d="M11 6.5l1.6-1.6a4 4 0 0 1 5.6 5.6l-1.6 1.6"/><path d="M13 17.5l-1.6 1.6a4 4 0 0 1-5.6-5.6l1.6-1.6"/>',
  dl: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
  vid: '<rect x="3.5" y="6" width="12" height="12" rx="2"/><path d="M15.5 10.5l5-3v9l-5-3"/>',
  test: '<rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4"/>',
  memo: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 19.5c1.2-3.4 3.8-5 7-5s5.8 1.6 7 5"/>',
  doc: '<path d="M6 3.5h8.5l3.5 3.5v13.5H6z"/><path d="M14.5 3.5V7H18"/>',
  undo: '<path d="M9 7.5L5 11.5l4 4"/><path d="M5 11.5h9a5 5 0 0 1 0 10h-2"/>',
};
const svg = (p, c = 'i') => `<svg class="${c}" viewBox="0 0 24 24">${p}</svg>`;
const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
const av = (p, cls = '') => p.img ? `<img class="av ${cls}" src="../sheet2/img/${p.img}.jpg" alt="">` : `<span class="av ini ${cls}">${p.n.slice(1)}</span>`;
const tdot = p => `<i class="td" style="background:${TYPE[p.t][1]}"></i>`;
// 낮을수록 연라벤더, 높을수록 블루 (panels heat()와 같은 줄기)
function heat(v) {
  const t = Math.max(0, Math.min(1, (v - 55) / 33));
  const a = [237, 236, 252], b = [36, 104, 242];
  return `rgb(${a.map((x, i) => Math.round(x + (b[i] - x) * t)).join(',')})`;
}
const X = (v, lo = 40, hi = 100) => (v - lo) / (hi - lo) * 100;

const PANELS = {
  /* 사람 요약 */
  profile: a => {
    const p = P(a.person), ov = OTHER_VERDICT[p.n] || ['', '', ''];
    return {
      t: `${p.n} 결과 요약`, s: '1차 면접 단계',
      h: `<div class="pf">
        <div class="pf-id">${av(p, 'xl')}<div><b>${p.n}</b><span class="tag">${tdot(p)}${TYPE[p.t][0]}</span><small>${p.day} 응시 · ${JOB}</small></div></div>
        <div class="pf-k">
          <div><small>직무 적합도</small><b>${p.fit}<em>%</em></b><span>48명 중 ${PEOPLE.filter(q => q.fit > p.fit).length + 1}위</span></div>
          <div><small>종합 점수</small><b>${p.tot}<em>점</em></b><span>48명 중 ${rankOf(p)}위</span></div>
        </div>
        <div class="pf-j">${JUD.map((j, i) => `<span><img src="../sheet2/img/${j[1]}.jpg" alt="">${j[0]}<b class="${ov[i] ? '' : 'none'}">${ov[i] || '아직'}</b></span>`).join('')}</div>
      </div>`,
    };
  },
  /* 48명 속 위치 (panels q1 역량 범위) */
  range: a => {
    const p = P(a.person);
    return {
      t: '48명 속 위치', s: `${p.n} · 역량 6개`,
      h: `<div class="lg"><span><i class="k-me"></i>${p.n}</span><span><i class="k-bd"></i>가운데 50%</span><span><i class="k-rq"></i>요구 ${REQ}</span></div>
      <div class="rg">${CN.map((c, i) => {
        const [avg, lo, hi] = CR[c], v = p.s[i];
        return `<div class="rg-r ${a.comp === c ? 'hl' : ''}"><div class="rg-n"><b>${c}</b><small>평균 ${avg}</small></div><div class="rg-t"><i class="tr0"></i><i class="bd grow" style="left:${X(lo)}%;width:${X(hi) - X(lo)}%"></i><i class="avg" style="left:${X(avg)}%"></i><i class="rq" style="left:${X(REQ)}%"></i><span class="me ${v < REQ ? 'lo' : ''}" style="left:${X(v)}%">${v}</span></div></div>`;
      }).join('')}
      <div class="rg-x"><span></span><div>${[40, 55, 70, 85, 100].map(x => `<em style="left:${X(x)}%">${x}</em>`).join('')}</div></div></div>`,
    };
  },
  /* 역량 근거 모음 */
  evidence: a => {
    const p = P(a.person), ev = evidence(p, a.comp), up = ev.filter(e => e[3] === 'up').length;
    const ic = { 영상: ICS.vid, 검사: ICS.test, 면접관: ICS.memo, 이력: ICS.doc };
    return {
      t: `${a.comp} 근거 ${ev.length}개`, s: `${p.n} · 강점 ${up} · 확인할 것 ${ev.length - up}`,
      h: `<div class="ev">${ev.map((e, i) => `<div class="ev-r ${e[3]}" style="--d:${i * 50}ms"><span class="ev-s">${svg(ic[e[0]])}${e[0]}</span><div><small>${e[1]}</small><p>${e[2]}</p></div><b class="ev-k">${e[3] === 'up' ? '강점' : '확인'}</b></div>`).join('')}</div>`,
    };
  },
  /* 영상 면접 흐름 (panels q3) */
  video: a => {
    const p = P(a.person);
    const marks = []; (a.comp ? [a.comp] : CN).forEach(c => evidence(p, c).forEach(e => { if (e[4]) marks.push([...e[4], e[3], c, e[2]]); }));
    let s = p.n.charCodeAt(1); const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280;
    const rows = QS.map((q, qi) => {
      const ms = marks.filter(m => m[0] === qi);
      const bars = Array.from({ length: 36 }, (_, k) => { const v = k < 2 ? 0 : rnd(); return `<i style="height:${v < .12 ? 10 : 22 + v * 70}%"></i>`; }).join('');
      return `<div class="vd-r ${ms.length ? 'on' : ''}"><div class="vd-n"><b>Q${qi + 1}</b>${q}</div><div class="vd-t"><div class="wv">${bars}</div>${ms.map(m => `<span class="mk ${m[2]}" style="left:${m[1] / 180 * 100}%"><i></i><em>${String(Math.floor(m[1] / 60)).padStart(2, '0')}:${String(m[1] % 60).padStart(2, '0')}</em></span>`).join('')}</div></div>`;
    }).join('');
    return {
      t: a.comp ? `영상에서 ${a.comp}이 나온 장면` : '영상 면접 18분', s: `${p.n} · 질문 6개 × 3분`,
      h: `<div class="vd">${rows}<div class="vd-x"><span></span><div><em style="left:0">0:00</em><em style="left:33.3%">1:00</em><em style="left:66.6%">2:00</em><em style="left:100%">3:00</em></div></div></div>`,
    };
  },
  /* 면접관 점수 갈림 (panels q5) */
  judges: a => {
    const p = P(a.person), js = judgeScores(p), XS = v => (v - 1) / 4 * 100;
    return {
      t: '면접관 3명 점수', s: `${p.n} · 1~5점`,
      h: `<div class="lg">${JUD.map(j => `<span><img class="lgav" src="../sheet2/img/${j[1]}.jpg" alt="">${j[0]}</span>`).join('')}</div>
      <div class="jd">${CN.map(c => {
        const v = js[c], lo = Math.min(...v), hi = Math.max(...v), gap = hi - lo;
        return `<div class="jd-r ${a.comp === c ? 'hl' : ''}"><b>${c}</b><div class="jd-t">${[1, 2, 3, 4, 5].map(x => `<i class="tk" style="left:${XS(x)}%"></i>`).join('')}<i class="sp grow" style="left:${XS(lo)}%;width:${XS(hi) - XS(lo)}%"></i>${v.map((x, k) => { const same = v.slice(0, k).filter(y => y === x).length; return `<img src="../sheet2/img/${JUD[k][1]}.jpg" alt="" style="left:${XS(x)}%;margin-left:${same * .9}rem">`; }).join('')}</div><span class="gp ${gap >= 2 ? 'on' : ''}">${gap >= 2 ? `${gap}점 갈려요` : `차이 ${gap}`}</span></div>`;
      }).join('')}<div class="jd-x"><span></span><div>${[1, 2, 3, 4, 5].map(x => `<em style="left:${XS(x)}%">${x}</em>`).join('')}</div><span></span></div></div>`,
    };
  },
  /* 2차 질문 (panels q4 질문 바구니) */
  questions: a => {
    const p = P(a.person), qs = questionsFor(p, a.comp);
    return {
      t: '2차 면접에서 물어볼 질문', s: `${p.n}${a.comp ? ` · ${a.comp} 먼저` : ''}`,
      h: `<ol class="qq">${qs.map((q, i) => `<li style="--d:${i * 60}ms"><span class="qn">${i + 1}</span><div><div class="qm"><b class="qk ${/약점|갈림/.test(q[1]) ? 'chk' : ''}">${q[1]}</b><span>${q[0]}</span></div><p>${q[2]}</p><small>근거 · ${q[3]}</small></div></li>`).join('')}</ol>`,
    };
  },
  /* 상위 N명 (48명 점 + 목록) */
  rank: a => {
    const c = a.comp, i = ci(c), top = topN(c, a.n), set = new Set(top.map(p => p.n)), st = {};
    const lo = 45, hi = 92, XX = v => (v - lo) / (hi - lo) * 100;
    const srt = [...PEOPLE].sort((x, y) => (x.s[i] - y.s[i]) || (set.has(x.n) - set.has(y.n))), cnt = {};
    srt.forEach(p => { const b = Math.round(p.s[i] / 1.5); cnt[b] = (cnt[b] || 0) + 1; });
    const stp = Math.min(.78, 4.6 / Math.max(...Object.values(cnt)));
    const dots = srt.map(p => { const b = Math.round(p.s[i] / 1.5); st[b] = (st[b] || 0) + 1; return `<i class="${set.has(p.n) ? 'on' : ''}" style="left:${XX(p.s[i])}%;bottom:${(st[b] - 1) * stp}rem"></i>`; }).join('');
    const hiR = CR[c][0] >= REQ;
    return {
      t: `${c} 상위 ${a.n}명`, s: `48명 중 · 공고 평균 ${CR[c][0]}`,
      h: `<div class="bee"><span class="bee-avg ${hiR ? 'r' : 'l'}" style="left:${XX(CR[c][0])}%"><em>평균 ${CR[c][0]}</em></span><span class="bee-rq ${hiR ? 'l' : 'r'}" style="left:${XX(REQ)}%"><em>요구 ${REQ}</em></span>${dots}</div>
      <div class="bee-x">${[50, 60, 70, 80, 90].map(x => `<em style="left:${XX(x)}%">${x}</em>`).join('')}</div>
      <div class="rk">${top.map((p, k) => `<div class="rk-r ${p.n === '윤태오' ? 'me' : ''}" style="--d:${k * 50}ms"><span class="rk-k">${k + 1}</span>${av(p)}<b>${p.n}</b>${tdot(p)}<div class="rk-b"><i class="grow" style="width:${XX(p.s[i])}%"></i></div><span class="rk-v">${p.s[i]}</span></div>`).join('')}</div>`,
    };
  },
  /* 여러 명 비교 */
  compare: a => {
    const ps = a.people.map(P), rows = [...CN.map(c => [c, ps.map(p => p.s[ci(c)])]), ['직무 적합도', ps.map(p => p.fit)], ['종합 점수', ps.map(p => p.tot)]];
    return {
      t: a.label || `${ps.length}명 비교`, s: ps.map(p => p.n).join(' · '),
      h: `<div class="cp" style="--n:${ps.length}">
        <div class="cp-h"><span></span>${ps.map(p => `<div class="cp-p">${av(p)}<b>${p.n}</b><small>${tdot(p)}${TYPE[p.t][0]}</small></div>`).join('')}</div>
        ${rows.map(([c, vs], ri) => {
          const mx = Math.max(...vs);
          return `<div class="cp-r ${a.comp === c ? 'hl' : ''} ${ri === 6 ? 'sep' : ''}"><b>${c}</b>${vs.map(v => `<span class="cp-c ${v === mx ? 'mx' : ''}"><i style="background:${heat(v)};opacity:${v === mx ? 1 : .72}"></i><em>${v}</em></span>`).join('')}</div>`;
        }).join('')}</div>`,
    };
  },
  /* 역량 하나 48명 분포 */
  dist: a => {
    const c = a.comp, i = ci(c), bins = {}; PEOPLE.forEach(p => { const b = Math.floor(p.s[i] / 4) * 4; bins[b] = (bins[b] || 0) + 1; });
    const ks = []; for (let b = 44; b <= 88; b += 4) ks.push(b); const mx = Math.max(...Object.values(bins));
    const me = a.person ? P(a.person) : null;
    return {
      t: `${c} · 48명 분포`, s: `공고 평균 ${CR[c][0]}`,
      h: `<div class="ds">${ks.map(b => `<div class="ds-b ${me && Math.floor(me.s[i] / 4) * 4 === b ? 'me' : ''} ${b + 4 > REQ ? 'up' : ''}"><i class="grow-y" style="height:${(bins[b] || 0) / mx * 100}%"></i><em>${b}</em>${me && Math.floor(me.s[i] / 4) * 4 === b ? `<span>${me.n} ${me.s[i]}</span>` : ''}</div>`).join('')}</div>`,
    };
  },
  /* 판정 — AI는 판정하지 않아요. 면접관이 눌러 확정해요 */
  decision: a => {
    const p = P(a.person), ov = OTHER_VERDICT[p.n] || ['', '', ''], d = DEC[p.n];
    return {
      t: `${p.n} 1차 판정`, s: d ? `${d.at} 확정` : '1차 면접 단계',
      h: `<div class="dc">
        <div class="dc-ai"><span>직무 적합도 <b>${p.fit}%</b></span><span>종합 점수 <b>${p.tot}점</b></span><span>48명 중 <b>${rankOf(p)}위</b></span></div>
        <div class="dc-o">${JUD.map((j, i) => `<div><img src="../sheet2/img/${j[1]}.jpg" alt=""><span>${j[0]}</span><b class="${ov[i] ? '' : 'none'}">${ov[i] || '아직'}</b></div>`).join('')}</div>
        <div class="dc-b">${['통과', '보류', '불합격'].map(v => `<button class="dbtn ${d && d.v === v ? 'done' : ''} ${!d && a.said === v ? 'said' : ''}" data-dec="${p.n}|${v}">${v}${!d && a.said === v ? '<small>말한 판정</small>' : ''}${d && d.v === v ? '<small>확정</small>' : ''}</button>`).join('')}</div>
        ${d ? `<button class="dc-u" data-undec="${p.n}">${svg(ICS.undo)}확정 취소</button>` : `<p class="dc-n">말로는 확정하지 않아요.</p>`}
      </div>`,
    };
  },
  /* 경영진 리캡 */
  recap: a => {
    const r = RECAPS.find(x => x.id === a.rid);
    return {
      t: '경영진 리캡', s: `${r.at} 저장 · 패널 ${r.items.length}개`,
      h: `<div class="rc">
        <div class="rc-l">${r.items.map((it, i) => `<div style="--d:${i * 50}ms">${svg(GL[it.type], 'i gl')}<b>${it.t}</b><small>${it.s}</small></div>`).join('')}</div>
        <div class="rc-p">${r.people.map(n => av(P(n))).join('')}<span>${r.people.length}명</span></div>
        <div class="rc-a"><button class="btn pri" data-copy="${r.id}">${svg(ICS.link)}링크 복사</button><button class="btn" data-pdf="${r.id}">${svg(ICS.dl)}PDF 받기</button></div>
      </div>`,
    };
  },
};
/* 줄 배치: [기본 칸, 최소 칸] (12칸 격자) */
const SPAN = { profile: [5, 4], range: [7, 6], evidence: [7, 6], video: [5, 5], judges: [5, 4], questions: [6, 5], rank: [5, 4], compare: [7, 6], dist: [5, 4], decision: [5, 4], recap: [5, 4] };
const TNAME = { profile: '요약', range: '48명 속 위치', evidence: '근거', video: '영상', judges: '면접관 점수', questions: '2차 질문', rank: '상위', compare: '비교', dist: '분포', decision: '판정', recap: '리캡' };
