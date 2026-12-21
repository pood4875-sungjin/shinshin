/* ══ 10 후보끼리 맞대기 ══
   e1 나비 차트 · e2 버블 매트릭스 · e3 스몰 멀티플 레이더 · e4 점 비교 · e5 인라인 막대 순위표 (넓게) */
addCSS(`
/* 10 공통 */
.x10-sv{flex:1;display:flex;align-items:center;margin-top:.5em}
.x10-sv>svg{display:block;width:100%;height:auto;overflow:visible}
.x10-sv text,.x10-vz text{font-family:Pretendard,system-ui,sans-serif}
.x10-lg{display:flex;align-items:center;flex-wrap:wrap;margin:.35em 0 0 -.6em}
.lgd .x10-k1{width:1.5em;height:.6em;border-radius:.15em;background:#b8cbff}
.lgd .x10-k2{width:1.5em;height:.6em;border-radius:.15em;background:#1f5eff}
.lgd .x10-ki{background:#fff;box-shadow:inset 0 0 0 1px #5b5bd6}
.lgd .x10-kd{width:1.5em;height:0;border-radius:0;border-top:1px dashed #858c96}
.lgd .x10-kp{width:1.5em;height:.7em;border-radius:.2em;background:rgba(31,94,255,.14);box-shadow:inset 0 0 0 1px #1f5eff}
.lgd .x10-kb{background:#fff;box-shadow:inset 0 0 0 1.5px #16213a}
.lgd .x10-ky{background:#1f5eff}
@keyframes x10pop{from{transform:scale(0);opacity:0}}
@keyframes x10fd{from{opacity:0;transform:translateY(.3em)}}
.x10-re>svg,.x10-tb.x10-re{animation:x10fd .45s var(--e)}

/* e1 나비 */
.x10-bl{transform-box:fill-box;transform-origin:right center;transition:transform .9s var(--e) var(--dl)}
.x10-br{transform-box:fill-box;transform-origin:left center;transition:transform .9s var(--e) var(--dl)}
.pn:not(.in) .x10-bl,.pn:not(.in) .x10-br{transform:scaleX(0)}
.x10-dt{transition:opacity .4s 1s}
.pn:not(.in) .x10-dt{opacity:0}

/* e2 버블 */
.x10-bb{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x10-bb{opacity:0}
.pn.in .x10-bb{animation:x10pop .5s var(--sp) backwards;animation-delay:var(--dl)}
.pn[data-p="e2"] .x10-on{opacity:1!important}

/* e3 스몰 멀티플 */
.x10-gr{flex:1;display:grid;grid-template-columns:repeat(3,1fr);gap:.5em;margin-top:.6em}
.x10-cl{display:flex;flex-direction:column;align-items:center;padding:.55em .4em .6em;border-radius:.7em;box-shadow:inset 0 0 0 1px rgba(31,94,255,.1)}
.x10-cl.me{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.24)}
.x10-cl svg{width:100%;max-width:9.5em;height:auto;overflow:visible}
.x10-cl .nm{display:flex;align-items:center;gap:.45em;width:100%;padding:0 .2em}
.x10-cl .nm img{width:1.6em;height:1.6em;border-radius:50%;object-fit:cover;box-shadow:0 0 0 1px #fff}
.x10-cl .nm b{font-size:.66em;font-weight:650}
.x10-cl .nm span{margin-left:auto;font-size:.66em;font-weight:700;color:#0f2a66;font-variant-numeric:tabular-nums}
.x10-cl .nm span small{font-size:.85em;color:var(--g2);font-weight:500;margin-right:.3em}
.x10-cl .tg3{font-size:.56em;color:var(--g2);font-weight:500;margin-top:.15em;white-space:nowrap}
.x10-cl .tg3 b{color:#1f5eff;font-weight:650}.x10-cl .tg3 i{font-style:normal;color:#5b5bd6;font-weight:650}
.x10-pg{transform-box:fill-box;transform-origin:center;transition:transform .9s var(--sp) var(--dl),opacity .5s var(--dl)}
.pn:not(.in) .x10-pg{transform:scale(.2);opacity:0}

/* e4 점 비교 */
.x10-pk{display:flex;flex-wrap:wrap;gap:.3em;margin-top:.55em}
.x10-pk button{display:inline-flex;align-items:center;gap:.4em;height:2.2em;padding:0 .8em 0 .25em;border-radius:99px;font-size:.6em;font-weight:550;color:var(--g1);box-shadow:inset 0 0 0 1px rgba(31,94,255,.16);transition:background .2s,color .2s}
.x10-pk button img{width:1.7em;height:1.7em;border-radius:50%;object-fit:cover}
.x10-pk button:hover{background:#eef3ff}
.x10-pk button.on{background:#eef3ff;color:#0f2a66;font-weight:700;box-shadow:inset 0 0 0 1px #1f5eff}
.x10-dl{transform-box:fill-box;transform-origin:left center;transition:transform .8s var(--e) var(--dl)}
.pn:not(.in) .x10-dl{transform:scaleX(0)}
.x10-dd{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x10-dd{opacity:0}
.pn.in .x10-dd{animation:x10pop .5s var(--sp) backwards;animation-delay:var(--dl)}

/* e5 순위표 */
.x10-tb{flex:1;display:flex;flex-direction:column;margin-top:.7em}
.x10-th,.x10-tr{display:grid;grid-template-columns:2.2em 10.5em repeat(8,1fr);align-items:center;gap:0 1em;padding:0 .7em}
.x10-th{height:2.4em;border-bottom:1px solid #e3e8f2}
.x10-th button{display:flex;align-items:center;gap:.3em;font-size:.58em;font-weight:600;color:var(--g2);white-space:nowrap;height:100%}
.x10-th button:hover{color:#16213a}
.x10-th button.on{color:#1f5eff}
.x10-th button svg{width:1em;height:1em;opacity:0}
.x10-th button.on svg{opacity:1}
.x10-th>span{font-size:.58em;font-weight:600;color:var(--g2)}
.x10-th .sep,.x10-tr .sep{position:relative}
.x10-th .sep::before,.x10-tr .sep::before{content:'';position:absolute;left:-.5em;top:15%;bottom:15%;border-left:1px solid #e3e8f2}
.x10-tr{height:2.85em;border-radius:.6em;transition:background .2s}
.x10-tr+.x10-tr{box-shadow:inset 0 1px 0 #eef1f6}
.x10-tr.me{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x10-tr .rk{font-size:.7em;font-weight:700;color:var(--g2);font-variant-numeric:tabular-nums}
.x10-tr.me .rk{color:#1f5eff}
.x10-tr .who{display:flex;align-items:center;gap:.5em;min-width:0}
.x10-tr .who img{width:1.8em;height:1.8em;border-radius:50%;object-fit:cover;flex:none}
.x10-tr .who b{font-size:.68em;font-weight:650;white-space:nowrap}
.x10-tr .who small{display:inline-flex;align-items:center;gap:.35em;font-size:.54em;color:var(--g2);font-weight:500;white-space:nowrap}
.x10-tr .who small i{width:.55em;height:.55em;border-radius:50%}
.x10-tr .who div{display:flex;flex-direction:column;gap:.15em;min-width:0}
.x10-c{display:flex;flex-direction:column;gap:.3em;padding:.3em 0}
.x10-c b{font-size:.66em;font-weight:600;font-variant-numeric:tabular-nums;color:#16213a}
.x10-c b.mx{color:#1f5eff;font-weight:750}
.x10-c b.lo{color:#5b5bd6}
.x10-c i{display:block;height:.3em;border-radius:99px;background:#eef3ff;overflow:hidden}
.x10-c i em{display:block;height:100%;border-radius:99px;background:#7ea3f5;transform-origin:left;transition:transform .9s var(--e) var(--dl)}
.x10-c i em.mx{background:#1f5eff}
.x10-c i em.lo{background:#5b5bd6}
.pn:not(.in) .x10-c i em{transform:scaleX(0)}

/* 상세 창 (rem) */
.x10-vz svg{display:block;width:100%;height:auto;overflow:visible}
.x10-vz .x10-vd{transform-box:fill-box;transform-origin:center;animation:x10pop .45s var(--sp) backwards}
.x10-vb{display:flex;flex-direction:column;gap:.45rem}
.x10-vb div{display:grid;grid-template-columns:2rem 6.5rem 1fr 2.5rem;align-items:center;gap:.75rem;padding:.4rem .6rem;border-radius:.6rem;font-size:.82rem;font-weight:650}
.x10-vb div.on{background:#eef3ff;box-shadow:inset 0 0 0 1px #1f5eff}
.x10-vb small{color:var(--g2);font-weight:650}
.x10-vb .t{height:.55rem;border-radius:99px;background:#eef3ff;overflow:hidden}
.x10-vb .t i{display:block;height:100%;border-radius:99px;background:#7ea3f5;animation:x10w .8s var(--e) both}
.x10-vb div.on .t i{background:#1f5eff}
.x10-vb b{text-align:right;font-variant-numeric:tabular-nums}
@keyframes x10w{from{width:0}}
`);

/* ── 가상 데이터: 상위 8명 ── */
const X10_CN=FLW.map(f=>f[0]); // 분석력 문제해결 소통 협업 실행력 적응
// [이름, 사진, 성향, 성향색, 역량 6개, 1차 종합, 2차 면접]
const X10_P=[
 ['박서연','c2','정직 · 꼼꼼','#22c55e',[79,74,77,82,75,78],84,80],
 ['윤태오','c1','창의 · 탐색','#8b5cf6',FLW.map(f=>f[1]),82,85],
 ['김하린','c0','긍정 · 추진','#3b82f6',[76,80,79,74,81,70],81,76],
 ['장도현','c9','강렬 · 주도','#f97316',[76,81,74,71,80,77],79,82],
 ['이도윤','c10','창의 · 탐색','#8b5cf6',[74,72,76,79,70,73],78,71],
 ['한승민','c3','차분 · 조율','#eab308',[70,73,78,80,69,75],76,79],
 ['신재윤','c4','강렬 · 주도','#f97316',[77,75,68,66,78,71],75,70],
 ['정유나','c5','긍정 · 추진','#3b82f6',[72,70,74,73,68,76],70,74]
];
const X10_ME=1;
const X10_IMG=c=>`../sheet2/img/${c}.jpg`;
const X10_AVG=X10_CN.map(c=>RNG.find(r=>r[0]===c)[2]);
const X10_CC=['1차 종합','2차 면접',...X10_CN];
const X10_v=(i,j)=>j===0?X10_P[i][5]:j===1?X10_P[i][6]:X10_P[i][4][j-2];
const X10_cmx=j=>Math.max(...X10_P.map((_,i)=>X10_v(i,j)));
const X10_rank=(i,j)=>X10_P.filter((_,k)=>X10_v(k,j)>X10_v(i,j)).length+1;
const X10_nm=(n,c)=>`<span style="display:inline-flex;align-items:center;gap:.5rem"><i style="width:.55rem;height:.55rem;border-radius:50%;background:${c}"></i>${n}</span>`;
const X10_face=(pre,i,x,y,r)=>{const p=X10_P[i];return `<clipPath id="${pre}f${i}"><circle cx="${x}" cy="${y}" r="${r}"/></clipPath><image href="${X10_IMG(p[1])}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" clip-path="url(#${pre}f${i})" preserveAspectRatio="xMidYMid slice"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${p[3]}" stroke-width="1"/>`};

/* ── e1 나비 차트: 1차와 2차 면접에서 순서가 바뀐 사람은요? ── */
function X10_bfly(o=0,pre='x10a'){
  const W=440,cx=220,gap=52,M=150,T0=34,rh=30,ord=X10_P.map((_,i)=>i).sort((a,b)=>X10_P[b][o?6:5]-X10_P[a][o?6:5]),len=v=>(v-50)/50*M;
  let g=`<text x="${cx-gap-4}" y="14" text-anchor="end" font-size="10.5" font-weight="700" fill="#16213a">1차 종합 ←</text><text x="${cx+gap+4}" y="14" font-size="10.5" font-weight="700" fill="#1f5eff">→ 2차 면접</text>`;
  [60,70,80,90,100].forEach(v=>{g+=`<line x1="${cx-gap-len(v)}" y1="${T0-8}" x2="${cx-gap-len(v)}" y2="${T0+rh*8}" stroke="#eef1f5"/><line x1="${cx+gap+len(v)}" y1="${T0-8}" x2="${cx+gap+len(v)}" y2="${T0+rh*8}" stroke="#eef1f5"/>`;
    if(v<100)g+=`<text x="${cx-gap-len(v)}" y="${T0+rh*8+14}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text><text x="${cx+gap+len(v)}" y="${T0+rh*8+14}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`});
  const rows=ord.map((i,r)=>{const p=X10_P[i],y=T0+rh*(r+.5),a=p[5],b=p[6],d=b-a,me=i===X10_ME,r1=X10_rank(i,0),r2=X10_rank(i,1);
    return `<g class="hv" data-d="e1:${i}"${T(`<b>${a} → ${b}</b>${p[0]} · 1차 ${r1}위 → 2차 ${r2}위`)}>
     ${me?`<rect x="2" y="${y-rh/2+1}" width="${W-4}" height="${rh-2}" rx="7" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.22)" stroke-width="1"/>`:`<rect x="2" y="${y-rh/2+1}" width="${W-4}" height="${rh-2}" fill="transparent"/>`}
     <rect class="x10-bl" style="--dl:${r*60}ms" x="${cx-gap-len(a)}" y="${y-6}" width="${len(a)}" height="12" rx="2.5" fill="${me?'#7ea3f5':'#b8cbff'}"/>
     <rect class="x10-br" style="--dl:${r*60+120}ms" x="${cx+gap}" y="${y-6}" width="${len(b)}" height="12" rx="2.5" fill="${me?'#1f5eff':'#5d8bf8'}"/>
     <text x="${cx-gap-len(a)-6}" y="${y+3.6}" text-anchor="end" font-size="10" font-weight="700" fill="#16213a">${a}</text>
     <text x="${cx+gap+len(b)+6}" y="${y+3.6}" font-size="10" font-weight="700" fill="#16213a">${b}</text>
     <text class="x10-dt" x="${W-4}" y="${y+3.6}" text-anchor="end" font-size="9.5" font-weight="700" fill="${d>0?'#1f5eff':d<0?'#5b5bd6':'#858c96'}">${d>0?'▲'+d:d<0?'▼'+(-d):'–'}</text>
     ${X10_face(pre,i,cx-gap+15,y,9)}
     <text x="${cx-gap+29}" y="${y+3.6}" font-size="10" font-weight="${me?750:600}" fill="#16213a">${p[0]}</text></g>`}).join('');
  return `<svg viewBox="0 0 ${W} ${T0+rh*8+22}">${g}${rows}</svg>`;
}
function e1(){
  return `<section class="pn" data-p="e1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>1차 vs 2차 면접</h3><div class="r"><div class="tg x10-t1"><button class="on" data-k="0">1차 순</button><button data-k="1">2차 순</button></div></div></div>
   <div class="x10-lg"><span class="lgd"><i class="x10-k1"></i>1차 종합</span><span class="lgd"><i class="x10-k2"></i>2차 면접</span><span class="lgd"><i style="background:none;color:#1f5eff;width:auto;height:auto;font-style:normal;font-size:.9em">▲</i>오른 점수</span></div>
   <div class="x10-sv x10-re x10-b1">${X10_bfly(0)}</div>
  </section>`;
}

/* ── e2 버블 매트릭스: 누가 어느 역량에서 앞서요? ── */
function X10_bub(pre='x10b',W=440){
  const L=96,R=W-10,T0=40,rh=30,cw=(R-L)/6,rr=v=>3+(v-60)/30*10.5;
  let g=X10_CN.map((c,j)=>`<text class="hv" data-c="${j}" data-d="e2:c-${j}" x="${L+cw*(j+.5)}" y="${T0-16}" text-anchor="middle" font-size="10" font-weight="700" fill="#16213a"${T(`<b>${X10_cmx(j+2)}</b>${c} · 8명 중 가장 높아요`)}>${c}</text>`).join('');
  X10_CN.forEach((_,j)=>{g+=`<line x1="${L+cw*(j+.5)}" y1="${T0-6}" x2="${L+cw*(j+.5)}" y2="${T0+rh*8-6}" stroke="#eef1f5"/>`});
  const rows=X10_P.map((p,i)=>{const y=T0+rh*(i+.5),me=i===X10_ME;
    return `${me?`<rect x="2" y="${y-rh/2+1}" width="${W-4}" height="${rh-2}" rx="7" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.22)" stroke-width="1"/>`:''}
     ${X10_face(pre,i,14,y,9)}<text x="29" y="${y+3.6}" font-size="10" font-weight="${me?750:600}" fill="#16213a">${p[0]}</text>
     ${p[4].map((v,j)=>{const x=L+cw*(j+.5),top=v===X10_cmx(j+2),lo=v<REQ;
       return `<g class="hv x10-bb" data-c="${j}" style="--dl:${(i*6+j)*18}ms" data-d="e2:${i}-${j}"${T(`<b>${v}</b>${p[0]} · ${X10_CN[j]} · 8명 중 ${X10_rank(i,j+2)}위${lo?' · 요구 아래':''}`)}>
        <circle cx="${x}" cy="${y}" r="${rr(v)}" fill="${lo?'#fff':heat(v)}" stroke="${lo?'#5b5bd6':top?'#0f2a66':'none'}" stroke-width="1"/>
        ${top?`<circle cx="${x}" cy="${y}" r="${rr(v)+3}" fill="none" stroke="#1f5eff" stroke-width="1"/>`:''}</g>`}).join('')}`}).join('');
  return `<svg viewBox="0 0 ${W} ${T0+rh*8+4}">${g}${rows}</svg>`;
}
function e2(){
  return `<section class="pn" data-p="e2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>8명 × 역량 6개</h3><div class="r"><span class="flt">원 크기 = 점수</span></div></div>
   <div class="x10-lg"><span class="lgd"><i class="x10-ky"></i>점수</span><span class="lgd"><i class="x10-kb" style="box-shadow:inset 0 0 0 1px #1f5eff"></i>역량 1위</span><span class="lgd"><i class="x10-ki"></i>요구 ${REQ} 아래</span></div>
   <div class="x10-sv">${X10_bub()}</div>
  </section>`;
}

/* ── e3 스몰 멀티플: 6명 역량 모양은 서로 어떻게 달라요? ── */
const X10_AX=['분석','문제','소통','협업','실행','적응'];
function X10_rad(vals,o={}){
  const S=o.S||140,c=S/2,R=o.R||44,a=i=>-Math.PI/2+i*Math.PI/3,r=v=>(v-50)/40*R,pt=(v,i)=>[c+r(v)*Math.cos(a(i)),(o.cy||c)+r(v)*Math.sin(a(i))],P=vs=>vs.map((v,i)=>pt(v,i).map(n=>n.toFixed(1)).join(',')).join(' ');
  let g='';[60,70,80,90].forEach(v=>{g+=`<polygon points="${P(Array(6).fill(v))}" fill="none" stroke="${v===REQ?'#858c96':'#e8ecf2'}" stroke-width="1"${v===REQ?' stroke-dasharray="2.5 2.5"':''}/>`});
  X10_AX.forEach((t,i)=>{const e=pt(90,i),l=pt(90+(o.lp||13),i);g+=`<line x1="${c}" y1="${o.cy||c}" x2="${e[0]}" y2="${e[1]}" stroke="#eef1f5"/>`;
    if(o.lab!==false)g+=`<text x="${l[0]}" y="${l[1]+3}" text-anchor="middle" font-size="${o.fs||8.5}" font-weight="600" fill="#858c96">${o.full?X10_CN[i]:t}</text>`});
  g+=`<polygon points="${P(X10_AVG)}" fill="none" stroke="#858c96" stroke-width="1" stroke-dasharray="3 2"/>`;
  (o.extra||[]).forEach(x=>{g+=`<polygon points="${P(x[0])}" fill="${x[1]}" fill-opacity=".1" stroke="${x[1]}" stroke-width="1.2"/>`});
  g+=`<g class="x10-pg" style="--dl:${o.dl||0}ms"><polygon points="${P(vals)}" fill="${o.col||'#1f5eff'}" fill-opacity=".14" stroke="${o.col||'#1f5eff'}" stroke-width="1.3" stroke-linejoin="round"/>
   ${vals.map((v,i)=>{const q=pt(v,i);return `<circle${o.hv?` class="hv"${T(`<b>${v}</b>${o.who} · ${X10_CN[i]}${v<REQ?' · 요구 아래':''}`)} data-d="e3:${o.idx}"`:''} cx="${q[0]}" cy="${q[1]}" r="${o.dr||2.4}" fill="${v<REQ?'#fff':o.col||'#1f5eff'}" stroke="${v<REQ?'#5b5bd6':'#fff'}" stroke-width="1"/>`}).join('')}</g>`;
  return `<svg viewBox="0 0 ${S} ${o.H||S}">${g}</svg>`;
}
function e3(){
  const cells=X10_P.slice(0,6).map((p,i)=>{const hi=p[4].indexOf(Math.max(...p[4])),lo=p[4].indexOf(Math.min(...p[4]));
    return `<div class="x10-cl hv ${i===X10_ME?'me':''}" data-d="e3:${i}"${T(`<b>${p[5]}</b>${p[0]} · 가장 높은 ${X10_CN[hi]} ${p[4][hi]} · 가장 낮은 ${X10_CN[lo]} ${p[4][lo]}`)}>
     ${X10_rad(p[4],{hv:1,who:p[0],idx:i,dl:i*90})}
     <div class="nm"><img src="${X10_IMG(p[1])}" alt="" style="box-shadow:0 0 0 1px ${p[3]}"><b>${p[0]}</b><span><small>1차</small>${p[5]}</span></div>
     <div class="tg3"><b>${X10_CN[hi]} ${p[4][hi]}</b> · <i>${X10_CN[lo]} ${p[4][lo]}</i></div></div>`}).join('');
  return `<section class="pn" data-p="e3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>6명 역량 모양</h3><div class="r"><span class="lgd"><i class="x10-kp"></i>지원자</span><span class="lgd"><i class="x10-kd"></i>48명 평균</span></div></div>
   <div class="x10-gr">${cells}</div>
  </section>`;
}

/* ── e4 점 비교: 윤태오와 이 사람, 역량마다 누가 앞서요? ── */
function X10_dots(b,W=440,big=false){
  const a=X10_ME,A=X10_P[a],B=X10_P[b],L=78,R=W-56,T0=30,rh=big?34:31,sx=v=>L+(v-60)/32*(R-L),n=6+(big?2:0);
  const rows=X10_CN.map((c,j)=>[c,A[4][j],B[4][j],j+2]);if(big)rows.unshift(['1차 종합',A[5],B[5],0],['2차 면접',A[6],B[6],1]);
  const win=rows.filter(r=>r[1]>r[2]).length,lose=rows.filter(r=>r[1]<r[2]).length;
  let g=`<text x="4" y="12" font-size="9.5" font-weight="600" fill="#858c96">윤태오가 <tspan fill="#1f5eff" font-weight="750">앞서요 ${win}</tspan> · <tspan fill="#5b5bd6" font-weight="750">뒤져요 ${lose}</tspan></text><text x="${W-4}" y="12" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">차이</text>`;
  for(let v=60;v<=92;v+=4)g+=`<line x1="${sx(v)}" y1="${T0-4}" x2="${sx(v)}" y2="${T0+rh*n}" stroke="${v%10?'#f3f5f8':'#e8ecf2'}"/>${v%10?'':`<text x="${sx(v)}" y="${T0+rh*n+14}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`}`;
  g+=`<line x1="${sx(REQ)}" y1="${T0-6}" x2="${sx(REQ)}" y2="${T0+rh*n}" stroke="#858c96" stroke-dasharray="3 3"/>`;
  g+=rows.map((r,i)=>{const y=T0+rh*(i+.5),d=r[1]-r[2],x1=sx(Math.min(r[1],r[2])),x2=sx(Math.max(r[1],r[2]));
    return `<g class="hv" data-d="e4:${b}-${r[3]}"${T(`<b>${d>0?'+':''}${d}</b>${r[0]} · 윤태오 ${r[1]} · ${B[0]} ${r[2]}`)}>
     <rect x="0" y="${y-rh/2}" width="${W}" height="${rh}" fill="transparent"/>
     <text x="4" y="${y+3.6}" font-size="10.5" font-weight="${big&&i<2?750:700}" fill="#16213a">${r[0]}</text>
     <rect class="x10-dl" style="--dl:${i*60}ms" x="${x1}" y="${y-1.5}" width="${Math.max(.5,x2-x1)}" height="3" rx="1.5" fill="${d>0?'#b8cbff':d<0?'#d1d1f6':'#dfe4ea'}"/>
     <circle class="x10-dd" style="--dl:${400+i*60}ms" cx="${sx(r[2])}" cy="${y}" r="4.6" fill="#fff" stroke="#16213a" stroke-width="1.5"/>
     <circle class="x10-dd" style="--dl:${500+i*60}ms" cx="${sx(r[1])}" cy="${y}" r="4.8" fill="#1f5eff" stroke="#fff" stroke-width="1.2"/>
     <text x="${W-4}" y="${y+3.6}" text-anchor="end" font-size="10.5" font-weight="750" fill="${d>0?'#1f5eff':d<0?'#5b5bd6':'#858c96'}">${d>0?'+'+d:d<0?'−'+(-d):'0'}</text></g>`}).join('');
  return `<svg viewBox="0 0 ${W} ${T0+rh*n+20}">${g}</svg>`;
}
const X10_PK0=0;
function e4(){
  return `<section class="pn" data-p="e4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>둘이 맞대기</h3><div class="r"><span class="lgd"><i class="x10-ky"></i>윤태오</span><span class="lgd"><i class="x10-kb"></i>상대</span><span class="lgd"><i class="x10-kd" style="width:0;height:1em;border-top:0;border-left:1px dashed #858c96"></i>요구 ${REQ}</span></div></div>
   <div class="x10-pk">${X10_P.map((p,i)=>i===X10_ME?'':`<button class="${i===X10_PK0?'on':''}" data-b="${i}"><img src="${X10_IMG(p[1])}" alt="" style="box-shadow:0 0 0 1px ${p[3]}">${p[0]}</button>`).join('')}</div>
   <div class="x10-sv x10-re x10-b4">${X10_dots(X10_PK0)}</div>
  </section>`;
}

/* ── e5 인라인 막대 순위표: 이 기준으로 줄 세우면 누가 위예요? ── */
function X10_tbl(sc=0){
  const ord=X10_P.map((_,i)=>i).sort((a,b)=>X10_v(b,sc)-X10_v(a,sc)||X10_P[b][5]-X10_P[a][5]);
  const arr=si('<path d="M12 5v14M6 13l6 6 6-6"/>');
  const th=`<div class="x10-th"><span>순위</span><span>지원자</span>${X10_CC.map((c,j)=>`<button class="${j===sc?'on':''} ${j===2?'sep':''}" data-s="${j}">${c}${arr}</button>`).join('')}</div>`;
  const rows=ord.map((i,r)=>{const p=X10_P[i];
    return `<div class="x10-tr ${i===X10_ME?'me':''}"><span class="rk">${r+1}</span>
     <div class="who"><img src="${X10_IMG(p[1])}" alt="" style="box-shadow:0 0 0 1px ${p[3]}"><div><b>${p[0]}</b><small><i style="background:${p[3]}"></i>${p[2]}</small></div></div>
     ${X10_CC.map((c,j)=>{const v=X10_v(i,j),mx=v===X10_cmx(j),lo=j>1&&v<REQ;
      return `<div class="x10-c hv ${j===2?'sep':''}" data-d="e5:${i}-${j}"${T(`<b>${v}</b>${p[0]} · ${c} · 8명 중 ${X10_rank(i,j)}위${lo?' · 요구 아래':''}`)}><b class="${mx?'mx':lo?'lo':''}">${v}</b><i><em class="${mx?'mx':lo?'lo':''}" style="width:${(v-50)/50*100}%;--dl:${(r*10+j)*22}ms"></em></i></div>`}).join('')}</div>`}).join('');
  return th+rows;
}
function e5(){
  return `<section class="pn wide" data-p="e5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>상위 8명 순위표</h3><div class="r"><span class="lgd"><i class="x10-ky" style="border-radius:.15em"></i>열 1위</span><span class="lgd"><i style="background:#5b5bd6;border-radius:.15em"></i>요구 ${REQ} 아래</span></div></div>
   <div class="x10-tb x10-re" id="x10tb">${X10_tbl(0)}</div>
  </section>`;
}

/* ── 아이콘 글리프 ── */
Object.assign(PIC,{
 e1:'<path d="M12 4v16" stroke-opacity=".5"/><path d="M11 7H5M11 12H7M11 17H4M13 7h5M13 12h7M13 17h4"/><circle cx="20" cy="12" r="1.4" fill="currentColor"/>',
 e2:'<circle cx="6" cy="7" r="2.4"/><circle cx="12.5" cy="7" r="1.4"/><circle cx="18" cy="7" r="2"/><circle cx="6" cy="16" r="1.5"/><circle cx="12.5" cy="16" r="3" fill="currentColor"/><circle cx="18" cy="16" r="1.8"/>',
 e3:'<path d="M7 3.5l3.5 2v4L7 11.5l-3.5-2v-4z"/><path d="M17 3.5l3.5 2v4L17 11.5l-3.5-2v-4z"/><path d="M7 12.5l3.5 2v4L7 20.5l-3.5-2v-4z"/><path d="M17 12.5l3.5 2v4L17 20.5l-3.5-2v-4z"/><circle cx="17" cy="16.5" r="1.4" fill="currentColor"/>',
 e4:'<path d="M7 6.5h9M10 12h8M5 17.5h7" stroke-opacity=".5"/><circle cx="7" cy="6.5" r="1.8"/><circle cx="16" cy="6.5" r="1.8" fill="currentColor"/><circle cx="10" cy="12" r="1.8"/><circle cx="18" cy="12" r="1.8"/><circle cx="5" cy="17.5" r="1.8"/><circle cx="12" cy="17.5" r="1.8"/>',
 e5:'<path d="M4 6h3M4 12h3M4 18h3" stroke-opacity=".5"/><path d="M10 6h10M10 12h7M10 18h4"/><circle cx="20" cy="6" r="1.4" fill="currentColor"/>'
});

/* ── 클릭 상세 ── */
Object.assign(D,{
 e1:k=>{const i=+k,p=X10_P[i],d=p[6]-p[5];
  return {t:'1차 vs 2차 면접',s:`${p[0]} · ${p[5]} → ${p[6]} · 1차 ${X10_rank(i,0)}위 → 2차 ${X10_rank(i,1)}위`,
   h:pipe(['상위 8명 · 두 단계 점수',['1차 종합','2차 면접 평균']],['가운데 이름을 두고 왼쪽 1차, 오른쪽 2차',['막대 길이 = 점수','오른쪽 끝 = 바뀐 점수']],[`${p[0]} ${d>0?d+'점 올랐어요':d<0?(-d)+'점 내려갔어요':'그대로예요'}`,[`1차 ${X10_rank(i,0)}위`,`2차 ${X10_rank(i,1)}위`]])
   +tbl(['지원자','2차 면접 점수','점'],[...X10_P].map((q,n)=>[q,n]).sort((a,b)=>b[0][6]-a[0][6]).map(([q,n])=>[X10_nm(q[0],q[3])+` <small style="color:var(--g3);font-weight:600">· 1차 ${q[5]}</small>`,q[6],q[6],n===i]),100)}},
 e2:k=>{const [a,b]=k.split('-'),j=+b,i=a==='c'?-1:+a;
  return {t:'8명 × 역량 6개',s:i<0?`${X10_CN[j]} · 8명 비교`:`${X10_P[i][0]} · ${X10_CN[j]} ${X10_P[i][4][j]}`,
   h:pipe(['상위 8명 × 역량 6개',['요구 '+REQ]],['점수를 원 크기와 색으로',['큰 원 = 높은 점수','빈 원 = 요구 아래']],[`${X10_CN[j]} 1위 ${X10_P.find(q=>q[4][j]===X10_cmx(j+2))[0]} ${X10_cmx(j+2)}`,[`8명 평균 ${Math.round(X10_P.reduce((s,q)=>s+q[4][j],0)/8)}`]])
   +tbl(['지원자',X10_CN[j],'점'],X10_P.map((q,n)=>[q,n]).sort((x,y)=>y[0][4][j]-x[0][4][j]).map(([q,n])=>[X10_nm(q[0],q[3]),q[4][j],q[4][j],n===i||(i<0&&n===X10_ME)]),100)}},
 e3:k=>{const i=+k,p=X10_P[i];
  return {t:'6명 역량 모양',s:`${p[0]} · 1차 종합 ${p[5]}`,
   h:pipe(['상위 6명 × 역량 6개',['48명 평균']],['사람마다 같은 크기 레이더 하나씩',['점선 = 48명 평균','빈 점 = 요구 아래']],[`${p[0]} · 평균보다 높은 역량 ${p[4].filter((v,j)=>v>X10_AVG[j]).length}개`,[`가장 높은 ${X10_CN[p[4].indexOf(Math.max(...p[4]))]}`,`가장 낮은 ${X10_CN[p[4].indexOf(Math.min(...p[4]))]}`]])
   +tbl(['역량',p[0]+' 점수','점'],X10_CN.map((c,j)=>[c+` <small style="color:var(--g3);font-weight:600">· 48명 평균 ${X10_AVG[j]}</small>`,p[4][j],p[4][j],p[4][j]<REQ]),100)}},
 e4:k=>{const [a,b]=k.split('-'),bi=+a,j=+b,B=X10_P[bi],A=X10_P[X10_ME];
  return {t:'둘이 맞대기',s:`윤태오 vs ${B[0]} · ${X10_CC[j]} ${X10_v(X10_ME,j)} : ${X10_v(bi,j)}`,
   h:pipe(['두 사람 × 역량 6개',['1차 · 2차 점수']],['역량마다 두 점을 한 줄에',['선 길이 = 차이','파랑 = 윤태오가 앞서요']],[`윤태오가 앞선 역량 ${A[4].filter((v,n)=>v>B[4][n]).length}개`,[`뒤진 역량 ${A[4].filter((v,n)=>v<B[4][n]).length}개`,`같은 역량 ${A[4].filter((v,n)=>v===B[4][n]).length}개`]])
   +tbl(['항목','차이 (윤태오 − '+B[0]+')','점'],X10_CC.map((c,n)=>{const d=X10_v(X10_ME,n)-X10_v(bi,n);return [c+` <small style="color:var(--g3);font-weight:600">· ${X10_v(X10_ME,n)} : ${X10_v(bi,n)}</small>`,Math.abs(d),(d>0?'+':d<0?'−':'')+Math.abs(d),n===j]}),10)}},
 e5:k=>{const [a,b]=k.split('-'),i=+a,j=+b,p=X10_P[i];
  return {t:'상위 8명 순위표',s:`${X10_CC[j]} 순 · ${p[0]} ${X10_v(i,j)} · ${X10_rank(i,j)}위`,
   h:pipe(['상위 8명 · 점수 8가지',['1차 종합 · 2차 면접','역량 6개']],['열마다 숫자와 미니 막대',['열 이름을 누르면 다시 줄 세우기']],[`${X10_CC[j]} 1위 ${X10_P.find((_,n)=>X10_v(n,j)===X10_cmx(j))[0]}`,[`${p[0]} ${X10_rank(i,j)}위`]])
   +tbl(['지원자',X10_CC[j],'점'],X10_P.map((q,n)=>n).sort((x,y)=>X10_v(y,j)-X10_v(x,j)).map(n=>[X10_nm(X10_P[n][0],X10_P[n][3]),X10_v(n,j),X10_v(n,j),n===i]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 e1:k=>{const i=+k,W=720,x1=200,x2=520,y=r=>24+(r-1)*24,rows=X10_P.map((p,n)=>[p,n,X10_rank(n,0),X10_rank(n,1)]);
  return `<div class="vz x10-vz"><h4>1차 → 2차 순위 이동<small>8명 중</small></h4><svg viewBox="0 0 ${W} 220">
   <text x="${x1}" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#858c96">1차 종합</text><text x="${x2}" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#858c96">2차 면접</text>
   ${rows.map(([p,n,a,b])=>{const on=n===i,me=n===X10_ME;return `<g opacity="${on||me?1:.55}"><line x1="${x1}" y1="${y(a)}" x2="${x2}" y2="${y(b)}" stroke="${on?'#1f5eff':me?'#16213a':'#c3cad2'}" stroke-width="${on?2:1}"/>
    <circle class="x10-vd" cx="${x1}" cy="${y(a)}" r="${on?5:3.5}" fill="${on?'#1f5eff':'#fff'}" stroke="${on?'#fff':'#858c96'}"/><circle class="x10-vd" cx="${x2}" cy="${y(b)}" r="${on?5:3.5}" fill="${on?'#1f5eff':'#fff'}" stroke="${on?'#fff':'#858c96'}"/>
    <text x="${x1-12}" y="${y(a)+4}" text-anchor="end" font-size="11.5" font-weight="${on?750:600}" fill="#16213a">${a}. ${p[0]} <tspan fill="#858c96">${p[5]}</tspan></text>
    <text x="${x2+12}" y="${y(b)+4}" font-size="11.5" font-weight="${on?750:600}" fill="#16213a">${b}. ${p[0]} <tspan fill="#858c96">${p[6]}</tspan></text></g>`}).join('')}</svg></div>`},
 e2:k=>{const [a,b]=k.split('-'),j=+b,i=a==='c'?-1:+a,o=X10_P.map((q,n)=>[q,n]).sort((x,y)=>y[0][4][j]-x[0][4][j]),W=720,cw=W/8;
  return `<div class="vz x10-vz"><h4>${X10_CN[j]} · 높은 순<small>원 크기 = 점수</small></h4><svg viewBox="0 0 ${W} 150">
   ${o.map(([q,n],r)=>{const v=q[4][j],x=cw*(r+.5),rr=6+(v-60)/30*24,on=n===i||(i<0&&n===X10_ME);return `<circle class="x10-vd" style="animation-delay:${r*50}ms" cx="${x}" cy="60" r="${rr}" fill="${v<REQ?'#fff':heat(v)}" stroke="${v<REQ?'#5b5bd6':on?'#1f5eff':'none'}" stroke-width="1.5"/>
    <text x="${x}" y="64" text-anchor="middle" font-size="12" font-weight="750" fill="#16213a">${v}</text><text x="${x}" y="118" text-anchor="middle" font-size="11.5" font-weight="${on?750:600}" fill="${on?'#1f5eff':'#50575f'}">${q[0]}</text>`}).join('')}</svg></div>`},
 e3:k=>{const i=+k,p=X10_P[i],ex=i===X10_ME?[]:[[X10_P[X10_ME][4],'#16213a']];
  return `<div class="vz x10-vz"><h4>${p[0]} · 역량 모양<small>${i===X10_ME?'점선 = 48명 평균':'회색 선 = 윤태오 · 점선 = 48명 평균'}</small></h4><div style="max-width:26rem;margin:0 auto">${X10_rad(p[4],{S:300,R:104,H:290,cy:148,lp:18,fs:11,full:1,dr:4,extra:ex})}</div></div>`},
 e4:k=>{const bi=+k.split('-')[0];
  return `<div class="vz x10-vz"><h4>윤태오 vs ${X10_P[bi][0]}<small>파랑 점 = 윤태오 · 흰 점 = ${X10_P[bi][0]}</small></h4>${X10_dots(bi,720,true)}</div>`},
 e5:k=>{const [a,b]=k.split('-'),i=+a,j=+b,o=X10_P.map((_,n)=>n).sort((x,y)=>X10_v(y,j)-X10_v(x,j));
  return `<div class="vz x10-vz"><h4>${X10_CC[j]} · 줄 세우기<small>8명</small></h4><div class="x10-vb">${o.map((n,r)=>`<div class="${n===i?'on':''}"><small>${r+1}</small><span>${X10_P[n][0]}</span><div class="t"><i style="width:${(X10_v(n,j)-50)/50*100}%;animation-delay:${r*50}ms"></i></div><b>${X10_v(n,j)}</b></div>`).join('')}</div></div>`}
});

addIdea({no:'10',id:'s10',name:'후보끼리 맞대기',isNew:true,
 desc:'상위 후보를 나란히 놓고 맞대요 · 두 단계 점수, 역량 격자, 역량 모양, 둘이 비교, 줄 세우기',
 from:[['나비 차트','1차 vs 2차 면접'],['버블 매트릭스','8명 × 역량 6개'],['스몰 멀티플','6명 역량 모양'],['점 비교 차트','둘이 맞대기'],['인라인 막대 순위표','상위 8명 순위표']],
 body:()=>`<div class="stage">${e1()}${e2()}${e3()}${e4()}${e5()}</div>`,
 init:sec=>{
  sec.addEventListener('click',e=>{
   // 나비: 1차 순 / 2차 순
   const t=e.target.closest('.x10-t1 button');if(t){$$('.x10-t1 button',sec).forEach(x=>x.classList.toggle('on',x===t));$('.x10-b1',sec).innerHTML=X10_bfly(+t.dataset.k);return}
   // 점 비교: 상대 고르기
   const p=e.target.closest('.x10-pk button');if(p){$$('.x10-pk button',sec).forEach(x=>x.classList.toggle('on',x===p));$('.x10-b4',sec).innerHTML=X10_dots(+p.dataset.b);return}
   // 순위표: 열 이름으로 다시 줄 세우기
   const s=e.target.closest('.x10-th button');if(s){const tb=$('#x10tb',sec);tb.innerHTML=X10_tbl(+s.dataset.s);tb.style.animation='none';void tb.offsetWidth;tb.style.animation='';return}
  });
  // 버블: 역량 이름을 가리키면 그 열만
  const p2=$('[data-p="e2"]',sec);
  p2.addEventListener('mouseover',e=>{const h=e.target.closest('text[data-c]');$$('[data-c]',p2).forEach(x=>x.classList.toggle('x10-on',!!h&&x.dataset.c===h.dataset.c))});
  p2.addEventListener('mouseleave',()=>$$('.x10-on',p2).forEach(x=>x.classList.remove('x10-on')));
 }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 e1:{t:['윤태오는 1차 <b>82점(2위)</b>에서 2차 <b>85점(1위)</b>으로 3점 올랐어요.','장도현도 79→82점으로 4위에서 2위가 됐어요.','<b>이도윤</b>은 78→71점(7점 하락), 김하린은 81→76점으로 내려갔어요.'],n:'점수가 크게 내린 이도윤·김하린은 2차 면접관 메모부터 확인해요.',q:'1차와 2차 면접에서 순서가 바뀐 사람은 누구예요?',r:[['bar','왼쪽 막대: 1차 종합 점수, 오른쪽 막대: 2차 면접 점수'],['pic','가운데 사진과 이름: 지원자'],['dot','오른쪽 ▲▼: 1차보다 오르거나 내린 점수']],f:'2차 순으로 바꿨을 때 자리가 크게 움직인 사람',c:'1차와 2차는 평가 방식이 달라요. 점수 차이를 그대로 비교하지 않아요.'},
 e2:{t:['역량 1위가 사람마다 흩어져 있어요. 윤태오는 <b>분석력 82점</b>으로 1위예요.','박서연은 협업(82)·적응(78), 김하린은 소통(79)·실행력(81)에서 1위예요.','요구 아래 칸은 5개예요. 윤태오 협업 64, 신재윤 소통 68·협업 66 등이에요.'],n:'팀에 필요한 역량 열부터 보고, 그 열의 1위와 빈 원을 함께 확인해요.',q:'누가 어느 역량에서 앞서요?',r:[['dot','원 크기와 진하기: 점수. 클수록 높아요'],['ring','바깥 고리: 그 역량에서 8명 중 1위'],['ring','빈 원: 요구 70점 아래'],['pic','왼쪽 사진: 지원자 한 줄']],f:'고리가 몰린 사람과 빈 원이 있는 칸',c:'원 크기 차이는 작은 점수 차이도 커 보여요. 정확한 값은 가리켜서 봐요.'},
 e3:{t:['윤태오는 <b>여섯 역량 모두 48명 평균보다 높아요</b>. 분석력 쪽으로 뾰족한 모양이에요.','박서연은 협업(82)이 가장 길고, 한승민은 협업(80)·소통(78) 쪽으로 기울어 있어요.','윤태오와 박서연은 모양이 거의 반대예요.'],n:'모양이 다른 두 사람을 고르면 둘이 맞대기 패널에서 자세히 비교해요.',q:'6명의 역량 모양은 서로 어떻게 달라요?',r:[['area','블루 면: 그 사람의 역량 6개 점수'],['dash','회색 점선: 48명 평균'],['dash','안쪽 점선 고리: 요구 70점'],['dot','빈 점: 요구 아래인 역량']],f:'평균 점선보다 밖으로 나간 방향',c:'면 넓이로 순위를 매기지 않아요. 축 순서에 따라 넓이가 달라져요.'},
 e4:{t:['윤태오와 박서연을 맞대면 윤태오가 <b>2개 앞서고 4개 뒤져요</b>.','윤태오는 분석력(+3)·문제해결(+2)이 높아요.','가장 큰 차이는 <b>협업 18점</b>(64 대 82)이에요. 적응도 6점 낮아요.'],n:'협업 차이가 크니 두 사람에게 같은 협업 질문을 하고 답을 비교해요.',q:'윤태오와 이 사람, 역량마다 누가 앞서요?',r:[['me','블루 점: 윤태오'],['dot','흰 점: 고른 상대'],['line','두 점 사이 선: 점수 차이. 블루면 윤태오가, 보라면 상대가 앞서요'],['dash','세로 점선: 요구 70점']],f:'오른쪽 차이 숫자가 큰 역량',c:'1~2점 차이는 거의 같아요. 큰 차이부터 확인해요.'},
 e5:{t:['1차 종합 순으로는 <b>박서연 84점</b>이 1위, 윤태오 82점이 2위예요.','2차 면접 순으로 바꾸면 <b>윤태오 85점</b>이 1위로 올라가요.','협업 열로 세우면 윤태오는 8명 중 <b>8위</b>예요.'],n:'열을 바꿔 가며 윤태오 줄이 크게 내려가는 기준을 찾아 2차 질문에 넣어요.',q:'이 기준으로 줄 세우면 누가 위예요?',r:[['bar','칸 안 미니 막대: 점수'],['cell','블루 숫자: 그 열의 1위, 보라 숫자: 요구 70점 아래'],['pic','사진과 성향: 지원자']],f:'열 이름을 눌러 기준을 바꾸고 윤태오 줄이 어디로 가는지',c:'순위는 열 하나만 본 거예요. 한 열 순위로 판단하지 않아요.'}
});
