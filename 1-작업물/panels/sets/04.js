/* ══ 04 여러 명 좁히기 · 분포와 비교 ══
   s1 비스웜 분포 · s2 사분면 산점도 · s3 평행 좌표 · s4 히트맵 표 · s5 범프 차트 */
addCSS(`
@keyframes b4pop{from{transform:scale(0);opacity:0}}
@keyframes b4fl{0%{transform:translateX(-50%) scale(1)}40%{transform:translateX(-50%) scale(1.14)}100%{transform:translateX(-50%) scale(1)}}
/* s1 비스웜 */
.b4-lg{display:flex;align-items:center;margin:.45em 0 0 -.6em}
.b4-sw{position:relative;flex:1;min-height:13em;margin-top:.4em}
.b4-pl{position:absolute;left:.5em;right:.5em;top:3.2em;bottom:2.2em}
.b4-bd{position:absolute;top:50%;height:5.6em;transform:translateY(-50%);border-radius:1.2em;background:linear-gradient(180deg,rgba(120,150,255,0),rgba(120,150,255,.5) 50%,rgba(120,150,255,0));transition:left .9s var(--e),width .9s var(--e)}
.b4-rq{position:absolute;top:-1.4em;bottom:-.6em;border-left:1.5px dashed rgba(22,33,58,.45)}
.b4-rq em{position:absolute;top:-.2em;right:.7em;font-style:normal;font-size:.56em;font-weight:600;color:var(--g2);white-space:nowrap}
.b4-stm{position:absolute;top:-1em;height:calc(50% + 1em);border-left:1.5px solid var(--ink)}
.b4-d{position:absolute;width:.54em;height:.54em;margin:-.27em 0 0 -.27em;border-radius:50%;background-image:radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),rgba(255,255,255,0) 62%);background-color:#cfd5dc;
 transition:left .9s var(--e) var(--dl),top .9s var(--e) var(--dl),background-color .45s var(--dl),opacity .25s,filter .25s}
.b4-d.up{background-color:#7ea3f5}
.pn:not(.in) .b4-d,.pn:not(.in) .b4-md{opacity:0}
.pn.in .b4-d{animation:b4pop .5s var(--sp) backwards;animation-delay:var(--dl)}
.b4-md{position:absolute;width:1.05em;height:1.05em;margin:-.525em 0 0 -.525em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#50575f,#16213a 70%);box-shadow:0 0 0 .22em #fff,0 .5em 1em -.3em rgba(22,33,58,.55);z-index:3}
.pn.in .b4-md{animation:b4pop .6s var(--sp) .7s backwards}
.b4-bg{position:absolute;top:-3.1em;transform:translateX(-50%);display:flex;align-items:center;gap:.45em;height:2.15em;padding:0 .85em 0 .28em;border-radius:99px;background:var(--ink);color:#fff;box-shadow:0 .7em 1.3em -.5em rgba(22,33,58,.6);white-space:nowrap;z-index:4}
.b4-bg img{width:1.6em;height:1.6em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 .1em rgba(255,255,255,.25)}
.b4-bg b{font-size:.7em;font-weight:700}
.b4-bg.b4-fl{animation:b4fl .5s var(--sp)}
.pn:not(.in) .b4-bg,.pn:not(.in) .b4-stm{opacity:0}
.b4-bg,.b4-stm{transition:opacity .5s .9s,filter .25s}
.b4-ax{position:absolute;left:.5em;right:.5em;bottom:0;height:1.7em;border-top:1px solid #e3e7ec}
.b4-ax i{position:absolute;top:0;width:1px;height:.28em;background:#cfd5dc}
.b4-ax i.m{height:.5em;background:#c3cad2}
.b4-ax em{position:absolute;top:.75em;transform:translateX(-50%);font-style:normal;font-size:.56em;color:var(--g3);font-weight:600}
/* s2 산점도 · s3 평행 좌표 · s5 범프 공통 svg */
.b4-sv{flex:1;display:flex;align-items:center;margin-top:.5em;min-height:0}
.b4-sv svg{width:100%;height:auto;overflow:visible;font-family:Pretendard,sans-serif}
.b4-sd,.b4-fc,.b4-nd,.b4-ef{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .b4-sd,.pn:not(.in) .b4-fc,.pn:not(.in) .b4-nd,.pn:not(.in) .b4-ef{opacity:0}
.pn.in .b4-sd,.pn.in .b4-fc,.pn.in .b4-nd,.pn.in .b4-ef{animation:b4pop .55s var(--sp) backwards;animation-delay:var(--dl)}
.b4-fc.hv:hover{transform:scale(1.12)}
.b4-qd text{transition:fill .2s}
/* s3 평행 좌표 */
.b4-lp{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.4s var(--e) var(--dl),stroke-width .25s}
.pn:not(.in) .b4-lp{stroke-dashoffset:1}
.b4-vl{opacity:0;transition:opacity .2s;pointer-events:none}
.b4-ln.hot .b4-vl{opacity:1}
.b4-ln.hot .b4-lp{stroke-width:4.6}
.pn.b4-sync [data-s3]{opacity:.12!important}
.pn.b4-sync [data-s3].hot{opacity:1!important}
.b4-chs{display:flex;flex-wrap:wrap;justify-content:center;gap:.35em;margin-top:.55em}
.b4-chp{display:inline-flex;align-items:center;gap:.45em;height:2.35em;padding:0 .9em 0 .28em;border-radius:99px;background:var(--soft);font-size:.6em;font-weight:600;transition:opacity .2s,background .2s}
.b4-chp img{width:1.8em;height:1.8em;border-radius:50%;object-fit:cover}
.b4-chp i{width:.7em;height:.7em;border-radius:50%}
.b4-chp.me{background:var(--ink);color:#fff;box-shadow:0 .6em 1.2em -.6em rgba(22,33,58,.6)}
.b4-chp.hot:not(.me){background:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}
/* s4 히트맵 */
.b4-hl{display:flex;align-items:center;gap:.45em;font-size:.58em;color:var(--g2);font-weight:600}
.b4-hl i{width:4.6em;height:.75em;border-radius:99px;box-shadow:inset 0 0 0 1px rgba(22,33,58,.05)}
.b4-hb{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:.2em;margin-top:.8em;padding:.6em .75em .75em;border-radius:.8em;background:var(--soft)}
.b4-hr{position:relative;display:grid;grid-template-columns:6.6em repeat(6,1fr) 1.25fr;gap:.26em;align-items:center;transition:transform .6s var(--sp) .6s,box-shadow .6s .6s}
.b4-hh span{display:block;text-align:center;font-size:.56em;color:var(--g2);font-weight:600;padding-bottom:.2em;cursor:pointer;transition:opacity .2s,color .2s}
.b4-hh span.on{color:var(--ink);font-weight:700}
.b4-rn{display:flex;align-items:center;gap:.4em;min-width:0;cursor:pointer;transition:opacity .2s}
.b4-rn small{flex:none;width:1.7em;font-size:.52em;color:var(--g3);font-weight:700;text-align:right}
.b4-rn img{flex:none;width:1.45em;height:1.45em;border-radius:50%;object-fit:cover}
.b4-rn b{font-size:.62em;font-weight:600;white-space:nowrap}
.b4-c{position:relative;height:1.8em;border-radius:.42em;display:grid;place-items:center;background-image:linear-gradient(180deg,rgba(255,255,255,.42),rgba(255,255,255,0) 72%);background-color:var(--h);box-shadow:inset 0 -.12em 0 rgba(22,33,58,.07);cursor:pointer;transition:opacity .2s,transform .25s var(--sp),box-shadow .2s}
.b4-c b{font-size:.62em;font-weight:650;color:rgba(22,33,58,.82);font-variant-numeric:tabular-nums}
.b4-c.tt{margin-left:.35em;box-shadow:inset 0 0 0 .1em rgba(255,255,255,.75),0 .3em .7em -.35em rgba(22,33,58,.3)}
.b4-c.tt b{font-size:.7em;font-weight:750;color:var(--ink)}
.pn:not(.in) .b4-c{opacity:0}
.pn.in .b4-c{animation:b4pop .45s var(--sp) backwards;animation-delay:var(--dl)}
.pn.b4-x .b4-c:not(.on){opacity:.22}
.pn.b4-x .b4-rn:not(.on),.pn.b4-x .b4-hh span:not(.on){opacity:.35}
.b4-c:hover{transform:scale(1.14);box-shadow:0 0 0 .14em var(--ink),0 .6em 1.1em -.4em rgba(22,33,58,.45);z-index:3}
.b4-hr.b4-me{background:#fff;border-radius:.6em;margin:.1em -1.1em .1em -1.35em;padding:.35em 1.1em .35em 1.35em;transform:rotate(-.7deg);box-shadow:0 .2em .5em rgba(22,33,58,.06),0 1.4em 2.6em -.6em rgba(22,33,58,.25);z-index:2}
.b4-hr.b4-me::before{content:'';position:absolute;left:-.2em;top:50%;width:.25em;height:55%;transform:translateY(-50%);border-radius:1em;background:var(--ink)}
.b4-hr.b4-me .b4-rn b{font-weight:750}
.pn:not(.in) .b4-hr.b4-me{transform:none;box-shadow:none}
/* s5 범프 */
.b4-bl{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.5s var(--e) var(--dl)}
.pn:not(.in) .b4-bl{stroke-dashoffset:1}
/* ── 상세 창 큰 시각화 (rem) ── */
.b4-vsv svg{display:block;width:100%;max-height:27rem;font-family:Pretendard,sans-serif}
.b4-dr{display:grid;grid-template-columns:5.5rem 1fr 3rem;align-items:center;gap:1rem;height:2.7rem}
.b4-dr>b{font-size:.85rem;font-weight:700}
.b4-dr>span{font-size:.95rem;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.b4-dt{position:relative;height:100%}
.b4-dt::before{content:'';position:absolute;left:0;right:0;top:50%;height:.5rem;transform:translateY(-50%);border-radius:99px;background:#eef1f4}
.b4-dt .rg{position:absolute;top:50%;height:.5rem;transform:translateY(-50%);border-radius:99px;background:linear-gradient(90deg,#dadaf8,#c9d8ff);animation:grow .6s var(--e) both;transform-origin:left}
.b4-dt .av{position:absolute;top:50%;width:.9rem;height:.9rem;margin-left:-.45rem;transform:translateY(-50%);border-radius:50%;background:#fff;box-shadow:inset 0 0 0 2px #858c96}
.b4-dt .me{position:absolute;top:50%;width:1.25rem;height:1.25rem;margin:-.625rem 0 0 -.625rem;border-radius:50%;box-shadow:0 0 0 .2rem #fff,0 .4rem .8rem -.2rem rgba(22,33,58,.45);animation:pop .5s var(--sp) both}
.b4-dax{display:grid;grid-template-columns:5.5rem 1fr 3rem;gap:1rem;height:1.2rem}
.b4-dax div{position:relative}
.b4-dax em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.68rem;font-weight:650;color:var(--g3)}
.b4-dlg{display:flex;gap:1rem;margin-top:.6rem;font-size:.72rem;font-weight:650;color:var(--g2)}
.b4-dlg i{display:inline-block;width:.7rem;height:.7rem;border-radius:50%;margin-right:.35rem;vertical-align:-.05rem}
.b4-tls{display:grid;grid-template-columns:repeat(auto-fit,minmax(5.6rem,1fr));gap:.6rem}
.b4-tl{display:flex;flex-direction:column;gap:.3rem;padding:.8rem .8rem .9rem;border-radius:.9rem;background-image:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0) 70%);background-color:var(--h);box-shadow:inset 0 -.15rem 0 rgba(22,33,58,.06);animation:pop .5s var(--sp) both}
.b4-tl.me{box-shadow:0 0 0 .18rem var(--ink),0 .8rem 1.5rem -.8rem rgba(22,33,58,.5)}
.b4-tl img{width:1.9rem;height:1.9rem;border-radius:50%;object-fit:cover;box-shadow:0 0 0 .15rem rgba(255,255,255,.7)}
.b4-tl small{font-size:.72rem;font-weight:700;color:rgba(22,33,58,.62)}
.b4-tl b{font-size:1.6rem;font-weight:800;letter-spacing:-.04em;line-height:1}
.b4-stg{display:grid;grid-template-columns:repeat(4,1fr);gap:.75rem}
.b4-sg{position:relative;padding:1rem 1.15rem 1.1rem;border-radius:1rem;background:#f5f7fa;animation:pop .5s var(--sp) both}
.b4-sg.hi{background:var(--ink);color:#fff}
.b4-sg small{display:block;font-size:.72rem;font-weight:700;color:var(--g2)}
.b4-sg.hi small{color:#858c96}
.b4-sg b{display:block;font-size:2.1rem;font-weight:800;letter-spacing:-.05em;margin-top:.35rem;line-height:1}
.b4-sg b span{font-size:.9rem;font-weight:700;margin-left:.1rem}
.b4-sg em{position:absolute;right:1rem;top:1rem;padding:.15rem .5rem;border-radius:99px;font-style:normal;font-size:.72rem;font-weight:750}
.b4-sg em.u{background:#eaf0ff;color:var(--up)}.b4-sg em.d{background:#efeffd;color:var(--dn)}.b4-sg em.z{background:#eef1f4;color:var(--g2)}
`);

/* ── 데이터 ── */
const S4_CN=FLW.map(f=>f[0]); // 분석력 문제해결 소통 협업 실행력 적응
// [이름, 사진, 성향, 성향색, 역량 6개(S4_CN 순서), 종합]
const S4_P=[
 ['김민준','c6','긍정 · 추진','#3b82f6',[74,84,80,86,79,76],86],
 ['박서연','c2','정직 · 꼼꼼','#22c55e',[79,74,77,82,75,78],84],
 ['오지우','c7','차분 · 조율','#eab308',[68,79,85,77,74,80],84],
 ['서예린','c8','정직 · 꼼꼼','#22c55e',[84,77,71,75,82,70],83],
 ['장도현','c9','강렬 · 주도','#f97316',[76,81,74,71,80,77],83],
 ['윤태오','c1','창의 · 탐색','#8b5cf6',FLW.map(f=>f[1]),82],
 ['김하린','c0','긍정 · 추진','#3b82f6',[76,80,79,74,81,70],81],
 ['이도윤','c10','창의 · 탐색','#8b5cf6',[74,72,76,79,70,73],78],
 ['한승민','c3','차분 · 조율','#eab308',[70,73,78,80,69,75],76],
 ['신재윤','c4','강렬 · 주도','#f97316',[77,75,68,66,78,71],75]
];
const S4_ME=5, S4_MV=82;
const S4_IMG=c=>`../sheet2/img/${c}.jpg`;
const S4_R=(()=>{let s=7;return ()=>(s=(s*9301+49297)%233280)/233280})();

/* ── s1 비스웜 분포 ── */
const S4_G=(()=>{
  const own=spread(68,62,73).sort((a,b)=>a-b).slice(0,38).map(v=>({v,n:''}));
  S4_P.forEach((p,i)=>{if(i!==S4_ME)own.push({v:p[5],n:p[0]})});
  const cut=a=>a.filter((_,i)=>i!==24).map(v=>({v,n:''}));
  return [['이번 공고',own.sort((a,b)=>a.v-b.v)],['같은 직군',cut(spread(68,61,75))],['지난 합격자',cut(spread(80,76,85))]];
})();
const S4_X=v=>(v-45)/55*100;
function S4_lay(g){
  const a=S4_G[g][1],st={};st[Math.round(S4_MV/2)]=1;
  const dots=a.map((o,i)=>{const b=Math.round(o.v/2),k=st[b]||0;st[b]=k+1;return {...o,i,x:S4_X(o.v),off:k?Math.ceil(k/2)*(k%2?-1:1):0}});
  const vs=a.map(o=>o.v).concat(S4_MV).sort((x,y)=>x-y),rank=a.filter(o=>o.v>S4_MV).length+1;
  return {dots,vs,p25:vs[12],p75:vs[35],rank,pct:Math.max(1,Math.floor(rank/48*100)),up:vs.filter(v=>v>=REQ).length};
}
const S4_t1=(g,d)=>`<b>${d.v}</b>${d.n||'지원자'} · ${S4_G[g][0]}`;
const S4_tm=(g,L)=>`<b>상위 ${L.pct}%</b>윤태오 ${S4_MV} · ${S4_G[g][0]} ${L.rank}위 / 48명`;
function s1(){
  const L=S4_lay(0),mx=S4_X(S4_MV);
  const ax=[];for(let v=45;v<=100;v+=5)ax.push(`<i class="${v%10?'':'m'}" style="left:${S4_X(v)}%"></i>${v%10||v<50?'':`<em style="left:${S4_X(v)}%">${v}</em>`}`);
  const dots=L.dots.map(d=>`<i class="b4-d hv ${d.v>=REQ?'up':''}" style="left:${d.x}%;top:calc(50% + ${d.off*.58}em);--dl:${d.i*14}ms"${T(S4_t1(0,d))} data-d="s1:0-${d.i}"></i>`).join('');
  return `<section class="pn" data-p="s1">
   <div class="ph">${si('<path d="M4 20h16"/><circle cx="7" cy="15" r="1.5"/><circle cx="11" cy="11" r="1.5"/><circle cx="11" cy="15.5" r="1.5"/><circle cx="15" cy="13" r="1.5"/><circle cx="18" cy="16" r="1.5"/><circle cx="15" cy="8" r="1.5"/>','i ic')}<h3>종합 점수 분포</h3>
    <div class="r"><div class="tg b4-tg">${S4_G.map((g,i)=>`<button class="${i?'':'on'}" data-g="${i}">${g[0]}</button>`).join('')}</div></div></div>
   <div class="b4-lg"><span class="lgd"><i class="k1"></i>윤태오</span><span class="lgd"><i class="k2"></i>가운데 50%</span><span class="lgd"><i class="k3"></i>요구 ${REQ}</span></div>
   <div class="b4-sw">
    <div class="b4-pl">
     <i class="b4-bd" style="left:${S4_X(L.p25)}%;width:${S4_X(L.p75)-S4_X(L.p25)}%"></i>
     <i class="b4-rq" style="left:${S4_X(REQ)}%"><em>요구 ${REQ}</em></i>
     <i class="b4-stm" style="left:${mx}%"></i>
     ${dots}
     <i class="b4-md hv" style="left:${mx}%;top:50%"${T(S4_tm(0,L))} data-d="s1:0-me"></i>
     <button class="b4-bg hv" style="left:${mx}%"${T(S4_tm(0,L))} data-d="s1:0-me"><img src="${S4_IMG('c1')}" alt=""><b>상위 ${L.pct}%</b></button>
    </div>
    <div class="b4-ax">${ax.join('')}</div>
   </div>
  </section>`;
}
function S4_set(sec,g){
  const pn=$('[data-p="s1"]',sec),L=S4_lay(g),ds=$$('.b4-d',pn);
  L.dots.forEach((d,i)=>{const el=ds[i];el.style.left=d.x+'%';el.style.top=`calc(50% + ${d.off*.58}em)`;el.classList.toggle('up',d.v>=REQ);el.dataset.tip=S4_t1(g,d);el.dataset.d=`s1:${g}-${i}`});
  const bd=$('.b4-bd',pn);bd.style.left=S4_X(L.p25)+'%';bd.style.width=(S4_X(L.p75)-S4_X(L.p25))+'%';
  const bg=$('.b4-bg',pn),me=$('.b4-md',pn);
  [bg,me].forEach(x=>{x.dataset.tip=S4_tm(g,L);x.dataset.d=`s1:${g}-me`});
  $('b',bg).textContent=`상위 ${L.pct}%`;bg.classList.remove('b4-fl');void bg.offsetWidth;bg.classList.add('b4-fl');
}

/* ── s2 사분면 산점도 ── */
const S4_SC=(()=>{
  const xs=spread(74,66,82).filter((_,i)=>i%8!==7),ys=spread(62,55,70).filter((_,i)=>i%8!==7);
  const ord=ys.map((_,i)=>[i+(S4_R()-.5)*30,i]).sort((a,b)=>a[0]-b[0]).map(a=>a[1]);
  return xs.map((x,i)=>[Math.round((x+(S4_R()-.5)*1.6)*10)/10,Math.round((ys[ord[i]]+(S4_R()-.5)*1.6)*10)/10]);
})();
const S4_Q=['협업 강 · 분석 확인','분석 · 협업 고르게','둘 다 확인','분석 강 · 협업 확인'];
const S4_q=(x,y)=>(x>=REQ?1:0)+(y>=REQ?0:2);
const S4_QN=(()=>{const n=[0,0,0,0];S4_SC.forEach(p=>n[S4_q(p[0],p[1])]++);S4_P.slice(0,6).forEach(p=>n[S4_q(p[4][0],p[4][3])]++);return n})();
function S4_sc(pre){
  const L=44,R=428,T0=14,B=266,sx=v=>L+(v-45)/50*(R-L),sy=v=>B-(v-45)/50*(B-T0),cx=sx(REQ),cy=sy(REQ);
  let g='';
  for(let v=45;v<=95;v+=5){const mj=v%10===0;g+=`<line x1="${sx(v)}" y1="${T0}" x2="${sx(v)}" y2="${B}" stroke="${mj?'#e8ecf0':'#f5f7fa'}"/><line x1="${L}" y1="${sy(v)}" x2="${R}" y2="${sy(v)}" stroke="${mj?'#e8ecf0':'#f5f7fa'}"/>`;
    if(mj)g+=`<text x="${sx(v)}" y="${B+15}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text><text x="${L-8}" y="${sy(v)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`}
  const qr=[[L,T0,cx-L,cy-T0,'#f5f7fa'],[cx,T0,R-cx,cy-T0,`url(#${pre}g1)`],[L,cy,cx-L,B-cy,'#f5f7fa'],[cx,cy,R-cx,B-cy,`url(#${pre}g3)`]].map(r=>`<rect x="${r[0]}" y="${r[1]}" width="${r[2]}" height="${r[3]}" fill="${r[4]}"/>`).join('');
  const ql=[[L+9,T0+17,'start'],[R-9,T0+17,'end'],[L+9,B-10,'start'],[R-9,B-10,'end']].map((p,i)=>`<g class="b4-qd hv"${T(`<b>${S4_QN[i]}명</b>${S4_Q[i]}`)} data-d="s2:q${i}"><text x="${p[0]}" y="${p[1]}" text-anchor="${p[2]}" font-size="10.5" font-weight="700" fill="${i===3?'#16213a':'#50575f'}" paint-order="stroke" stroke="#fff" stroke-width="3" stroke-opacity=".7">${S4_Q[i]}<tspan fill="#858c96" font-weight="600"> · ${S4_QN[i]}명</tspan></text></g>`).join('');
  const dots=S4_SC.map((p,i)=>`<circle class="b4-sd hv" style="--dl:${i*12}ms" cx="${sx(p[0])}" cy="${sy(p[1])}" r="3.6" fill="${S4_q(p[0],p[1])===1?'#7ea3f5':'#c3cad2'}" stroke="#fff" stroke-width=".9"${T(`<b>${Math.round(p[0])} · ${Math.round(p[1])}</b>지원자 · 분석력 · 협업`)} data-d="s2:d${i}"/>`).join('');
  const MP=S4_P[S4_ME],mx=sx(MP[4][0]),my=sy(MP[4][3]);
  const faces=S4_P.slice(0,6).map((p,i)=>({p,i})).sort((a,b)=>(a.i===S4_ME)-(b.i===S4_ME)).map(({p,i})=>{const me=i===S4_ME,x=sx(p[4][0]),y=sy(p[4][3]),r=me?15:12;
    return `<g class="b4-fc hv" style="--dl:${650+i*90}ms"${T(`<b>${p[4][0]} · ${p[4][3]}</b>${p[0]} · 분석력 · 협업`)} data-d="s2:f${i}">
     <clipPath id="${pre}c${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath>
     <circle cx="${x}" cy="${y}" r="${r+2.6}" fill="#fff" filter="url(#${pre}sh)"/>
     <image href="${S4_IMG(p[1])}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" clip-path="url(#${pre}c${i})" preserveAspectRatio="xMidYMid slice"/>
     <circle cx="${x}" cy="${y}" r="${r+1.3}" fill="none" stroke="${me?'#16213a':p[3]}" stroke-width="${me?2.6:2}"/>
     ${me?`<rect x="${x-21}" y="${y-r-22}" width="42" height="16" rx="8" fill="#16213a"/><text x="${x}" y="${y-r-11}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">윤태오</text>`
       :(Math.abs(x-mx)<48&&Math.abs((y+r+10)-(my-22))<14?`<text x="${x+(x<mx?-r-5:r+5)}" y="${y+3.5}" text-anchor="${x<mx?'end':'start'}" font-size="9.5" font-weight="650" fill="#50575f" paint-order="stroke" stroke="#fff" stroke-width="3">${p[0]}</text>`:`<text x="${x}" y="${y+r+13}" text-anchor="middle" font-size="9.5" font-weight="650" fill="#50575f" paint-order="stroke" stroke="#fff" stroke-width="3">${p[0]}</text>`)}</g>`}).join('');
  return `<svg viewBox="0 0 440 300"><defs>
    <linearGradient id="${pre}g1" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e3eaff"/><stop offset="1" stop-color="#f4f7ff"/></linearGradient>
    <linearGradient id="${pre}g3" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#f1f1fd"/><stop offset="1" stop-color="#f8f8fe"/></linearGradient>
    <filter id="${pre}sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#16213a" flood-opacity=".22"/></filter></defs>
   <rect x="${L}" y="${T0}" width="${R-L}" height="${B-T0}" rx="10" fill="#fff"/>${qr}${g}
   <line x1="${cx}" y1="${T0-4}" x2="${cx}" y2="${B}" stroke="#16213a" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="4 3"/>
   <line x1="${L}" y1="${cy}" x2="${R+4}" y2="${cy}" stroke="#16213a" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="4 3"/>
   ${ql}${dots}${faces}
   <text x="${R}" y="${B+30}" text-anchor="end" font-size="10.5" font-weight="700" fill="#16213a">분석력 →</text>
   <text transform="translate(12 ${(T0+B)/2}) rotate(-90)" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16213a">협업 →</text>
  </svg>`;
}
function s2(){
  return `<section class="pn" data-p="s2">
   <div class="ph">${si('<path d="M4 4v16h16"/><circle cx="9" cy="14" r="1.6"/><circle cx="13" cy="9" r="1.6"/><circle cx="17" cy="12" r="1.6"/><path d="M12 4v12M4 12h16" stroke-dasharray="2 2"/>','i ic')}<h3>분석력 × 협업</h3>
    <div class="r"><span class="lgd"><i class="k3"></i>요구 ${REQ}</span><span class="flt">얼굴 · 상위 6명</span></div></div>
   <div class="b4-sv">${S4_sc('b4s')}</div>
  </section>`;
}

/* ── s3 평행 좌표 ── */
const S4_RG=S4_CN.map(c=>RNG.find(r=>r[0]===c));
function S4_pc(){
  const xs=S4_CN.map((_,i)=>34+i*74.4),y=v=>262-(v-60)/30*218;
  let g='';
  for(let v=60;v<=90;v+=5)g+=`<line x1="${xs[0]}" y1="${y(v)}" x2="${xs[5]}" y2="${y(v)}" stroke="${v%10?'#f5f7fa':'#e8ecf0'}"/>${v%10?'':`<text x="${xs[0]-12}" y="${y(v)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`}`;
  const axes=xs.map((x,i)=>`<rect x="${x-6}" y="${y(S4_RG[i][4])}" width="12" height="${y(S4_RG[i][3])-y(S4_RG[i][4])}" rx="6" fill="url(#b4pg)"/>
    <line x1="${x}" y1="${y(90)-4}" x2="${x}" y2="${y(60)}" stroke="#cfd5dc" stroke-width="1.2"/>
    ${[60,65,70,75,80,85,90].map(v=>`<line x1="${x-2.5}" y1="${y(v)}" x2="${x+2.5}" y2="${y(v)}" stroke="#cfd5dc"/>`).join('')}
    <text x="${x}" y="22" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16213a">${S4_CN[i]}</text>`).join('');
  const lines=S4_P.slice(0,6).map((p,i)=>({p,i})).sort((a,b)=>(a.i===S4_ME)-(b.i===S4_ME)).map(({p,i})=>{const me=i===S4_ME,pt=p[4].map((v,j)=>[xs[j],y(v)]);
    const d=pt.reduce((s,q,j)=>j?s+` C${pt[j-1][0]+30},${pt[j-1][1]} ${q[0]-30},${q[1]} ${q[0]},${q[1]}`:`M${q[0]},${q[1]}`,'');
    return `<g class="b4-ln hv" data-s3="${i}"${T(`<b>${p[5]}</b>${p[0]} · 종합 · ${p[2]}`)} data-d="s3:${i}">
     <path d="${d}" fill="none" stroke="transparent" stroke-width="12"/>
     ${me?`<path class="b4-lp" pathLength="1" style="--dl:600ms" d="${d}" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`:''}
     <path class="b4-lp" pathLength="1" style="--dl:${me?600:i*110}ms" d="${d}" fill="none" stroke="${p[3]}" stroke-width="${me?4.2:2.2}" stroke-opacity="${me?1:.8}" stroke-linecap="round"${me?' filter="url(#b4psh)"':''}/>
     ${pt.map((q,j)=>`<circle class="b4-nd" style="--dl:${900+j*60}ms" cx="${q[0]}" cy="${q[1]}" r="${me?4.6:3.2}" fill="#fff" stroke="${p[3]}" stroke-width="2"/>`).join('')}
     ${pt.map((q,j)=>`<text class="b4-vl" x="${q[0]+(j===5?-9:9)}" y="${q[1]-7}" text-anchor="${j===5?'end':'start'}" font-size="10" font-weight="750" fill="#16213a" paint-order="stroke" stroke="#fff" stroke-width="3">${p[4][j]}</text>`).join('')}
    </g>`}).join('');
  return `<svg viewBox="0 0 440 280"><defs>
    <linearGradient id="b4pg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9d8ff" stop-opacity=".9"/><stop offset="1" stop-color="#dadaf8" stop-opacity=".9"/></linearGradient>
    <filter id="b4psh" x="-10%" y="-30%" width="120%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#8b5cf6" flood-opacity=".35"/></filter></defs>
   ${g}<line x1="${xs[0]}" y1="${y(REQ)}" x2="${xs[5]}" y2="${y(REQ)}" stroke="#16213a" stroke-opacity=".45" stroke-width="1.3" stroke-dasharray="4 3"/>
   ${axes}${lines}</svg>`;
}
function s3(){
  const ch=S4_P.slice(0,6).map((p,i)=>`<button class="b4-chp ${i===S4_ME?'me':''}" data-s3="${i}"${T(`<b>${p[5]}</b>${p[0]} · 종합`)} data-d="s3:${i}"><img src="${S4_IMG(p[1])}" alt=""><i style="background:${p[3]}"></i>${p[0]}</button>`).join('');
  return `<section class="pn" data-p="s3">
   <div class="ph">${si('<path d="M5 4v16M12 4v16M19 4v16"/><path d="M5 15l7-7 7 5"/>','i ic')}<h3>상위 6명 역량선</h3>
    <div class="r"><span class="lgd"><i class="k2"></i>48명 가운데 50%</span><span class="lgd"><i class="k3"></i>요구 ${REQ}</span></div></div>
   <div class="b4-sv">${S4_pc()}</div>
   <div class="b4-chs">${ch}</div>
  </section>`;
}

/* ── s4 히트맵 표 ── */
const S4_CC=[...S4_CN,'종합'];
const S4_v=(i,j)=>j<6?S4_P[i][4][j]:S4_P[i][5];
function s4(){
  const hd=`<div class="b4-hr b4-hh"><span></span>${S4_CC.map((c,j)=>`<span data-c="${j}"${T(`<b>${c}</b>상위 10명 · 가장 높은 ${Math.max(...S4_P.map((_,i)=>S4_v(i,j)))}`)} data-d="s4:c-${j}">${c}</span>`).join('')}</div>`;
  const rows=S4_P.map((p,i)=>`<div class="b4-hr ${i===S4_ME?'b4-me':''}">
    <div class="b4-rn" data-r="${i}"${T(`<b>${p[5]}</b>${p[0]} · 종합 ${i+1}위`)} data-d="s4:r-${i}"><small>${i+1}</small><img src="${S4_IMG(p[1])}" alt=""><b>${p[0]}</b></div>
    ${S4_CC.map((c,j)=>{const v=S4_v(i,j);return `<span class="b4-c ${j===6?'tt':''}" data-r="${i}" data-c="${j}" style="--h:${heat(v)};--dl:${i*45+j*30}ms"${T(`<b>${v}</b>${p[0]} · ${c}`)} data-d="s4:${i}-${j}"><b>${v}</b></span>`}).join('')}</div>`).join('');
  return `<section class="pn" data-p="s4">
   <div class="ph">${si('<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 9.3h16M4 14.6h16M9.3 4v16M14.6 4v16"/>','i ic')}<h3>상위 10명 한눈에</h3>
    <div class="r"><span class="b4-hl">${62}<i style="background:linear-gradient(90deg,${heat(62)},${heat(71)},${heat(80)})"></i>${80}</span></div></div>
   <div class="b4-hb">${hd}${rows}</div>
  </section>`;
}

/* ── s5 범프 차트 ── */
const S4_ST=['서류','역검','1차 영상','2차 면접'];
// [S4_P 번호, 단계별 순위]
const S4_BR=[[0,[3,1,3,4]],[1,[2,2,1,1]],[2,[7,3,4,2]],[3,[5,4,6,7]],[4,[6,5,8,8]],[5,[8,6,2,3]],[6,[1,7,5,5]],[8,[4,8,7,6]]];
const S4_dl=r=>r[0]-r[3]; // + 오름
function S4_bp(){
  const xs=[120,340,560,780],y=r=>70+(r-1)*34;
  const cols=xs.map((x,j)=>`<rect x="${x-64}" y="46" width="128" height="276" rx="16" fill="${j%2?'#f5f7fa':'#f5f7fa'}"/>
    <rect x="${x-34}" y="14" width="68" height="22" rx="11" fill="${j===3?'#16213a':'#fff'}" stroke="${j===3?'none':'#e3e7ec'}"/>
    <text x="${x}" y="29" text-anchor="middle" font-size="11.5" font-weight="700" fill="${j===3?'#fff':'#16213a'}">${S4_ST[j]}</text>`).join('')
   +xs.slice(0,3).map((x,j)=>`<path d="M${x+70},25 l10,0 m-4,-4 l4,4 l-4,4" fill="none" stroke="#cfd5dc" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" transform="translate(${(xs[j+1]-x)/2-75} 0)"/>`).join('');
  const rk=[1,2,3,4,5,6,7,8].map(r=>`<text x="44" y="${y(r)+4}" text-anchor="end" font-size="10.5" font-weight="650" fill="#adb4bc">${r}위</text><line x1="56" y1="${y(r)}" x2="${xs[3]}" y2="${y(r)}" stroke="#e8ecf0" stroke-dasharray="2 4"/>`).join('');
  const ln=S4_BR.map((b,k)=>({b,k})).sort((a,c)=>(a.b[0]===S4_ME)-(c.b[0]===S4_ME)).map(({b,k})=>{const p=S4_P[b[0]],me=b[0]===S4_ME,pt=b[1].map((r,j)=>[xs[j],y(r)]),dl=S4_dl(b[1]),big=Math.abs(dl)>=3;
    const d=pt.reduce((s,q,j)=>j?s+` C${pt[j-1][0]+110},${pt[j-1][1]} ${q[0]-110},${q[1]} ${q[0]},${q[1]}`:`M${q[0]},${q[1]}`,'');
    const ex=xs[3],ey=pt[3][1],fr=13;
    const tip=big?`<b>${dl>0?'▲':'▼'}${Math.abs(dl)}</b>${p[0]} · 서류 ${b[1][0]}위 → 2차 면접 ${b[1][3]}위`:`<b>${b[1][3]}위</b>${p[0]} · 서류 ${b[1][0]}위 → 2차 면접 ${b[1][3]}위`;
    return `<g class="hv" data-d="s5:${k}"${T(tip)}>
     <path class="b4-bl" pathLength="1" style="--dl:${me?700:k*90}ms" d="${d}" fill="none" stroke="#fff" stroke-width="${me?12:8}" stroke-linecap="round"/>
     <path class="b4-bl" pathLength="1" style="--dl:${me?700:k*90}ms" d="${d}" fill="none" stroke="${p[3]}" stroke-width="${me?7:3.6}" stroke-opacity="${me?1:.7}" stroke-linecap="round"/>
     ${pt.map((q,j)=>`<g class="b4-nd" style="--dl:${1000+j*80+k*20}ms"${T(`<b>${b[1][j]}위</b>${p[0]} · ${S4_ST[j]}`)}><circle cx="${q[0]}" cy="${q[1]}" r="${me?11.5:9}" fill="${me?'#16213a':'#fff'}" stroke="${me?'#fff':p[3]}" stroke-width="${me?2.5:2.2}"/><text x="${q[0]}" y="${q[1]+3.6}" text-anchor="middle" font-size="${me?11:9.5}" font-weight="750" fill="${me?'#fff':'#16213a'}">${b[1][j]}</text></g>`).join('')}
     <g class="b4-ef" style="--dl:${1400+k*40}ms">
      <clipPath id="b4bc${k}"><circle cx="${ex+30}" cy="${ey}" r="${fr}"/></clipPath>
      <circle cx="${ex+30}" cy="${ey}" r="${fr+2.4}" fill="#fff" filter="url(#b4bsh)"/>
      <image href="${S4_IMG(p[1])}" x="${ex+30-fr}" y="${ey-fr}" width="${fr*2}" height="${fr*2}" clip-path="url(#b4bc${k})" preserveAspectRatio="xMidYMid slice"/>
      <circle cx="${ex+30}" cy="${ey}" r="${fr+1.2}" fill="none" stroke="${me?'#16213a':p[3]}" stroke-width="${me?2.4:1.8}"/>
      <text x="${ex+52}" y="${ey+5}" font-size="${me?16:14}" font-weight="800" fill="${me?'#16213a':'#50575f'}">${b[1][3]}<tspan font-size="10" font-weight="650">위</tspan></text>
      <text x="${ex+82}" y="${ey+4}" font-size="11.5" font-weight="${me?750:600}" fill="${me?'#16213a':'#50575f'}">${p[0]}</text>
      ${big?`<rect x="${ex+124}" y="${ey-9}" width="38" height="18" rx="9" fill="${dl>0?'#eaf0ff':'#efeffd'}"/><text x="${ex+143}" y="${ey+4}" text-anchor="middle" font-size="10.5" font-weight="750" fill="${dl>0?'#1f5eff':'#5b5bd6'}">${dl>0?'▲':'▼'}${Math.abs(dl)}</text>`:''}
     </g></g>`}).join('');
  return `<svg viewBox="0 0 950 330"><defs><filter id="b4bsh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#16213a" flood-opacity=".25"/></filter></defs>${cols}${rk}${ln}</svg>`;
}
function s5(){
  return `<section class="pn wide" data-p="s5">
   <div class="ph">${si('<path d="M4 7c4 0 5 10 9 10s4-6 7-6"/><path d="M4 17c4 0 5-8 9-8s4 4 7 4" opacity=".5"/>','i ic')}<h3>단계별 순위 변화</h3>
    <div class="r"><span class="lgd"><i class="k1"></i>윤태오</span><span class="lgd" style="color:var(--up)">▲ 3계단 이상 오름</span><span class="lgd" style="color:var(--dn)">▼ 3계단 이상 내림</span><span class="flt">8명 · 4단계</span></div></div>
   <div class="b4-sv">${S4_bp()}</div>
  </section>`;
}

/* ── 클릭 상세 ── */
const S4_nm=(n,c)=>`<span style="display:inline-flex;align-items:center;gap:.5rem"><i style="width:.55rem;height:.55rem;border-radius:50%;background:${c}"></i>${n}</span>`;
Object.assign(D,{
 s1:k=>{const [gs,is]=k.split('-'),g=+gs,L=S4_lay(g),me=is==='me',d=me?null:L.dots[+is],v=me?S4_MV:d.v;
  const bs=[[85,999,'85 이상'],[80,85,'80 ~ 84'],[75,80,'75 ~ 79'],[70,75,'70 ~ 74'],[0,70,'70 미만']],cn=bs.map(b=>L.vs.filter(x=>x>=b[0]&&x<b[1]).length);
  return {t:'종합 점수 분포',s:`${S4_G[g][0]} · ${me?'윤태오':(d.n||'지원자')} ${v}점`,
  h:pipe(['종합 점수 48명',['역검 214문항','영상 답변 6개']],['비교 집단마다 같은 점수끼리 쌓기',['2점 단위','요구 '+REQ]],[`윤태오 상위 ${L.pct}%`,[S4_G[g][0],`${L.rank}위 / 48명`]])
   +tbl(['점수 구간','인원','명'],bs.map((b,i)=>[b[2],cn[i],cn[i],v>=b[0]&&v<b[1]]),Math.max(...cn))}},
 s2:k=>{const t=k[0],i=+k.slice(1);let s,q;
  if(t==='f'){const p=S4_P[i];q=S4_q(p[4][0],p[4][3]);s=`${p[0]} · 분석력 ${p[4][0]} · 협업 ${p[4][3]}`}
  else if(t==='d'){const p=S4_SC[i];q=S4_q(p[0],p[1]);s=`지원자 · 분석력 ${Math.round(p[0])} · 협업 ${Math.round(p[1])}`}
  else{q=i;s=`${S4_Q[i]} · ${S4_QN[i]}명`}
  return {t:'분석력 × 협업',s,
  h:pipe(['48명 × 분석력 · 협업',['역검 점수']],['요구 '+REQ+'으로 네 칸 나누기',['가로 분석력','세로 협업']],['윤태오는 분석 강 · 협업 확인',['분석력 82 · 협업 64','2차에서 협업을 물어봐요']])
   +tbl(['사분면','인원','명'],S4_Q.map((n,j)=>[n,S4_QN[j],S4_QN[j],j===q]),48)}},
 s3:k=>{const p=S4_P[+k],hi=p[4].indexOf(Math.max(...p[4])),lo=p[4].indexOf(Math.min(...p[4]));
  return {t:'상위 6명 역량선',s:`${p[0]} · ${p[2]}`,
  h:pipe(['상위 6명 × 역량 6개',['종합 높은 순']],['역량마다 세로축 · 사람마다 선 하나',['같은 높이 = 같은 점수','띠 = 48명 가운데 50%']],[`${p[0]} · ${S4_CN[hi]} ${p[4][hi]} 가장 높아요`,[`${S4_CN[lo]} ${p[4][lo]} 가장 낮아요`]])
   +tbl(['역량',p[0]+' 점수','점'],S4_CN.map((c,j)=>[c+` <small style="color:var(--g3);font-weight:600">· 6명 평균 ${Math.round(S4_P.slice(0,6).reduce((a,q)=>a+q[4][j],0)/6)}</small>`,p[4][j],p[4][j],j===hi]),100)}},
 s4:k=>{const [a,b]=k.split('-');
  if(a==='c'){const j=+b,o=S4_P.map((p,i)=>[p,S4_v(i,j),i]).sort((x,y)=>y[1]-x[1]);
   return {t:'상위 10명 한눈에',s:`${S4_CC[j]} · 높은 순`,
   h:pipe(['상위 10명 × 역량 6개 + 종합',['종합 높은 순']],['점수를 칸 색으로',['62 이하 주황','80 이상 초록']],[`${S4_CC[j]} · ${o[0][0][0]} ${o[0][1]} 가장 높아요`,[`윤태오 ${S4_v(S4_ME,j)} · ${o.findIndex(x=>x[2]===S4_ME)+1}번째`]])
    +tbl(['지원자',S4_CC[j],'점'],o.map(x=>[S4_nm(x[0][0],x[0][3]),x[1],x[1],x[2]===S4_ME]),100)}}
  const i=a==='r'?+b:+a,j=a==='r'?-1:+b,p=S4_P[i];
  return {t:'상위 10명 한눈에',s:j<0?`${p[0]} · 종합 ${p[5]}`:`${p[0]} · ${S4_CC[j]} ${S4_v(i,j)}`,
  h:pipe(['상위 10명 × 역량 6개 + 종합',['종합 높은 순']],['점수를 칸 색으로',['62 이하 주황','80 이상 초록']],[`${p[0]} · 종합 ${i+1}위`,[p[2]]])
   +tbl(['역량',p[0]+' 점수','점'],S4_CC.map((c,x)=>[c,S4_v(i,x),S4_v(i,x),x===j]),100)}},
 s5:k=>{const b=S4_BR[+k],p=S4_P[b[0]],dl=S4_dl(b[1]);
  return {t:'단계별 순위 변화',s:`${p[0]} · 서류 ${b[1][0]}위 → 2차 면접 ${b[1][3]}위`,
  h:pipe(['단계별 점수 · 8명',S4_ST],['단계마다 8명 순위 매기기',['곡선 = 순위 이동','3계단 이상이면 표시']],[`${p[0]} ${dl>0?dl+'계단 올랐어요':dl<0?(-dl)+'계단 내려갔어요':'그대로예요'}`,[`서류 ${b[1][0]}위`,`2차 면접 ${b[1][3]}위`]])
   +tbl(['단계','순위 (8명 중)','위'],S4_ST.map((s,j)=>[s,9-b[1][j],b[1][j]+'위',j===3]),8)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 s1:k=>{const g=+k.split('-')[0],L=S4_lay(g),X=x=>(x-40)/60*100,st={};
  const dots=L.dots.map((d,i)=>{const b=Math.round(d.v/2);st[b]=(st[b]||0)+1;return `<i class="d ${d.v>=REQ?'up':''}" style="left:${X(d.v)}%;bottom:calc(1.6rem + ${(st[b]-1)*.72}rem);animation-delay:${i*12}ms"></i>`}).join('');
  const h=st[Math.round(S4_MV/2)]||0;
  return `<div class="vz"><h4>${S4_G[g][0]} · 48명 중 위치<small>요구를 넘은 사람 ${L.up}명</small></h4><div class="bee2"><span class="bnd" style="left:${X(L.p25)}%;width:${X(L.p75)-X(L.p25)}%"></span><span class="rqx" style="left:${X(REQ)}%"><em>요구 ${REQ}</em></span>${dots}
   <i class="d me" style="left:${X(S4_MV)}%;bottom:calc(1.6rem + ${h*.72}rem)"></i><span class="tg2" style="left:${X(S4_MV)}%;bottom:calc(3rem + ${h*.72}rem)">윤태오 ${S4_MV} · 상위 ${L.pct}%</span>
   <div class="ax">${[40,50,60,70,80,90,100].map(x=>`<em style="left:${X(x)}%">${x}</em>`).join('')}</div></div></div>`},
 s2:k=>`<div class="vz"><h4>분석력 × 협업 · 48명<small>요구 ${REQ}으로 네 칸</small></h4><div class="b4-vsv">${S4_sc('b4v')}</div></div>`,
 s3:k=>{const p=S4_P[+k],X=v=>(v-60)/30*100,six=S4_P.slice(0,6);
  return `<div class="vz"><h4>${p[0]} · 상위 6명 안에서<small>띠 = 6명 범위 · 흰 점 = 6명 평균</small></h4>
   ${S4_CN.map((c,j)=>{const vs=six.map(q=>q[4][j]),mn=Math.min(...vs),mx=Math.max(...vs),av=Math.round(vs.reduce((a,b)=>a+b,0)/6);
    return `<div class="b4-dr"><b>${c}</b><div class="b4-dt"><i class="rg" style="left:${X(mn)}%;width:${X(mx)-X(mn)}%;animation-delay:${j*60}ms"></i><i class="av" style="left:${X(av)}%"></i><i class="me" style="left:${X(p[4][j])}%;background:${p[3]};animation-delay:${200+j*60}ms"></i></div><span>${p[4][j]}</span></div>`}).join('')}
   <div class="b4-dax"><span></span><div>${[60,65,70,75,80,85,90].map(v=>`<em style="left:${X(v)}%">${v}</em>`).join('')}</div><span></span></div>
   <div class="b4-dlg"><span><i style="background:${p[3]}"></i>${p[0]}</span><span><i style="background:#fff;box-shadow:inset 0 0 0 2px #858c96"></i>6명 평균</span></div></div>`},
 s4:k=>{const [a,b]=k.split('-');
  if(a==='c'){const j=+b,o=S4_P.map((p,i)=>[p,S4_v(i,j),i]).sort((x,y)=>y[1]-x[1]);
   return `<div class="vz"><h4>${S4_CC[j]} · 높은 순<small>칸 색 = 점수</small></h4><div class="b4-tls">${o.map((x,n)=>`<div class="b4-tl ${x[2]===S4_ME?'me':''}" style="--h:${heat(x[1])};animation-delay:${n*40}ms"><img src="${S4_IMG(x[0][1])}" alt=""><small>${n+1}. ${x[0][0]}</small><b>${x[1]}</b></div>`).join('')}</div></div>`}
  const i=a==='r'?+b:+a,j=a==='r'?-1:+b,p=S4_P[i];
  return `<div class="vz"><h4>${p[0]} · 역량 6개와 종합<small>칸 색 = 점수</small></h4><div class="b4-tls">${S4_CC.map((c,x)=>`<div class="b4-tl ${x===j?'me':''}" style="--h:${heat(S4_v(i,x))};animation-delay:${x*50}ms"><small>${c}</small><b>${S4_v(i,x)}</b></div>`).join('')}</div></div>`},
 s5:k=>{const b=S4_BR[+k],p=S4_P[b[0]],best=Math.min(...b[1]);
  return `<div class="vz"><h4>${p[0]} · 단계마다 순위<small>8명 중</small></h4><div class="b4-stg">${S4_ST.map((s,j)=>{const d=j?b[1][j-1]-b[1][j]:null;
   return `<div class="b4-sg ${b[1][j]===best?'hi':''}" style="animation-delay:${j*80}ms"><small>${j+1}단계 · ${s}</small><b>${b[1][j]}<span>위</span></b>${d===null?'':`<em class="${d>0?'u':d<0?'d':'z'}">${d>0?'▲'+d:d<0?'▼'+(-d):'그대로'}</em>`}</div>`}).join('')}</div></div>`}
});

addIdea({no:'04',id:'s04',name:'여러 명 좁히기 · 분포와 비교',isNew:true,
 desc:'48명을 좁히고 비교해요 · 분포, 두 역량 사분면, 역량선, 표, 단계별 순위',
 from:[['비스웜','종합 점수 분포'],['사분면 산점도','분석력 × 협업'],['평행 좌표','상위 6명 역량선'],['히트맵','상위 10명 한눈에'],['범프 차트','단계별 순위 변화']],
 body:()=>`<div class="stage">${s1()}${s2()}${s3()}${s4()}${s5()}</div>`,
 init:sec=>{
  // 비교 집단 토글
  sec.addEventListener('click',e=>{const b=e.target.closest('.b4-tg button');if(!b)return;$$('.b4-tg button',sec).forEach(x=>x.classList.toggle('on',x===b));S4_set(sec,+b.dataset.g)});
  const p3=$('[data-p="s3"]',sec),p4=$('[data-p="s4"]',sec);
  sec.addEventListener('mouseover',e=>{
   // 평행 좌표: 선이나 이름표를 가리키면 그 사람만
   const h=e.target.closest('[data-s3]');
   p3.classList.toggle('b4-sync',!!h&&p3.contains(h));
   $$('[data-s3]',p3).forEach(x=>x.classList.toggle('hot',!!h&&x.dataset.s3===h.dataset.s3));
   // 히트맵: 행·열 십자 강조
   const c=e.target.closest('[data-p="s4"] [data-r],[data-p="s4"] [data-c]');
   p4.classList.toggle('b4-x',!!c);
   const r=c&&c.dataset.r!==undefined?c.dataset.r:null,cc=c&&c.dataset.c!==undefined?c.dataset.c:null;
   $$('[data-r],[data-c]',p4).forEach(x=>x.classList.toggle('on',!!c&&((r!==null&&x.dataset.r===r)||(cc!==null&&x.dataset.c===cc))));
  });
  [p3,p4].forEach(p=>p.addEventListener('mouseleave',()=>{p.classList.remove('b4-sync','b4-x');$$('.hot,.on',p).forEach(x=>x.classList.remove('hot','on'))}));
 }});
