/* ══ 13 답변 속 근거 · 말에서 찾은 증거 (윤태오) ══
   h1 원문 형광펜 · h2 워드 트리 · h3 톤 타임라인 · h4 대화 턴 바 · h5 아크 다이어그램
   색: 로열 #1f5eff(주인공) · 네이비 #0f2a66 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) · 페리윙클 #7ea3f5 */
addCSS(`
/* 공통 */
.x13-k{display:inline-block;width:.8em;height:.8em;border-radius:.2em}
.x13-k.ln{width:1.4em;height:0;border-radius:0;border-top:1.5px solid #1f5eff}
.x13-k.ds{width:1.4em;height:0;border-radius:0;border-top:1.5px dashed #5b5bd6}

/* h1 원문 형광펜 */
.x13-tx{display:grid;grid-template-columns:minmax(0,1fr) 15.5em;gap:1.4em;flex:1;margin-top:.9em}
.x13-qa{display:flex;flex-direction:column;padding:1.1em 1.3em 1.2em;border-radius:.8em;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1px #e3eaf8}
.x13-qh{display:flex;align-items:center;gap:.6em}
.x13-qh img{width:1.9em;height:1.9em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px #8b5cf6}
.x13-qh b{font-size:.72em;font-weight:650}
.x13-qh span{font-size:.72em;color:var(--g2);font-weight:500}
.x13-qh em{margin-left:auto;font-style:normal;font-size:.72em;font-weight:600;color:#0f2a66;padding:.35em .8em;border-radius:99px;background:#eef3ff}
.x13-p{margin-top:.85em;font-size:.94em;line-height:2.1;font-weight:500;color:#4a5260;letter-spacing:-.02em}
.x13-hl{padding:.18em .12em;border-radius:.22em;color:#16213a;background-color:color-mix(in srgb,var(--c) 15%,transparent);text-decoration:underline solid var(--c) 1.5px;text-underline-offset:.32em;-webkit-box-decoration-break:clone;box-decoration-break:clone;transition:background-color .7s var(--e),text-decoration-color .7s,opacity .25s}
.x13-hl.ck{text-decoration-style:dashed}
.pn:not(.in) .x13-hl{background-color:transparent;text-decoration-color:transparent}
.pn[data-p="h1"]:has(.x13-cr:hover) .x13-hl{opacity:1!important}
.x13-dim .x13-hl:not(.on){background-color:transparent;text-decoration-color:#d3dbeb;color:#6a7280}
.x13-sd{display:flex;flex-direction:column;gap:.5em}
.x13-sd h6{font-size:.72em;font-weight:600;color:var(--g1);margin-bottom:.1em}
.x13-cr{display:grid;grid-template-columns:.8em 1fr auto;align-items:center;gap:.25em .6em;padding:.55em .7em;border-radius:.6em;transition:background .2s}
.x13-cr:hover{background:rgba(31,94,255,.05)}
.x13-cr span{font-size:.72em;font-weight:600}
.x13-cr b{font-size:.72em;font-weight:650;font-variant-numeric:tabular-nums}
.x13-cr .t{grid-column:2/-1;position:relative;height:.3em;border-radius:99px;background:#eef3ff}
.x13-cr .t i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:var(--c);transition:width .9s var(--e)}
.pn:not(.in) .x13-cr .t i{width:0!important}
.x13-sm{margin-top:auto;display:flex;flex-direction:column;gap:.45em;padding-top:.7em;border-top:1px solid #e3eaf8}
.x13-sm .lgd{margin:0}
.x13-sm p{font-size:.72em;color:var(--g2);font-weight:500}
.x13-sm p b{color:#16213a;font-weight:650}

/* h2 워드 트리 */
.x13-wt{flex:1;display:grid;place-items:center;margin-top:.5em}
.x13-wt svg{width:100%;height:auto;overflow:visible}
.x13-br{transition:stroke-dashoffset 1s var(--e)}
.pn:not(.in) .x13-br{stroke-dashoffset:1}
.x13-lf{transition:opacity .5s .5s,transform .3s var(--sp)}
.pn:not(.in) .x13-lf{opacity:0}

/* h3 톤 타임라인 */
.x13-tn{flex:1;display:grid;place-items:center;margin-top:.5em}
.x13-tn svg{width:100%;height:auto;overflow:visible}
.x13-up,.x13-dn{transform-box:fill-box;transition:transform .8s var(--e)}
.x13-up{transform-origin:50% 100%}.x13-dn{transform-origin:50% 0}
.pn:not(.in) .x13-up,.pn:not(.in) .x13-dn{transform:scaleY(0)}

/* h4 대화 턴 바 */
.x13-tw{display:flex;flex-direction:column;gap:.5em;margin-top:1em}
.x13-ax,.x13-lr,.x13-mx{display:grid;grid-template-columns:5.2em 1fr;gap:.8em;align-items:center}
.x13-ax div,.x13-mx div{position:relative;height:1.2em}
.x13-ax em,.x13-mx em{position:absolute;top:0;font-style:normal;font-size:.72em;font-weight:600;color:var(--g3);white-space:nowrap}
.x13-ax em{color:var(--g1)}.x13-ax em.ck{color:#5b5bd6}
.x13-who{display:flex;align-items:center;gap:.45em}
.x13-who img{width:1.6em;height:1.6em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px #fff}
.x13-who img.me{box-shadow:0 0 0 1px #8b5cf6}
.x13-who b{font-size:.72em;font-weight:600}
.x13-tk{position:relative;height:2.1em;border-radius:.4em;background:#f4f7fd}
.x13-tk i.sg{position:absolute;top:.35em;bottom:.35em;border-radius:.2em;transition:clip-path 1s var(--e),opacity .25s}
.pn:not(.in) .x13-tk i.sg{clip-path:inset(0 100% 0 0)}
.x13-tk i.sg.a{background:#b9cdf9}.x13-tk i.sg.a.lg{background:#5b5bd6}
.x13-tk i.sg.c{background:#1f5eff}
.x13-tk i.qd{position:absolute;top:-.4em;bottom:-.4em;width:0;border-left:1px solid #d3dbeb}
.x13-mx div{border-top:1px solid #e3eaf8;margin-top:.1em}
.x13-mx em{top:.35em;transform:translateX(-50%)}
.x13-sh{display:grid;grid-template-columns:repeat(6,1fr);gap:.5em;margin-top:auto;padding-top:1em}
.x13-sc{display:flex;flex-direction:column;gap:.35em;padding:.6em .65em .7em;border-radius:.6em;background:rgba(255,255,255,.55);box-shadow:inset 0 0 0 1px #e3eaf8}
.x13-sc small{font-size:.72em;font-weight:600;color:var(--g2)}
.x13-sc b{font-size:1.05em;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.x13-sc b span{font-size:.72em;font-weight:600;margin-left:.1em}
.x13-sc.ck{background:rgba(91,91,214,.05);box-shadow:inset 0 0 0 1px rgba(91,91,214,.22)}
.x13-sc.ck b,.x13-sc.ck small{color:#5b5bd6}
.x13-sc .t{height:.3em;border-radius:99px;background:#dbe6ff;overflow:hidden}
.x13-sc .t i{display:block;height:100%;background:#1f5eff;border-radius:99px;transition:width .9s var(--e)}
.x13-sc.ck .t i{background:#5b5bd6}
.pn:not(.in) .x13-sc .t i{width:0!important}

/* h5 아크 다이어그램 */
.x13-ac{flex:1;display:grid;place-items:center;margin-top:.4em}
.x13-ac svg{width:100%;height:auto;overflow:visible}
.x13-ar path.l{transition:stroke-dashoffset 1.2s var(--e),opacity .25s,stroke .2s}
.pn:not(.in) .x13-ar path.l{stroke-dashoffset:1}
.x13-ac.sel .x13-ar:not(.on){opacity:.15}
.x13-ac.sel .x13-ar.on path.l{stroke:#1f5eff}
.x13-kw{display:flex;flex-wrap:wrap;justify-content:center;gap:.35em;margin-top:.5em}
.x13-kw button{display:inline-flex;align-items:center;gap:.4em;height:2.1em;padding:0 .85em;border-radius:99px;background:#eef3ff;color:#0f2a66;font-size:.72em;font-weight:600}
.x13-kw button em{font-style:normal;color:#7ea3f5;font-weight:650}
.x13-kw button:hover{background:#dbe6ff}

/* ── 상세 창 (rem) ── */
.x13-vt{position:relative;height:2.6rem;border-radius:.6rem;background:#f4f7fd;margin:.4rem 0 .4rem}
.x13-vt i{position:absolute;top:.45rem;bottom:.45rem;border-radius:.3rem;background:color-mix(in srgb,var(--c) 30%,#fff);box-shadow:inset 0 -2px 0 var(--c);animation:x13w .8s var(--e) both}
.x13-vt i.on{background:var(--c)}
.x13-vt i.ck{box-shadow:inset 0 0 0 1px var(--c);background:#fff}
@keyframes x13w{from{clip-path:inset(0 100% 0 0)}}
.x13-vl{display:flex;justify-content:space-between;font-size:.68rem;font-weight:650;color:var(--g3)}
.x13-vq{margin-top:1rem;padding:1rem 1.2rem;border-radius:.875rem;background:#f5f7fa;font-size:.95rem;font-weight:550;line-height:1.8;color:#6a7280}
.x13-vq mark{background:color-mix(in srgb,var(--c) 18%,transparent);color:#16213a;text-decoration:underline 1.5px var(--c);text-underline-offset:.3rem;padding:.1rem .15rem;border-radius:.2rem}
.x13-vw svg{display:block;width:100%;max-width:40rem;margin:0 auto;height:auto;overflow:visible}
.x13-vs{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.9rem}
.x13-vs span{padding:.35rem .75rem;border-radius:99px;background:#eef3ff;color:#0f2a66;font-size:.75rem;font-weight:650}
.x13-vc{display:flex;flex-direction:column;gap:.55rem}
.x13-vc>div{display:grid;grid-template-columns:5.5rem 1fr 3.5rem;align-items:center;gap:.9rem}
.x13-vc b{font-size:.8rem;font-weight:700}
.x13-vc .t{position:relative;height:1.7rem}
.x13-vc .t i{position:absolute;left:0;top:0;bottom:0;border-radius:.35rem;animation:x13w .7s var(--e) both}
.x13-vc .t span{position:absolute;left:.7rem;top:50%;transform:translateY(-50%);font-size:.75rem;font-weight:650;white-space:nowrap}
.x13-vc em{font-style:normal;font-size:.8rem;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.x13-v2{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}
.x13-v2>div{padding:1rem 1.1rem;border-radius:1rem;background:#f5f7fa;animation:pop .5s var(--sp) both}
.x13-v2>div+div{animation-delay:.1s}
.x13-v2 small{font-size:.72rem;font-weight:700;color:var(--g2)}
.x13-v2 p{margin-top:.4rem;font-size:.95rem;font-weight:600;line-height:1.6;color:#16213a}
.x13-v2 mark{background:#dbe6ff;color:#0f2a66;padding:.05rem .2rem;border-radius:.2rem}
`);

/* ── 데이터 ── */
const X13_CN=FLW.map(f=>f[0]); // 분석력 문제해결 소통 협업 실행력 적응
const X13_CC=['#1f5eff','#0f2a66','#22a7f0','#5b5bd6','#7ea3f5','#9db8f7'];
const X13_QN=['자기소개','오류 경험','설득','협업 갈등','실패','지원 동기'];
// 원문: [문장, 역량, 시작 초, 1 뒷받침 / 0 확인할 말]
const X13_TX=[
 {q:1,len:112,seg:[['월요일 아침 대시보드에서 주문 수가 전날보다 18% 줄어 있었어요. '],
  ['캠페인 탓이라고 보기 전에 원천 로그와 집계 테이블을 시간대별로 나란히 놓고 비교했어요.',0,14,1],
  [' 새벽 주문이 통째로 전날로 넘어가 있더라고요. '],
  ['적재 단계와 집계 단계에서 시간대 변환이 두 번 된 걸 찾았어요.',1,42,1],[' '],
  ['그날 오후에 수정 쿼리를 배포하고, 지난 6주치 숫자를 다시 계산해서 공유했어요.',4,62,1],
  [' 그 뒤로는 '],['배포 전에 시간대 검증을 자동으로 돌리도록 바꿨어요.',1,92,1]]},
 {q:2,len:104,seg:[['추천 영역 위치를 바꾸자는 제 의견에 팀장님은 반대하셨어요. '],
  ['말로 맞서기보다 근거 표를 먼저 보여 드렸어요.',2,12,1],[' '],
  ['반대 의견을 세 가지로 나누고, 하나씩 작은 실험으로 확인했어요.',1,30,1],
  [' 두 가지는 제 가설이 맞았고 하나는 틀렸어요. '],
  ['틀린 부분은 회의에서 제가 먼저 말씀드렸어요.',2,64,1],
  [' 결론은 팀장님이 내리셨지만, '],['그때 쓴 실험 설계 방식은 팀 기본안이 됐어요.',0,86,1]]},
 {q:3,len:96,seg:[['마감 이틀 전에 동료와 지표 정의가 달랐어요. '],
  ['그때는 제가 혼자 처리하는 게 빠르다고 생각했어요.',3,16,0],
  [' 그래서 정의를 제 방식으로 통일하고 '],['밤새 리포트를 다시 만들었어요.',4,38,1],
  [' 나중에 보니 동료 쪽 정의가 영업팀 기준에 더 맞았어요. '],
  ['다음 프로젝트에서는 시작할 때 정의서를 같이 쓰자고 먼저 제안했어요.',3,70,1]]}
];
const X13_dur=s=>Math.max(4,Math.round(s.replace(/\s/g,'').length/5.2));
const X13_ts=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
let X13_Q=0;

/* ── h1 원문 형광펜 ── */
function X13_h1body(a){
  const A=X13_TX[a],segs=A.seg.map((s,j)=>[s[0],s[1],s[2],s[3],j]).filter(s=>s[1]!==undefined);
  const cs=[...new Set(segs.map(s=>s[1]))].sort((x,y)=>x-y);
  const sec=c=>segs.filter(s=>s[1]===c).reduce((t,s)=>t+X13_dur(s[0]),0),tot=segs.reduce((t,s)=>t+X13_dur(s[0]),0);
  let n=0;
  const p=A.seg.map((s,j)=>s[1]===undefined?s[0]:`<span class="x13-hl hv${s[3]?'':' ck'}" data-c="${s[1]}" style="--c:${X13_CC[s[1]]};transition-delay:${.2+(n++)*.18}s"${T(`<b>${X13_CN[s[1]]}</b>${s[3]?'뒷받침하는 말':'확인할 말'} · ${X13_ts(s[2])}~${X13_ts(s[2]+X13_dur(s[0]))}`)} data-d="h1:${a}-${j}">${s[0]}</span>`).join('');
  const rows=cs.map(c=>{const k=segs.filter(s=>s[1]===c),ck=k.filter(s=>!s[3]).length;
    return `<div class="x13-cr hv" data-c="${c}" style="--c:${X13_CC[c]}"${T(`<b>${k.length}곳</b>${X13_CN[c]} · ${sec(c)}초${ck?` · 확인할 말 ${ck}곳`:''}`)} data-d="h1:${a}-${k[0][4]}"><i class="x13-k" style="background:${X13_CC[c]}"></i><span>${X13_CN[c]}</span><b>${k.length}곳 · ${sec(c)}초</b><div class="t"><i style="width:${sec(c)/A.len*100*2.4}%"></i></div></div>`}).join('');
  return `<div class="x13-qa"><div class="x13-qh"><img src="../sheet2/img/c1.jpg" alt=""><b>윤태오</b><span>Q${A.q+1} ${QS[A.q]}</span><em>답변 ${X13_ts(A.len)}</em></div><p class="x13-p">${p}</p></div>
   <div class="x13-sd"><h6>이 답변의 근거</h6>${rows}
    <div class="x13-sm"><span class="lgd"><i class="x13-k ln"></i>뒷받침하는 말</span><span class="lgd"><i class="x13-k ds"></i>확인할 말</span><p>근거 <b>${segs.length}곳 · ${tot}초</b> / 답변 ${A.len}초</p></div></div>`;
}
function X13_h1(){
  return `<section class="pn wide" data-p="h1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>원문 형광펜</h3><div class="r"><div class="tg x13-qt">${X13_TX.map((A,i)=>`<button class="${i===X13_Q?'on':''}" data-q="${i}">Q${A.q+1} ${QS[A.q]}</button>`).join('')}</div></div></div>
   <div class="x13-tx" id="x13t">${X13_h1body(X13_Q)}</div>
  </section>`;
}

/* ── h2 워드 트리 ── */
// 뿌리 말 → [이어지는 조사, 횟수, [[이어지는 말, 횟수, 나온 답변]]]
const X13_WT={
 '데이터':{n:21,b:[['를',9,[['다시 확인했어요',4,'Q2 · Q5'],['먼저 쪼개 봤어요',3,'Q2'],['표로 보여 드렸어요',2,'Q3']]],
  ['로',7,[['결정하는 팀',3,'Q6'],['설득했어요',2,'Q3'],['먼저 말해요',2,'Q1']]],
  ['가',5,[['하루씩 밀렸어요',3,'Q2'],['말해 주지 않는 건',2,'Q5']]]]},
 '실험':{n:12,b:[['을',6,[['다시 설계했어요',3,'Q5'],['작게 나눠서',3,'Q3']]],
  ['으로',4,[['확인했어요',3,'Q3 · Q5'],['반대 의견을 풀었어요',1,'Q3']]],
  ['이',2,[['틀렸을 때',2,'Q5']]]]},
 '혼자':{n:5,b:[['처리하는',3,[['게 빠르다고',3,'Q4']]],['서',2,[['밤새 다시 만들었어요',2,'Q4']]]]}
};
let X13_R='데이터';
const X13_tw=(s,fs)=>[...s].reduce((a,c)=>a+(c===' '?.32:/[0-9a-z%·]/i.test(c)?.56:.94),0)*fs;
function X13_tree(rt,sel,big){
  const W=X13_WT[rt],ck=rt==='혼자',pal=ck?['#b4b4ee','#8f8fe4','#5b5bd6','#5b5bd6']:['#9db8f7','#7ea3f5','#1f5eff','#0f2a66'];
  const col=c=>pal[Math.max(0,Math.min(3,c-1))];
  const H=210,top=20,bot=196,L=[];W.b.forEach((b,bi)=>b[2].forEach((l,li)=>L.push([bi,li,l])));
  const ly=k=>top+(k+.5)*(bot-top)/L.length,cy=H/2;
  const rfs=15+W.n*.25,rw=X13_tw(rt,rfs),x0=6,x1=x0+rw+44;
  const l1fs=c=>9+c*.45,mw=Math.max(...W.b.map(b=>X13_tw(b[0],l1fs(b[1])))),x2=x1+mw+44;
  const on=(bi,li)=>sel===`${bi}-${li}`,onb=bi=>sel&&sel.split('-')[0]==String(bi);
  let k=0,out='';
  W.b.forEach((b,bi)=>{
    const ks=b[2].map(()=>k++),y1=(ly(ks[0])+ly(ks[ks.length-1]))/2,f1=l1fs(b[1]),hot=onb(bi);
    out+=`<path class="x13-br" pathLength="1" stroke-dasharray="1" d="M${x0+rw+5} ${cy}C${x0+rw+26} ${cy} ${x1-26} ${y1} ${x1-5} ${y1}" fill="none" stroke="${hot?pal[2]:'#b9cdf9'}" stroke-width="${(.7+b[1]*.1).toFixed(2)}"/>`;
    out+=`<text x="${x1}" y="${y1+f1*.36}" font-size="${f1}" font-weight="600" fill="${col(Math.ceil(b[1]/2))}">${b[0]}</text>`;
    b[2].forEach((l,li)=>{const y2=ly(ks[li]),f2=8.5+l[1]*.6,o=on(bi,li),w=X13_tw(l[0],f2);
      out+=`<path class="x13-br" pathLength="1" stroke-dasharray="1" style="transition-delay:.3s" d="M${x1+X13_tw(b[0],f1)+5} ${y1}C${x1+X13_tw(b[0],f1)+24} ${y1} ${x2-24} ${y2} ${x2-5} ${y2}" fill="none" stroke="${o?pal[2]:'#b9cdf9'}" stroke-width="${(.7+l[1]*.12).toFixed(2)}"/>`;
      out+=`<g class="${big?'':'hv '}x13-lf"${big?'':T(`<b>${l[1]}번</b>${rt}${b[0]} ${l[0]} · ${l[2]}`)+` data-d="h2:${rt}-${bi}-${li}"`}><rect x="${x2-3}" y="${y2-f2*.8}" width="${w+30}" height="${f2*1.6}" fill="transparent"/>
       <text x="${x2}" y="${y2+f2*.36}" font-size="${f2}" font-weight="${o?700:600}" fill="${o?'#16213a':col(l[1])}">${l[0]}</text><text x="${x2+w+5}" y="${y2+3}" font-size="7.5" font-weight="600" fill="#858c96">${l[1]}번</text></g>`});
  });
  return `<svg viewBox="0 0 300 ${H}"><text x="${x0}" y="${cy+rfs*.36}" font-size="${rfs}" font-weight="700" fill="${ck?'#5b5bd6':'#16213a'}">${rt}</text>
   <text x="${x0}" y="${cy+rfs*.36+13}" font-size="7.5" font-weight="600" fill="#858c96">${W.n}번 말했어요</text>${out}</svg>`;
}
function X13_h2(){
  return `<section class="pn" data-p="h2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>자주 쓴 말 다음엔</h3><div class="r"><div class="tg x13-rt">${Object.keys(X13_WT).map(r=>`<button class="${r===X13_R?'on':''}" data-r="${r}">${r}</button>`).join('')}</div></div></div>
   <div class="x13-wt" id="x13w">${X13_tree(X13_R,'',false)}</div>
  </section>`;
}

/* ── h3 톤 타임라인 ── 15초 단위 8칸 · 위 말 속도(음절/초) · 아래 확신(%) */
const X13_SP=[[4.6,4.9,5.1,5.0,4.8,4.7,4.9,4.6],[4.8,5.2,5.5,5.6,5.3,5.1,4.9,4.8],[4.5,4.7,4.9,5.0,5.2,4.8,4.6,4.7],
 [4.2,3.9,3.7,4.4,5.4,5.7,4.6,4.1],[4.7,4.9,5.2,5.0,4.8,5.1,4.9,4.7],[4.9,5.0,4.8,4.7,4.9,5.1,5.0,4.8]];
const X13_CF=[[72,76,78,80,77,74,76,73],[78,84,88,90,86,85,82,80],[70,74,78,76,80,82,77,75],
 [58,44,38,41,62,55,48,52],[74,77,80,83,79,81,78,76],[80,82,79,78,81,83,80,79]];
const X13_AVG=4.8,X13_LOW=50;
function X13_tone(){
  const cy=92,H=62,U=s=>Math.max(1,(s-3.5)/2.5*H),Dn=c=>c/100*H,gx=q=>30+q*51,bx=(q,b)=>gx(q)+4+b*5.4;
  const ya=cy-U(X13_AVG),yl=cy+Dn(X13_LOW);
  const band=`<rect x="${gx(3)-1}" y="14" width="51" height="${cy+H+6-14}" rx="4" fill="rgba(91,91,214,.05)" stroke="rgba(91,91,214,.22)" stroke-width=".8"/><text x="${gx(3)+24.5}" y="10" text-anchor="middle" font-size="8" font-weight="650" fill="#5b5bd6">확신이 내려가요</text>`;
  const bars=X13_SP.map((q,qi)=>q.map((s,b)=>{const c=X13_CF[qi][b],lo=c<X13_LOW,x=bx(qi,b),d=(qi*8+b)*14;
    return `<g class="hv" data-d="h3:${qi}-${b}"${T(`<b>확신 ${c}%</b>Q${qi+1} ${QS[qi]} · ${X13_ts(b*15)}~${X13_ts(b*15+15)} · ${s}음절/초`)}><rect x="${x-1}" y="${cy-H}" width="5.4" height="${H*2}" fill="transparent"/>
     <rect class="x13-up" x="${x}" y="${cy-U(s)}" width="3.4" height="${U(s)}" rx=".8" fill="#9db8f7" style="transition-delay:${d}ms"/><rect class="x13-dn" x="${x}" y="${cy+.6}" width="3.4" height="${Dn(c)}" rx=".8" fill="${lo?'#5b5bd6':'#1f5eff'}" style="transition-delay:${d}ms"/></g>`}).join('')).join('');
  const lab=QS.map((q,qi)=>`<text x="${gx(qi)+24.5}" y="${cy+H+18}" text-anchor="middle" font-size="8.5" font-weight="650" fill="${qi===3?'#5b5bd6':'#16213a'}">Q${qi+1}</text><text x="${gx(qi)+24.5}" y="${cy+H+29}" text-anchor="middle" font-size="7.5" font-weight="500" fill="#858c96">${X13_QN[qi]}</text>`).join('');
  return `<svg viewBox="0 0 340 196">${band}
   <line x1="28" y1="${cy}" x2="336" y2="${cy}" stroke="#858c96" stroke-width=".8"/>
   <line x1="28" y1="${ya}" x2="336" y2="${ya}" stroke="#7ea3f5" stroke-width=".7" stroke-dasharray="2 2.4"/>
   <line x1="28" y1="${yl}" x2="336" y2="${yl}" stroke="#5b5bd6" stroke-opacity=".5" stroke-width=".7" stroke-dasharray="2 2.4"/>
   <text x="0" y="${cy-H+6}" font-size="7.5" font-weight="650" fill="#7ea3f5">말 속도</text><text x="0" y="${ya+3}" font-size="7" font-weight="500" fill="#858c96">평소</text>
   <text x="0" y="${cy+H}" font-size="7.5" font-weight="650" fill="#1f5eff">확신</text><text x="0" y="${yl+3}" font-size="7" font-weight="500" fill="#858c96">50%</text>
   ${bars}${lab}</svg>`;
}
function X13_h3(){
  return `<section class="pn" data-p="h3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>말의 톤 흐름</h3><div class="r"><span class="lgd"><i style="background:#9db8f7;border-radius:.2em"></i>말 속도</span><span class="lgd"><i style="background:#1f5eff;border-radius:.2em"></i>확신</span></div></div>
   <div class="x13-tn">${X13_tone()}</div>
  </section>`;
}

/* ── h4 대화 턴 바 ── 질문마다 [면접관 질문, 답, 꼬리 질문, 답] 초 */
const X13_TD=[[14,86,9,38],[18,104,12,30],[16,92,14,40],[22,46,26,34],[15,96,10,42],[12,70,8,30]];
const X13_TN=(()=>{let t=0;const r=[];X13_TD.forEach((q,qi)=>{q.forEach((d,j)=>{r.push({qi,j,s:t,d,who:j%2});t+=d+3});t+=6});return {r,T:t-9}})();
const X13_SHR=X13_TD.map(q=>Math.round((q[1]+q[3])/q.reduce((a,b)=>a+b,0)*100));
function X13_h4(){
  const {r,T:TT}=X13_TN,X=s=>s/TT*100,qs=X13_TD.map((q,qi)=>r.find(t=>t.qi===qi).s),lowQ=X13_SHR.indexOf(Math.min(...X13_SHR));
  const seg=w=>r.filter(t=>t.who===w).map(t=>{const i=r.indexOf(t),lg=!w&&t.j===2&&t.d>=20;
    return `<i class="sg hv ${w?'c':'a'}${lg?' lg':''}" style="left:${X(t.s)}%;width:${X(t.d)}%;transition-delay:${t.qi*.12}s"${T(`<b>${t.d}초</b>${w?'윤태오 답변':t.j?'꼬리 질문':'질문'} · Q${t.qi+1} ${QS[t.qi]}${lg?' · 꼬리 질문이 길어요':''}`)} data-d="h4:${i}"></i>`}).join('');
  const qd=qs.map(s=>`<i class="qd" style="left:${X(s)-.25}%"></i>`).join('');
  return `<section class="pn" data-p="h4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>누가 얼마나 말했나</h3><div class="r"><span class="lgd"><i style="background:#b9cdf9;border-radius:.2em"></i>면접관</span><span class="lgd"><i style="background:#1f5eff;border-radius:.2em"></i>윤태오</span></div></div>
   <div class="x13-tw">
    <div class="x13-ax"><span></span><div>${qs.map((s,qi)=>`<em class="${qi===lowQ?'ck':''}" style="left:${X(s)}%">Q${qi+1}</em>`).join('')}</div></div>
    <div class="x13-lr"><div class="x13-who"><img src="../sheet2/img/${JUD[0][1]}.jpg" alt=""><b>${JUD[0][0]}</b></div><div class="x13-tk">${qd}${seg(0)}</div></div>
    <div class="x13-lr"><div class="x13-who"><img class="me" src="../sheet2/img/c1.jpg" alt=""><b>윤태오</b></div><div class="x13-tk">${qd}${seg(1)}</div></div>
    <div class="x13-mx"><span></span><div>${[0,3,6,9,12,15].filter(m=>m*60<=TT).map(m=>`<em style="left:${X(m*60)}%">${m}분</em>`).join('')}<em style="left:100%">${Math.round(TT/60)}분</em></div></div>
   </div>
   <div class="x13-sh">${X13_SHR.map((v,qi)=>`<div class="x13-sc hv${qi===lowQ?' ck':''}"${T(`<b>${v}%</b>Q${qi+1} ${QS[qi]} · 윤태오가 말한 비율${qi===lowQ?' · 꼬리 질문이 길어요':''}`)} data-d="h4:${r.findIndex(t=>t.qi===qi&&t.who)}"><small>Q${qi+1}</small><b>${v}<span>%</span></b><div class="t"><i style="width:${v}%"></i></div></div>`).join('')}</div>
  </section>`;
}

/* ── h5 아크 다이어그램 ── [답변 a, 답변 b, 이어진 말, 횟수, a 원문, b 원문] */
const X13_ARC=[[0,1,'대시보드',3,'커머스 대시보드 지표를 3년 동안 맡았어요','대시보드에서 주문 수가 18% 줄어 있었어요'],
 [1,4,'검증',4,'배포 전에 시간대 검증을 자동으로 돌려요','표본 크기부터 다시 검증했어요'],
 [2,4,'실험',5,'반대 의견을 하나씩 작은 실험으로 확인했어요','같은 실험을 다시 설계했어요'],
 [1,2,'근거 표',2,'6주치 숫자를 다시 계산해 근거 표로 공유했어요','근거 표를 먼저 보여 드렸어요'],
 [3,5,'팀',3,'팀 마감 이틀 전에 동료와 정의가 달랐어요','데이터로 결정하는 팀에서 일하고 싶어요'],
 [2,3,'반대 의견',2,'팀장님의 반대 의견을 세 가지로 나눴어요','동료의 반대 의견을 그때는 듣지 않았어요'],
 [0,5,'데이터 문화',3,'데이터 문화가 있는 곳에서 컸어요','데이터 문화가 있는 팀에서 일하고 싶어요'],
 [3,4,'다시',2,'리포트를 밤새 다시 만들었어요','같은 실험을 다시 설계했어요'],
 [1,3,'지표 정의',2,'집계 테이블의 지표 정의를 맞췄어요','동료와 지표 정의가 달랐어요']];
function X13_arcs(sel,big){
  const by=150,nx=i=>40+i*52,deg=QS.map((q,i)=>X13_ARC.filter(a=>a[0]===i||a[1]===i).reduce((s,a)=>s+a[3],0));
  const arcs=X13_ARC.map((a,i)=>{const x0=nx(a[0]),x1=nx(a[1]),r=(x1-x0)/2,on=i===sel,d=`M${x0} ${by}A${r} ${r} 0 0 1 ${x1} ${by}`;
    return `<g class="x13-ar${big?'':' hv'}${on?' on':''}" data-a="${i}"${big?'':T(`<b>${a[2]}</b>Q${a[0]+1} ${X13_QN[a[0]]} · Q${a[1]+1} ${X13_QN[a[1]]} · ${a[3]}번`)+` data-d="h5:${i}"`}>
     <path d="${d}" fill="none" stroke="transparent" stroke-width="7"/><path class="l" d="${d}" pathLength="1" stroke-dasharray="1" style="transition-delay:${i*.08}s" fill="none" stroke="${on?'#1f5eff':'#7ea3f5'}" stroke-width="${(.6+a[3]*.22).toFixed(2)}"/>
     <text x="${x0+r}" y="${by-r-4}" text-anchor="middle" font-size="8" font-weight="650" fill="${on?'#1f5eff':'#0f2a66'}" stroke="#fff" stroke-width="3" paint-order="stroke">${a[2]}</text></g>`}).join('');
  const nodes=QS.map((q,i)=>`<circle cx="${nx(i)}" cy="${by}" r="${(2.6+deg[i]*.32).toFixed(1)}" fill="${i===3?'#5b5bd6':'#1f5eff'}"/><text x="${nx(i)}" y="${by+20}" text-anchor="middle" font-size="8.5" font-weight="650" fill="#16213a">Q${i+1}</text><text x="${nx(i)}" y="${by+31}" text-anchor="middle" font-size="7.5" font-weight="500" fill="#858c96">${X13_QN[i]}</text>`).join('');
  return `<svg viewBox="0 0 340 186"><line x1="20" y1="${by}" x2="320" y2="${by}" stroke="#d3dbeb" stroke-width=".8"/>${arcs}${nodes}</svg>`;
}
function X13_h5(){
  return `<section class="pn" data-p="h5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>답변끼리 이어진 말</h3><div class="r"><span class="flt">이어진 말 ${X13_ARC.length}개</span></div></div>
   <div class="x13-ac" id="x13a">${X13_arcs(-1,false)}</div>
   <div class="x13-kw">${X13_ARC.map((a,i)=>`<button data-a="${i}" data-d="h5:${i}">${a[2]}<em>${a[3]}</em></button>`).join('')}</div>
  </section>`;
}

/* ── 상세 ── */
Object.assign(D,{
 h1:k=>{const [a,j]=k.split('-').map(Number),A=X13_TX[a],s=A.seg[j],segs=A.seg.filter(x=>x[1]!==undefined),cs=[...new Set(segs.map(x=>x[1]))];
  return {t:'원문 형광펜',s:`${X13_CN[s[1]]} · Q${A.q+1} ${QS[A.q]} · ${X13_ts(s[2])}`,
   h:pipe(['영상 답변 6개 전사',['18분 · 문장 단위']],['문장마다 역량 근거 표시',['뒷받침하는 말','확인할 말']],[`이 답변 근거 ${segs.length}곳`,cs.map(c=>X13_CN[c]+' '+segs.filter(x=>x[1]===c).length+'곳')])
    +tbl(['근거 문장','길이','초'],segs.map(x=>[`<span style="color:${X13_CC[x[1]]}">${X13_CN[x[1]]}</span> <small style="color:var(--g3);font-weight:600">· ${X13_ts(x[2])}${x[3]?'':' · 확인할 말'}</small>`,X13_dur(x[0]),X13_dur(x[0]),x===s]),24)}},
 h2:k=>{const [rt,bi,li]=k.split('-'),b=X13_WT[rt].b[+bi],l=b[2][+li];
  return {t:'자주 쓴 말 다음엔',s:`${rt}${b[0]} ${l[0]} · ${l[1]}번 · ${l[2]}`,
   h:pipe(['영상 답변 6개 전사',['자주 쓴 말 3개']],['뿌리 말 다음에 이어진 말을 가지로',['글자 크기 = 말한 횟수']],[`${rt}${b[0]} ${l[0]}`,[`${l[1]}번`,l[2]]])
    +tbl(['이어진 말','횟수','번'],X13_WT[rt].b.flatMap((x,xi)=>x[2].map((y,yi)=>[`${rt}${x[0]} ${y[0]} <small style="color:var(--g3);font-weight:600">· ${y[2]}</small>`,y[1],y[1],xi===+bi&&yi===+li])),5)}},
 h3:k=>{const [q,b]=k.split('-').map(Number),c=X13_CF[q][b];
  return {t:'말의 톤 흐름',s:`Q${q+1} ${QS[q]} · ${X13_ts(b*15)}~${X13_ts(b*15+15)} · 확신 ${c}%`,
   h:pipe(['영상 답변 6개 음성',['15초 단위 48칸']],['칸마다 말 속도와 확신 정도',['평소 속도 4.8음절/초','머뭇거림 · 말끝 흐림']],[`Q${q+1} 평균 확신 ${Math.round(X13_CF[q].reduce((a,b)=>a+b,0)/8)}%`,[q===3?'꼬리 질문에서 물어봐요':'흐름이 고르게 이어져요']])
    +tbl(['답변','평균 확신','%'],QS.map((x,i)=>[`Q${i+1} ${x}`,Math.round(X13_CF[i].reduce((a,b)=>a+b,0)/8),Math.round(X13_CF[i].reduce((a,b)=>a+b,0)/8),i===q]),100)}},
 h4:k=>{const t=X13_TN.r[+k];
  return {t:'누가 얼마나 말했나',s:`Q${t.qi+1} ${QS[t.qi]} · 윤태오 ${X13_SHR[t.qi]}%`,
   h:pipe(['1차 면접 녹화',[`${Math.round(X13_TN.T/60)}분`,'발화 24개']],['말한 사람과 길이로 나누기',['질문 · 답변 · 꼬리 질문']],[`Q4에서 윤태오 ${X13_SHR[3]}%`,['꼬리 질문이 가장 길어요']])
    +tbl(['답변','윤태오가 말한 비율','%'],X13_SHR.map((v,i)=>[`Q${i+1} ${QS[i]}`,v,v,i===t.qi]),100)}},
 h5:k=>{const a=X13_ARC[+k];
  return {t:'답변끼리 이어진 말',s:`${a[2]} · Q${a[0]+1} ↔ Q${a[1]+1}`,
   h:pipe(['영상 답변 6개 전사',['핵심 말 42개']],['두 답변에 함께 나온 말을 호로',['선 굵기 = 횟수']],[`이어진 말 ${X13_ARC.length}개`,['실험 · 검증이 가장 길게 이어져요']])
    +tbl(['이어진 말','횟수','번'],X13_ARC.map((x,i)=>[`${x[2]} <small style="color:var(--g3);font-weight:600">· Q${x[0]+1} ↔ Q${x[1]+1}</small>`,x[3],x[3],i===+k]),5)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 h1:k=>{const [a,j]=k.split('-').map(Number),A=X13_TX[a],s=A.seg[j];
  const bars=A.seg.map((x,xi)=>x[1]===undefined?'':`<i class="${xi===j?'on':''}${x[3]?'':' ck'}" style="--c:${X13_CC[x[1]]};left:${x[2]/A.len*100}%;width:${X13_dur(x[0])/A.len*100}%;animation-delay:${xi*60}ms"></i>`).join('');
  const txt=A.seg.map((x,xi)=>xi===j?`<mark style="--c:${X13_CC[x[1]]}">${x[0]}</mark>`:x[0]).join('');
  return `<div class="vz"><h4>Q${A.q+1} ${QS[A.q]} · 답변 ${X13_ts(A.len)}<small>${X13_CN[s[1]]} · ${s[3]?'뒷받침하는 말':'확인할 말'}</small></h4><div class="x13-vt">${bars}</div><div class="x13-vl"><span>0:00</span><span>${X13_ts(Math.round(A.len/2))}</span><span>${X13_ts(A.len)}</span></div><div class="x13-vq">${txt}</div></div>`},
 h2:k=>{const [rt,bi,li]=k.split('-'),l=X13_WT[rt].b[+bi][2][+li];
  return `<div class="vz"><h4>${rt}에서 이어진 말<small>${l[2]}</small></h4><div class="x13-vw">${X13_tree(rt,`${bi}-${li}`,true)}</div><div class="x13-vs">${l[2].split(' · ').map(q=>`<span>${q} ${QS[+q.slice(1)-1]}</span>`).join('')}</div></div>`},
 h3:k=>{const [q,b]=k.split('-').map(Number);
  return `<div class="vz"><h4>Q${q+1} ${QS[q]} · 15초씩<small>확신 · 말 속도</small></h4><div class="x13-vc">${X13_CF[q].map((c,i)=>`<div><b>${X13_ts(i*15)}~${X13_ts(i*15+15)}</b><div class="t"><i style="width:${c}%;background:${i===b?(c<X13_LOW?'#5b5bd6':'#1f5eff'):(c<X13_LOW?'#d6d6f5':'#dbe6ff')};animation-delay:${i*60}ms"></i><span style="color:${i===b?'#fff':'#0f2a66'}">${X13_SP[q][i]}음절/초</span></div><em>${c}%</em></div>`).join('')}</div><div class="quote"><b>윤태오</b>“${QUOTE[q]}”</div></div>`},
 h4:k=>{const t=X13_TN.r[+k],ts=X13_TN.r.filter(x=>x.qi===t.qi),mx=Math.max(...ts.map(x=>x.d));
  return `<div class="vz"><h4>Q${t.qi+1} ${QS[t.qi]} · 주고받은 말<small>윤태오 ${X13_SHR[t.qi]}%</small></h4><div class="x13-vc">${ts.map((x,i)=>`<div><b>${x.who?'윤태오':x.j?'꼬리 질문':'질문'}</b><div class="t"><i style="width:${x.d/mx*100}%;background:${x===t?(x.who?'#1f5eff':'#5b5bd6'):(x.who?'#b9cdf9':'#e4e4fa')};animation-delay:${i*80}ms"></i><span style="color:${x===t?'#fff':'#0f2a66'}">${X13_ts(x.s)}부터</span></div><em>${x.d}초</em></div>`).join('')}</div><div class="quote"><b>윤태오</b>“${QUOTE[t.qi]}”</div></div>`},
 h5:k=>{const a=X13_ARC[+k],m=s=>s.replace(a[2],`<mark>${a[2]}</mark>`);
  return `<div class="vz"><h4>${a[2]} · 두 답변을 잇는 말<small>${a[3]}번</small></h4><div class="x13-vw">${X13_arcs(+k,true)}</div><div class="x13-v2" style="margin-top:1rem"><div><small>Q${a[0]+1} ${QS[a[0]]}</small><p>“${m(a[4])}”</p></div><div><small>Q${a[1]+1} ${QS[a[1]]}</small><p>“${m(a[5])}”</p></div></div></div>`}
});

/* ── 머리 아이콘 글리프 ── */
Object.assign(PIC,{
 h1:'<path d="M4 6.5h16M4 17.5h11" stroke-opacity=".4"/><path d="M4 12h3M17 12h3" stroke-opacity=".4"/><rect x="8" y="9.6" width="8" height="4.8" rx="1" fill="currentColor"/>',
 h2:'<circle cx="5" cy="12" r="1.8" fill="currentColor"/><path d="M7 12c4 0 4-6 8-6h5M7 12c4 0 4 6 8 6h5M7 12h13"/>',
 h3:'<path d="M3.5 12h17" stroke-opacity=".4"/><path d="M6 12V8M10 12V6M14 12V9M18 12V7"/><path d="M6 12v3M10 12v5M14 12v2M18 12v4" stroke-opacity=".4"/>',
 h4:'<rect x="3.5" y="6" width="6" height="3.5" rx="1"/><rect x="14" y="6" width="4" height="3.5" rx="1"/><rect x="9.5" y="14.5" width="4.5" height="3.5" rx="1" fill="currentColor"/><rect x="18" y="14.5" width="2.5" height="3.5" rx="1"/>',
 h5:'<path d="M3.5 18h17" stroke-opacity=".4"/><path d="M5 18a5 5 0 0 1 10 0M10 18a4.5 4.5 0 0 1 9 0"/><circle cx="5" cy="18" r="1.4" fill="currentColor"/>'
});

addIdea({no:'13',id:'s13',name:'답변 속 근거 · 말에서 찾은 증거',isNew:true,
  desc:'윤태오가 영상 답변에서 한 말 자체를 근거로 봐요. 어느 문장이 어떤 역량을 뒷받침하는지, 말버릇과 톤, 답변끼리 이어진 말까지',
  from:[['원문 형광펜','원문 형광펜'],['워드 트리','자주 쓴 말 다음엔'],['발산 막대 타임라인','말의 톤 흐름'],['대화 턴 바','누가 얼마나 말했나'],['아크 다이어그램','답변끼리 이어진 말']],
  body:()=>`<div class="stage">${X13_h1()}${X13_h2()}${X13_h3()}${X13_h4()}${X13_h5()}</div>`,
  init:sec=>{
    sec.addEventListener('click',e=>{
      const q=e.target.closest('.x13-qt button');if(q){X13_Q=+q.dataset.q;$$('.x13-qt button',sec).forEach(b=>b.classList.toggle('on',b===q));const t=$('#x13t',sec);t.innerHTML=X13_h1body(X13_Q);return}
      const r=e.target.closest('.x13-rt button');if(r){X13_R=r.dataset.r;$$('.x13-rt button',sec).forEach(b=>b.classList.toggle('on',b===r));$('#x13w',sec).innerHTML=X13_tree(X13_R,'',false);return}
    });
    // 형광펜: 오른쪽 역량을 가리키면 그 역량 구간만 남겨요
    sec.addEventListener('mouseover',e=>{const pn=$('[data-p="h1"]',sec),c=e.target.closest('[data-p="h1"] .x13-cr');
      pn.classList.toggle('x13-dim',!!c);$$('.x13-hl',pn).forEach(h=>h.classList.toggle('on',!!c&&h.dataset.c===c.dataset.c));
      // 아크: 말 칩을 가리키면 그 호만 남겨요
      const ac=$('#x13a',sec),k=e.target.closest('.x13-kw button');ac.classList.toggle('sel',!!k);$$('.x13-ar',ac).forEach(g=>g.classList.toggle('on',!!k&&g.dataset.a===k.dataset.a));
    });
  }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 h1:{q:'윤태오 답변의 어느 문장이 어떤 역량의 근거예요?',r:[['area','색 면: 그 역량의 근거가 된 문장. 색 = 역량'],['line','실선 밑줄: 점수를 뒷받침하는 말'],['dash','점선 밑줄: 2차에서 확인할 말'],['bar','오른쪽 막대: 이 답변에서 그 역량 근거가 차지한 시간']],f:'점선 밑줄 문장과 오른쪽 역량별 곳 수',c:'색은 역량 구분일 뿐 점수 높낮이가 아니에요. 확인할 말도 판정이 아니에요.'},
 h2:{q:'자주 쓴 말 다음에 어떤 표현을 이어 가요?',r:[['line','가지: 뿌리 말에서 이어진 표현'],['cell','글자 크기: 말한 횟수. 클수록 자주 썼어요'],['bar','오른쪽 숫자: 그 표현을 말한 횟수']],f:'가장 큰 끝 가지와 그 말이 나온 질문',c:'자주 쓴 말은 말버릇이에요. 역량 점수와 바로 같지 않아요.'},
 h3:{q:'어느 답변, 어느 순간에 말이 빨라지거나 머뭇거렸어요?',r:[['bar','위 막대: 15초 동안 말 속도'],['bar','아래 막대: 같은 15초의 확신 정도'],['dash','점선: 평소 속도와 확신 50%'],['band','인디고 칸: 확신이 내려간 답변']],f:'아래 막대가 50% 점선보다 짧은 칸',c:'말이 빠르거나 머뭇거린 것이 잘하고 못함은 아니에요. 그 장면을 영상으로 확인해요.'},
 h4:{q:'면접관과 윤태오 중 누가 얼마나 말했어요?',r:[['pic','사진: 위는 면접관, 아래는 윤태오'],['bar','막대 하나: 한 번 말한 길이. 길수록 오래 말했어요'],['bar','인디고 막대: 20초 넘는 꼬리 질문'],['cell','아래 칸: 질문마다 윤태오가 말한 비율']],f:'비율이 가장 낮은 질문 칸',c:'말한 양이 많다고 답이 좋은 건 아니에요. 꼬리 질문이 길었던 이유를 봐요.'},
 h5:{q:'답변끼리 같은 이야기를 이어 갔어요?',r:[['dot','점: 답변 하나. 클수록 다른 답변과 많이 이어져요'],['line','호: 두 답변에 함께 나온 말. 굵을수록 자주 나왔어요'],['cell','아래 칩: 이어진 말과 횟수']],f:'가장 굵고 긴 호(실험 · 검증)',c:'이어진 말이 많으면 이야기가 일관된 편이지만, 같은 사례를 반복한 것일 수도 있어요.'}
});

/* ── 데이터 해석 ── */
Object.entries({
 h1:{t:['Q2 데이터 오류 답변에서 근거 문장은 <b>4곳</b>, 그중 <b>문제해결이 2곳</b>이에요.','원천 로그를 시간대별로 비교한 문장은 분석력, 시간대 변환이 두 번 된 걸 찾은 문장은 문제해결의 근거예요.','Q4 협업 갈등에는 <b>“혼자 처리하는 게 빠르다”</b>는 확인할 말이 1곳 있어요.'],n:'2차에서 Q4의 “혼자 처리” 장면을 다시 물어보고, 정의서를 함께 쓰자고 한 뒤의 결과도 들어 봐요.'},
 h2:{t:['가장 많이 쓴 말은 <b>“데이터” 21번</b>이에요.','그다음엔 <b>“데이터를 다시 확인했어요” 4번</b>처럼 확인하는 표현이 가장 많이 이어져요.','“혼자”는 5번이고, 모두 <b>Q4 협업 갈등</b>에서 나왔어요.'],n:'“혼자”가 나온 Q4 장면을 2차에서 팀 상황으로 바꿔 물어봐요.'},
 h3:{t:['<b>Q4 협업 갈등</b>에서 확신이 평균 <b>50%</b>로 가장 낮아요. 다른 답변은 76~84%예요.','특히 0:30~0:45 구간은 확신 <b>38%</b>, 말 속도는 평소보다 느린 3.7음절/초예요.','바로 뒤 1:00~1:30에는 말이 5.4~5.7음절/초로 빨라져요.'],n:'Q4 0:30~1:30 영상을 직접 보고, 머뭇거린 이유를 2차에서 물어봐요.'},
 h4:{t:['약 16분 면접에서 윤태오가 말한 비율은 <b>80%</b>예요.','질문마다 81~85%인데, <b>Q4 협업 갈등만 63%</b>예요.','Q4에서는 꼬리 질문이 <b>26초</b>로 가장 길고, 첫 답은 46초로 가장 짧아요.'],n:'2차에서 협업 질문은 꼬리 질문 없이도 답이 이어지는지 봐요.'},
 h5:{t:['답변 사이를 잇는 말은 <b>9개</b>예요.','<b>“실험”</b>이 Q3 설득과 Q5 실패를 5번 이어 가장 굵어요. “검증”도 Q2와 Q5를 4번 이어요.','Q2·Q3·Q5가 실험과 검증이라는 같은 이야기로 묶여 있어요.'],n:'2차에서 실험 사례가 한 프로젝트인지, 여러 프로젝트인지 물어봐요.'}
}).forEach(([k,v])=>Object.assign(window.GUIDE[k],v));
