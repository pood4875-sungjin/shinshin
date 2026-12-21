/* ══ 16 리더와 함께 보는 판단 재료 ══
   리더가 2차 전에 함께 펼쳐 보는 재료 5장 (m1~m5) · 판정은 하지 않아요
   색: 로열 #1f5eff 주인공 · 네이비 #0f2a66 · 페리윙클 #7ea3f5 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) */
addCSS(`
/* 16 공통 */
.x16-dk{position:absolute;width:0;height:0;overflow:hidden}
.x16-sv{width:100%;height:auto;display:block;overflow:visible}
.x16-sv text{font-family:Pretendard,sans-serif}
.x16-lg{display:flex;flex-wrap:wrap;align-items:center;gap:.3em 1.1em;margin-top:.6em}
.x16-lg span{display:inline-flex;align-items:center;gap:.4em;font-size:.72em;color:var(--g2);font-weight:500;white-space:nowrap}
.x16-lg i{display:inline-block;width:.8em;height:.8em;border-radius:50%}
.x16-lg i.bd{width:1.5em;height:.5em;border-radius:99px;background:#cfdcff}
.x16-lg i.bo{width:1.5em;height:.5em;border-radius:99px;background:#dcdcf7}
.x16-lg i.md{width:1px;height:1em;border-radius:0;background:#16213a}
.x16-av{display:block;width:1.8em;height:1.8em;border-radius:50%;object-fit:cover;outline:1px solid var(--c);outline-offset:1px}
@keyframes x16in{from{opacity:0}}
@keyframes x16pop{from{opacity:0;transform:scale(.3)}}
@keyframes x16x{from{transform:scaleX(0)}}
.x16-pp{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x16-pp,.pn:not(.in) .x16-fd{opacity:0}
.pn.in .x16-pp{animation:x16pop .7s var(--sp) var(--d) backwards}
.pn.in .x16-fd{animation:x16in .6s var(--e) var(--d) backwards}

/* m1 9칸 박스 */
.x16-bw{flex:1;display:grid;place-items:center;margin-top:.4em}

/* m2 미러 비교 */
.x16-mw{flex:1;display:flex;flex-direction:column;justify-content:center;margin-top:.6em}
.x16-mh,.x16-mr,.x16-mx{display:grid;grid-template-columns:1fr 5em 1fr;gap:.6em;align-items:center}
.x16-mh{margin-bottom:.45em}
.x16-mh div{display:flex;align-items:center;gap:.5em}
.x16-mh div:last-child{justify-content:flex-end}
.x16-mh b{font-size:.78em;font-weight:650;white-space:nowrap}
.x16-mh em{display:inline-block;width:.9em;height:.32em;border-radius:99px}
.x16-mh span{text-align:center;font-size:.72em;color:var(--g2);font-weight:500}
.x16-mr{height:2.45em;padding:0 .2em;border-radius:.55em}
.x16-tk{position:relative;height:100%}
.x16-tk::before{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#e6ecf8}
.x16-tk .rq{position:absolute;top:22%;bottom:22%;width:0;border-left:1px dashed rgba(31,94,255,.45)}
.x16-tk .br{position:absolute;top:50%;height:.55em;margin-top:-.275em;border-radius:99px}
.x16-tk.l .br{right:0;background:#1f5eff;transform-origin:right center}
.x16-tk.r .br{left:0;background:#0f2a66;transform-origin:left center}
.pn.in .x16-tk .br{animation:x16x .9s var(--e) var(--d) backwards}
.pn:not(.in) .x16-tk .br{transform:scaleX(0)}
.x16-tk b{position:absolute;top:50%;transform:translateY(-50%);font-size:.72em;font-weight:650;font-variant-numeric:tabular-nums}
.x16-tk.l b{transform:translate(-100%,-50%)}
.x16-mn{display:flex;flex-direction:column;align-items:center;gap:.2em}
.x16-mn span{font-size:.74em;font-weight:600;white-space:nowrap}
.x16-mn em{font-style:normal;display:inline-flex;align-items:center;height:1.6em;padding:0 .55em;border-radius:99px;font-size:.72em;font-weight:650;background:#eef3ff;color:#1f5eff}
.x16-mn em.lo{background:#efeffd;color:#5b5bd6}
.x16-mn em.eq{background:#f1f3f7;color:var(--g2)}
.x16-mx{height:1.4em}
.x16-mx div{position:relative}
.x16-mx i{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.72em;color:var(--g3);font-weight:600}
.x16-ct button{white-space:nowrap}

/* m3 영역 분할 맵 */
.x16-vw{flex:1;display:grid;place-items:center;margin-top:.4em}
.x16-cel{transition:opacity .25s}

/* m4 팀 평균 대비 갭 */
.x16-gw{flex:1;display:flex;flex-direction:column;justify-content:center;gap:.15em;margin-top:.7em}
.x16-gr,.x16-gx{display:grid;grid-template-columns:4.2em 1fr 5.4em;gap:.7em;align-items:center}
.x16-gr{height:2.6em;padding:0 .3em;border-radius:.55em}
.x16-gr>b{font-size:.74em;font-weight:600;white-space:nowrap}
.x16-gt{position:relative;height:100%}
.x16-gt::before{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#e6ecf8}
.x16-gt .c0{position:absolute;left:50%;top:15%;bottom:15%;width:1px;background:#858c96}
.x16-gt .rg{position:absolute;top:50%;height:1.1em;margin-top:-.55em;border-radius:99px;background:rgba(126,163,245,.16)}
.x16-gt .gb{position:absolute;top:50%;height:.5em;margin-top:-.25em;background:#1f5eff}
.x16-gt .gb.up{border-radius:0 99px 99px 0;transform-origin:left center}
.x16-gt .gb.dn{background:#5b5bd6;border-radius:99px 0 0 99px;transform-origin:right center}
.pn.in .x16-gt .gb{animation:x16x .9s var(--e) var(--d) backwards}
.pn:not(.in) .x16-gt .gb{transform:scaleX(0)}
.x16-gt .dt{position:absolute;top:50%;width:.6em;height:.6em;margin:-.3em 0 0 -.3em;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1px #1f5eff}
.x16-gt .dt.dn{box-shadow:inset 0 0 0 1px #5b5bd6}
.x16-gv{display:flex;flex-direction:column;align-items:flex-end;line-height:1.25}
.x16-gv b{font-size:.78em;font-weight:700;color:#1f5eff;font-variant-numeric:tabular-nums}
.x16-gv b.dn{color:#5b5bd6}
.x16-gv small{font-size:.72em;color:var(--g2);font-weight:500;white-space:nowrap;font-variant-numeric:tabular-nums}
.x16-gx{height:1.4em}
.x16-gx div{position:relative}
.x16-gx i{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.72em;color:var(--g3);font-weight:600;white-space:nowrap}
.x16-gx i.z{color:var(--g1)}

/* m5 의견 분산 띠 (작은 그림 여럿) */
.x16-sw{flex:1;display:flex;flex-direction:column;justify-content:center;gap:.2em;margin-top:.7em}
.x16-sr{display:grid;grid-template-columns:7.4em repeat(6,1fr) 4.8em;gap:.5em;align-items:center;padding:.2em .4em;border-radius:.6em}
.x16-sr.me{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x16-sh{padding-bottom:.3em}
.x16-sh span{font-size:.74em;font-weight:600;color:var(--g1);text-align:center;white-space:nowrap}
.x16-sp{display:flex;align-items:center;gap:.55em}
.x16-sp b{font-size:.76em;font-weight:650;white-space:nowrap}
.x16-cc{position:relative;height:2.3em}
.x16-cc::before{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#e3e9f5}
.x16-cc .t{position:absolute;top:50%;width:1px;height:.4em;margin-top:-.2em;background:#cdd6e8}
.x16-cc .bd{position:absolute;top:50%;height:.62em;margin-top:-.31em;border-radius:99px;background:#cfdcff;transform-origin:center}
.x16-cc .bd.w{background:#dcdcf7;box-shadow:inset 0 0 0 1px rgba(91,91,214,.45)}
.pn.in .x16-cc .bd{animation:x16x .7s var(--e) var(--d) backwards}
.pn:not(.in) .x16-cc .bd{transform:scaleX(0)}
.x16-cc .md{position:absolute;top:50%;width:1px;height:1.15em;margin:-.575em 0 0 -.5px;background:#16213a}
.x16-cc .md::after{content:'';position:absolute;left:50%;top:50%;width:.42em;height:.42em;margin:-.21em 0 0 -.21em;border-radius:50%;background:#16213a}
.x16-sn{justify-self:end}
.x16-sn em{font-style:normal;display:inline-flex;align-items:center;height:1.7em;padding:0 .6em;border-radius:99px;font-size:.72em;font-weight:650;background:#efeffd;color:#5b5bd6;white-space:nowrap}
.x16-sn span{font-size:.72em;color:var(--g2);font-weight:500;white-space:nowrap}
.x16-sx span{display:flex;justify-content:space-between;font-size:.72em;color:var(--g3);font-weight:600}

/* 상세 창 (rem) */
.x16-vz svg{display:block;width:100%;max-width:40rem;height:auto;margin:0 auto;overflow:visible}
.x16-vz svg text{font-family:Pretendard,sans-serif}
.x16-vz .x16-pp{animation:x16pop .6s var(--sp) backwards}
`);

/* ── 데이터 (가상) ── */
const X16_I=c=>`../sheet2/img/${c}.jpg`;
const X16_ph=(x,y,r,img,c)=>`<circle cx="${x}" cy="${y}" r="${r+1.6}" fill="#fff" stroke="${c}" stroke-width="1"/><image href="${X16_I(img)}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" clip-path="url(#X16ck)" preserveAspectRatio="xMidYMid slice"/>`;
const X16_sm=t=>` <small style="color:var(--g3);font-weight:600">· ${t}</small>`;
const X16_p1=v=>(Math.round(v*10)/10).toFixed(1);
const X16_sg=v=>(v>0?'+':v<0?'−':'')+X16_p1(Math.abs(v)).replace(/\.0$/,'');
const X16_rnd=s=>()=>(s=(s*9301+49297)%233280)/233280;
const X16_CN=FLW.map(f=>f[0]);
const X16_YI=PPL.findIndex(p=>p[0]==='윤태오');

/* m1: PPL 순서 [현재 역량(종합), 성장 가능성] */
const X16_NB=[[81,74],[84,70],[82,88],[77,80],[75,66],[70,85]];
const X16_XT=[76,82],X16_YT=[72,84];
const X16_BN=[['천천히 가는 중','지금 그대로','지금 강함'],['다지는 중','고른 편','지금 탄탄'],['자라는 중','올라오는 중','앞서 가는 중']]; // [성장 낮음·중간·높음][역량 낮음·중간·높음]
const X16_bin=(v,t)=>v>=t[1]?2:v>=t[0]?1:0;
const X16_OT=(()=>{const r=X16_rnd(7),o=[];for(let i=0;i<42;i++){const a=r(),b=r(),c=r(),d=r();o.push([Math.round(Math.min(89.5,Math.max(68.5,63+(a+b)*12))),Math.round(Math.min(95,Math.max(61,58+(c+d)*18)))])}return o})();
const X16_CNT=(()=>{const c=[[0,0,0],[0,0,0],[0,0,0]];[...X16_NB,...X16_OT].forEach(([x,y])=>c[X16_bin(y,X16_YT)][X16_bin(x,X16_XT)]++);return c})();

/* m2: 비교 상대 */
const X16_CP=[['박서연','c2','#22c55e',[79,74,77,82,75,78]],['김하린','c0','#3b82f6',[76,80,79,74,81,70]],['한승민','c3','#eab308',[74,78,80,72,70,76]]];
let X16_CI=0;
const X16_ME=FLW.map(f=>f[1]);

/* m3: 성향 지도 · 가로 혼자 파고들어요(0) ↔ 함께 맞춰요(100) · 세로 꼼꼼히(0) ↔ 빠르게(100) */
const X16_ST=[[60,66],[30,24],[22,72],[80,34],[82,84],[52,40]]; // PPL 순서
const X16_MX=v=>8+v/100*304,X16_MY=v=>232-v/100*224;
const X16_SS=X16_ST.map(([a,b])=>[X16_MX(a),X16_MY(b)]);
const X16_OD=(()=>{const r=X16_rnd(23),o=[];for(let i=0;i<42;i++)o.push([X16_MX(4+r()*92),X16_MY(4+r()*92)]);return o})();
const X16_VOR=(()=>{const box=[[8,8],[312,8],[312,232],[8,232]];
  const clip=(poly,a,b,c)=>{const out=[],f=p=>a*p[0]+b*p[1]-c;for(let k=0;k<poly.length;k++){const P=poly[k],Q=poly[(k+1)%poly.length],fp=f(P),fq=f(Q);
    if(fp<=0)out.push(P);if((fp<0&&fq>0)||(fp>0&&fq<0)){const t=fp/(fp-fq);out.push([P[0]+(Q[0]-P[0])*t,P[1]+(Q[1]-P[1])*t])}}return out};
  return X16_SS.map((s,i)=>X16_SS.reduce((poly,o,j)=>j===i?poly:clip(poly,o[0]-s[0],o[1]-s[1],(o[0]**2+o[1]**2-s[0]**2-s[1]**2)/2),box))})();
const X16_AR=(()=>{const A=p=>Math.abs(p.reduce((a,q,k)=>{const r=p[(k+1)%p.length];return a+q[0]*r[1]-r[0]*q[1]},0))/2,tot=304*224;return X16_VOR.map(p=>Math.round(A(p)/tot*100))})();
const X16_near=pt=>{let b=0,bd=1e9;X16_SS.forEach((s,i)=>{const d=(s[0]-pt[0])**2+(s[1]-pt[1])**2;if(d<bd){bd=d;b=i}});return b};
const X16_VC=X16_SS.map((s,i)=>1+X16_OD.filter(p=>X16_near(p)===i).length);
const X16_NBR=X16_VOR.map((poly,i)=>X16_SS.map((s,j)=>j).filter(j=>j!==i&&poly.filter(p=>Math.abs(Math.hypot(p[0]-X16_SS[i][0],p[1]-X16_SS[i][1])-Math.hypot(p[0]-X16_SS[j][0],p[1]-X16_SS[j][1]))<.5).length>=2));
const X16_VF=['#e6edff','#eef3ff','rgba(31,94,255,.16)','#e2e9fb','#edf1fb','#e9eefd'];

/* m4: 들어갈 팀 6명 역량 (15번 세트와 같은 가상 팀) */
const X16_TM=[['이정민',[78,70,84,82,74,70]],['오세훈',[86,66,66,70,78,64]],['류민재',[84,64,64,68,80,62]],['문하은',[88,62,62,72,76,60]],['서지안',[76,72,74,66,86,70]],['강다은',[72,68,82,80,84,74]]];
const X16_TA=X16_CN.map((c,ci)=>X16_TM.reduce((a,p)=>a+p[1][ci],0)/6);
const X16_TN=X16_CN.map((c,ci)=>Math.min(...X16_TM.map(p=>p[1][ci]))),X16_TX=X16_CN.map((c,ci)=>Math.max(...X16_TM.map(p=>p[1][ci])));
const X16_GP=X16_CN.map((c,ci)=>X16_ME[ci]-X16_TA[ci]);
const X16_AF=X16_CN.map((c,ci)=>(X16_TA[ci]*6+X16_ME[ci])/7);
const X16_GR=16; // 가운데에서 끝까지 ±16점

/* m5: 면접관 3명(JUD) 점수 1~5 · 윤태오는 JS 그대로 */
const X16_OP={'윤태오':JS.map(r=>r[1]),
 '박서연':[[5,4,5],[4,4,4],[3,4,4],[4,4,5],[4,4,4],[4,5,4]],
 '김하린':[[4,4,4],[4,3,4],[5,4,5],[3,4,4],[4,5,4],[3,3,4]],
 '한승민':[[3,4,3],[4,4,3],[4,5,4],[5,4,4],[3,3,3],[4,4,4]],
 '신재윤':[[3,3,4],[4,2,4],[3,3,4],[2,4,3],[5,4,5],[3,4,3]],
 '정유나':[[3,3,3],[3,4,3],[4,4,5],[4,4,4],[3,5,3],[5,4,4]]};
const X16_OR=['윤태오','박서연','김하린','한승민','신재윤','정유나'].map(n=>PPL.find(p=>p[0]===n));
const X16_med=a=>[...a].sort((x,y)=>x-y)[1];
const X16_spd=a=>Math.max(...a)-Math.min(...a);
const X16_SX=v=>(v-1)/4*100;

/* ── m1 9칸 박스 ── */
function X16_box(sel,big){
  const X=v=>34+(v-68)/22*280,Y=v=>218-(v-60)/36*200,xs=[34,X(X16_XT[0]),X(X16_XT[1]),314],ys=[218,Y(X16_YT[0]),Y(X16_YT[1]),18];
  let cells='';for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=xs[c],y=ys[r+1],w=xs[c+1]-x,h=ys[r]-ys[r+1],me=X16_bin(X16_NB[X16_YI][1],X16_YT)===r&&X16_bin(X16_NB[X16_YI][0],X16_XT)===c,on=sel==='c'+r+c;
    const g=`<rect x="${x+1.2}" y="${y+1.2}" width="${w-2.4}" height="${h-2.4}" rx="6" fill="${me?'rgba(31,94,255,.08)':'rgba(31,94,255,.035)'}" stroke="${me||on?'rgba(31,94,255,.35)':'rgba(31,94,255,.1)'}" stroke-width=".8"/><text x="${x+7}" y="${y+14}" font-size="9" font-weight="600" fill="${me?'#1f5eff':'#858c96'}">${X16_BN[r][c]}</text>`;
    cells+=big?g:`<g class="hv x16-cel" data-d="m1:c${r}${c}"${T(`<b>${X16_CNT[r][c]}명</b>${X16_BN[r][c]} · 역량 ${['76 아래','76~81','82 이상'][c]} · 성장 ${['72 아래','72~83','84 이상'][r]}`)}>${g}</g>`}
  const dots=X16_OT.map(([a,b],i)=>`<circle class="x16-fd" style="--d:${300+i*12}ms" cx="${X(a)+((i*7)%5-2)}" cy="${Y(b)+((i*3)%5-2)}" r="1.9" fill="#b9cbf3"/>`).join('');
  const ax=[70,76,82,88].map(v=>`<text x="${X(v)}" y="232" text-anchor="middle" font-size="9" font-weight="600" fill="#adb4bc">${v}</text>`).join('')+[72,84].map(v=>`<text x="28" y="${Y(v)+3}" text-anchor="end" font-size="9" font-weight="600" fill="#adb4bc">${v}</text>`).join('')
    +`<text x="314" y="246" text-anchor="end" font-size="9.5" font-weight="600" fill="#50575f">현재 역량 →</text><text x="34" y="11" font-size="9.5" font-weight="600" fill="#50575f">↑ 성장 가능성</text>`;
  const ppl=PPL.map((p,i)=>{const [a,b]=X16_NB[i],x=X(a),y=Y(b),me=i===X16_YI,on=sel==='p'+i,r=me?12:10;
    const lab=me?`<rect x="${x+r+4}" y="${y-7.5}" width="38" height="15" rx="7.5" fill="#16213a"/><text x="${x+r+23}" y="${y+3.5}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">윤태오</text>`
      :`<text x="${x+r+4}" y="${y+3.5}" font-size="9.5" font-weight="${on?700:600}" fill="#16213a" stroke="#fff" stroke-width="2.5" paint-order="stroke">${p[0]}</text>`;
    const g=`${X16_ph(x,y,r,p[1],p[3])}${lab}`;
    return big?`<g class="x16-pp">${g}</g>`:`<g class="hv x16-pp" style="--d:${i*90}ms" data-d="m1:p${i}"${T(`<b>${p[0]}</b>현재 역량 ${a} · 성장 가능성 ${b} · ${X16_BN[X16_bin(b,X16_YT)][X16_bin(a,X16_XT)]}`)}>${g}</g>`}).join('');
  return `<svg class="x16-sv" viewBox="0 0 320 250">${cells}${dots}${ax}${ppl}</svg>`;
}
function X16_m1(){
  return `<section class="pn" data-p="m1">
   <svg class="x16-dk" aria-hidden="true"><defs><clipPath id="X16ck" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath></defs></svg>
   <div class="ph">${si(IC.flt,'i ic')}<h3>역량과 성장 9칸</h3><div class="r"><span class="flt">상위 6명 · 점 = 나머지 42명</span></div></div>
   <div class="x16-bw">${X16_box(null,false)}</div>
  </section>`;
}

/* ── m2 미러 비교 ── */
const X16_W=v=>Math.max(0,(v-50)/50*100);
function X16_mrows(){
  const o=X16_CP[X16_CI];
  const rows=X16_CN.map((c,ci)=>{const a=X16_ME[ci],b=o[3][ci],d=a-b;
    return `<div class="x16-mr hv" data-d="m2:${ci}"${T(`<b>${d>0?'+':d<0?'−':''}${Math.abs(d)}</b>${c} · 윤태오 ${a} · ${o[0]} ${b}`)}>
     <div class="x16-tk l"><i class="rq" style="right:${X16_W(REQ)}%"></i><i class="br" style="width:${X16_W(a)}%;--d:${ci*70}ms"></i><b style="left:calc(${100-X16_W(a)}% - .4em)">${a}</b></div>
     <div class="x16-mn"><span>${c}</span><em class="${d<0?'lo':d?'':'eq'}">${d>0?'+':d<0?'−':''}${Math.abs(d)||'같아요'}</em></div>
     <div class="x16-tk r"><i class="rq" style="left:${X16_W(REQ)}%"></i><i class="br" style="width:${X16_W(b)}%;--d:${ci*70}ms"></i><b style="left:calc(${X16_W(b)}% + .4em)">${b}</b></div></div>`}).join('');
  const ax=v=>`<i style="left:${X16_W(v)}%">${v}</i>`;
  return `<div class="x16-mh"><div><img class="x16-av" src="${X16_I('c1')}" alt="" style="--c:#8b5cf6"><b>윤태오</b><em style="background:#1f5eff"></em></div><span>윤태오 − ${o[0]}</span><div><em style="background:#0f2a66"></em><b>${o[0]}</b><img class="x16-av" src="${X16_I(o[1])}" alt="" style="--c:${o[2]}"></div></div>
   ${rows}
   <div class="x16-mx"><div>${[100,80,60].map(v=>`<i style="left:${100-X16_W(v)}%">${v}</i>`).join('')}</div><span></span><div>${[60,80,100].map(ax).join('')}</div></div>`;
}
function X16_m2(){
  return `<section class="pn" data-p="m2">
   <div class="ph">${si(IC.swap,'i ic')}<h3>두 사람 거울 비교</h3><div class="r"><div class="tg x16-ct">${X16_CP.map((o,i)=>`<button class="${i===X16_CI?'on':''}" data-i="${i}">${o[0]}</button>`).join('')}</div></div></div>
   <div class="x16-mw">${X16_mrows()}</div>
   <div class="x16-lg"><span><i style="width:1px;height:1em;border-radius:0;border-left:1px dashed #1f5eff"></i>요구 ${REQ}</span></div>
  </section>`;
}

/* ── m3 보로노이 영역 맵 ── */
function X16_vor(sel,big){
  const cells=X16_VOR.map((poly,i)=>{const p=PPL[i],me=i===X16_YI,nb=sel!=null&&X16_NBR[sel].includes(i);
    const g=`<polygon points="${poly.map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="${big&&sel===i?'rgba(31,94,255,.2)':big&&nb?'#dfe8ff':X16_VF[i]}" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>${me?`<polygon points="${poly.map(q=>q.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="none" stroke="#1f5eff" stroke-width="1" stroke-linejoin="round"/>`:''}`;
    return big?g:`<g class="hv x16-cel" data-d="m3:${i}"${T(`<b>${X16_VC[i]}명</b>${p[0]} 영역 · 넓이 ${X16_AR[i]}% · 이웃 ${X16_NBR[i].map(j=>PPL[j][0]).join(' · ')}`)}>${g}</g>`}).join('');
  const cx=X16_MX(50),cy=X16_MY(50);
  const ax=`<line x1="8" x2="312" y1="${cy}" y2="${cy}" stroke="#b9cbf3" stroke-width=".8" stroke-dasharray="2 3"/><line x1="${cx}" x2="${cx}" y1="8" y2="232" stroke="#b9cbf3" stroke-width=".8" stroke-dasharray="2 3"/>`
    +[['혼자',12,cy-5,'start'],['함께',308,cy-5,'end'],['빠르게',cx+5,21,'start'],['꼼꼼히',cx+5,227,'start']].map(t=>`<text x="${t[1]}" y="${t[2]}" text-anchor="${t[3]}" font-size="9" font-weight="600" fill="#7e8aa3">${t[0]}</text>`).join('');
  const dots=X16_OD.map((p,i)=>`<circle class="x16-fd" style="--d:${200+i*10}ms" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="1.8" fill="${X16_near(p)===X16_YI?'#7ea3f5':'#b7c2d6'}"/>`).join('');
  const st=X16_SS.map(([x,y],i)=>{const p=PPL[i],me=i===X16_YI,r=me?12:10;
    const g=`${X16_ph(x,y,r,p[1],p[3])}<text x="${x}" y="${y+r+12}" text-anchor="middle" font-size="9.5" font-weight="${me?750:600}" fill="${me?'#1f5eff':'#16213a'}" stroke="#fff" stroke-width="2.5" paint-order="stroke">${p[0]} · ${X16_VC[i]}명</text>`;
    return big?`<g class="x16-pp">${g}</g>`:`<g class="hv x16-pp" style="--d:${i*80}ms" data-d="m3:${i}"${T(`<b>${p[0]}</b>${p[2]} · 이 영역 ${X16_VC[i]}명`)}>${g}</g>`}).join('');
  return `<svg class="x16-sv" viewBox="0 0 320 240">${cells}${ax}${dots}${st}</svg>`;
}
function X16_m3(){
  return `<section class="pn" data-p="m3">
   <div class="ph">${si(IC.srch,'i ic')}<h3>성향 영역 나눠 갖기</h3><div class="r"><span class="flt">가까운 사람 영역 · 48명</span></div></div>
   <div class="x16-vw">${X16_vor(null,false)}</div>
   <div class="x16-lg"><span>가로 혼자 파고들어요 ↔ 함께 맞춰요</span><span>세로 꼼꼼히 ↔ 빠르게</span></div>
  </section>`;
}

/* ── m4 팀 평균 대비 갭 막대 ── */
const X16_GX=d=>50+Math.max(-X16_GR,Math.min(X16_GR,d))/X16_GR*50;
function X16_m4(){
  const rows=X16_CN.map((c,ci)=>{const g=X16_GP[ci],up=g>=0,lo=X16_TN[ci]-X16_TA[ci],hi=X16_TX[ci]-X16_TA[ci],sh=X16_AF[ci]-X16_TA[ci];
    return `<div class="x16-gr hv" data-d="m4:${ci}"${T(`<b>${X16_sg(g)}</b>${c} · 윤태오 ${X16_ME[ci]} · 팀 평균 ${X16_p1(X16_TA[ci])} → ${X16_p1(X16_AF[ci])}`)}>
     <b>${c}</b>
     <div class="x16-gt"><i class="rg" style="left:${X16_GX(lo)}%;width:${X16_GX(hi)-X16_GX(lo)}%"></i><i class="gb ${up?'up':'dn'}" style="left:${up?50:X16_GX(g)}%;width:${Math.abs(X16_GX(g)-50)}%;--d:${ci*70}ms"></i><i class="c0"></i><i class="dt ${up?'':'dn'}" style="left:${X16_GX(g)}%"></i></div>
     <div class="x16-gv"><b class="${sh<0?'dn':''}">${X16_sg(sh)}</b><small>${X16_p1(X16_TA[ci])} → ${X16_p1(X16_AF[ci])}</small></div></div>`}).join('');
  return `<section class="pn" data-p="m4">
   <div class="ph">${si(IC.up,'i ic')}<h3>합류하면 팀 평균은</h3><div class="r"><span class="lgd"><i style="width:1.4em;height:.55em;border-radius:99px;background:rgba(126,163,245,.3)"></i>팀 6명 범위</span></div></div>
   <div class="x16-gw">${rows}<div class="x16-gx"><span></span><div>${[-15,0,15].map(v=>`<i class="${v?'':'z'}" style="left:${X16_GX(v)}%">${v?(v>0?'+':'−')+Math.abs(v):'팀 평균'}</i>`).join('')}</div><span style="font-size:.72em;color:var(--g3);font-weight:600;text-align:right">팀 평균 변화</span></div></div>
  </section>`;
}

/* ── m5 의견 분산 띠 ── */
function X16_m5(){
  const head=`<div class="x16-sr x16-sh"><span></span>${X16_CN.map(c=>`<span>${c}</span>`).join('')}<span></span></div>`;
  const rows=X16_OR.map((p,pi)=>{const S=X16_OP[p[0]],me=p[0]==='윤태오',w=S.filter(a=>X16_spd(a)>=2).length;
    const cells=S.map((a,ci)=>{const lo=Math.min(...a),hi=Math.max(...a),m=X16_med(a),wd=hi-lo>=2;
      return `<div class="x16-cc hv" data-d="m5:${pi}-${ci}"${T(`<b>${lo===hi?lo:lo+'~'+hi}점</b>${p[0]} · ${X16_CN[ci]} · 가운데 ${m} · ${JUD.map((j,k)=>j[0]+' '+a[k]).join(' · ')}`)}>${[1,2,3,4,5].map(v=>`<i class="t" style="left:${X16_SX(v)}%"></i>`).join('')}<i class="bd ${wd?'w':''}" style="left:calc(${X16_SX(lo)}% - .31em);width:calc(${X16_SX(hi)-X16_SX(lo)}% + .62em);--d:${(pi*6+ci)*30}ms"></i><i class="md" style="left:${X16_SX(m)}%"></i></div>`}).join('');
    return `<div class="x16-sr ${me?'me':''}"><div class="x16-sp"><img class="x16-av" src="${X16_I(p[1])}" alt="" style="--c:${p[3]}"><b>${p[0]}</b></div>${cells}<div class="x16-sn">${w?`<em>갈린 칸 ${w}</em>`:'<span>고른 편</span>'}</div></div>`}).join('');
  const sx=`<div class="x16-sr x16-sx"><span></span>${X16_CN.map(()=>`<span><i>1</i><i>3</i><i>5</i></span>`).join('')}<span></span></div>`;
  return `<section class="pn wide" data-p="m5">
   <div class="ph">${si(IC.chat,'i ic')}<h3>면접관 의견 분산</h3><div class="r"><span class="lgd"><i class="x16-lgb" style="width:1.5em;height:.5em;border-radius:99px;background:#cfdcff"></i>3명 점수 범위</span><span class="lgd"><i style="width:1.5em;height:.5em;border-radius:99px;background:#dcdcf7;box-shadow:inset 0 0 0 1px rgba(91,91,214,.45)"></i>2점 넘게 갈려요</span><span class="lgd"><i style="width:1px;height:1em;border-radius:0;background:#16213a"></i>가운데 값</span><span class="flt" style="margin-left:.6em">1차 면접관 3명 · 1~5점</span></div></div>
   <div class="x16-sw">${head}${rows}${sx}</div>
  </section>`;
}

/* ── 상세 ── */
Object.assign(D,{
 m1:k=>{if(k[0]==='c'){const r=+k[1],c=+k[2];return {t:'역량과 성장 9칸',s:`${X16_BN[r][c]} · ${X16_CNT[r][c]}명`,
   h:pipe(['역검 종합 점수 · 성장 문항',['48명 × 두 값']],['현재 역량 76 · 82, 성장 가능성 72 · 84로 9칸',['칸 이름은 자리만 말해요']],[`윤태오 칸 ${X16_BN[X16_bin(X16_NB[X16_YI][1],X16_YT)][X16_bin(X16_NB[X16_YI][0],X16_XT)]}`,['2차에서 성장 근거를 물어봐요']])
    +tbl(['칸','사람 수','명'],X16_BN.flatMap((row,rr)=>row.map((n,cc)=>[n,X16_CNT[rr][cc],X16_CNT[rr][cc],rr===r&&cc===c])).reverse(),Math.max(...X16_CNT.flat()))}}
  const i=+k.slice(1),p=PPL[i],[a,b]=X16_NB[i];
  return {t:'역량과 성장 9칸',s:`${p[0]} · 현재 역량 ${a} · 성장 가능성 ${b}`,
  h:pipe(['역검 종합 점수 · 성장 문항',['상위 6명 + 42명']],['가로 현재 역량, 세로 성장 가능성',['76 · 82 / 72 · 84에서 나눠요']],[`${p[0]} · ${X16_BN[X16_bin(b,X16_YT)][X16_bin(a,X16_XT)]}`,[`성장 가능성 ${b}`]])
   +tbl(['지원자','성장 가능성','점'],PPL.map((q,j)=>[q[0]+X16_sm(`현재 역량 ${X16_NB[j][0]}`),X16_NB[j][1],X16_NB[j][1],j===i]),100)}},
 m2:k=>{const ci=+k,o=X16_CP[X16_CI],d=X16_ME[ci]-o[3][ci];
  return {t:'두 사람 거울 비교',s:`${X16_CN[ci]} · 윤태오 ${X16_ME[ci]} · ${o[0]} ${o[3][ci]}`,
  h:pipe(['역검 역량 점수',['윤태오 · '+o[0]]],['같은 역량을 좌우 거울로',['가운데 = 차이']],[`윤태오가 높은 역량 ${X16_CN.filter((c,j)=>X16_ME[j]>o[3][j]).length}개`,[`${o[0]}이 높은 역량 ${X16_CN.filter((c,j)=>X16_ME[j]<o[3][j]).length}개`]])
   +tbl(['역량','차이 (윤태오 − '+o[0]+')','점'],X16_CN.map((c,j)=>{const dd=X16_ME[j]-o[3][j];return [c+X16_sm(`${X16_ME[j]} · ${o[3][j]}`),Math.abs(dd),(dd>0?'+':dd<0?'−':'')+Math.abs(dd),j===ci]}),10)}},
 m3:k=>{const i=+k,p=PPL[i];
  return {t:'성향 영역 나눠 갖기',s:`${p[0]} · 영역 넓이 ${X16_AR[i]}% · ${X16_VC[i]}명`,
  h:pipe(['성향 문항 · 영상 말투',['48명 × 성향 두 축']],['상위 6명마다 가장 가까운 땅을 나눠요',['나머지 42명은 가까운 영역에']],[`${p[0]} 이웃 ${X16_NBR[i].length}명`,X16_NBR[i].map(j=>PPL[j][0])])
   +tbl(['지원자','영역에 든 사람','명'],PPL.map((q,j)=>[q[0]+X16_sm(`넓이 ${X16_AR[j]}%`),X16_VC[j],X16_VC[j],j===i]),Math.max(...X16_VC))}},
 m4:k=>{const ci=+k,c=X16_CN[ci];
  return {t:'합류하면 팀 평균은',s:`${c} · 팀 평균 ${X16_p1(X16_TA[ci])} → ${X16_p1(X16_AF[ci])}`,
  h:pipe(['팀원 6명 · 윤태오 역량 점수',['역량 6개']],['윤태오 − 팀 평균, 합류 뒤 7명 평균',['막대 = 평균과 차이','면 = 팀 6명 범위']],[`가장 오르는 역량 ${X16_CN[X16_GP.indexOf(Math.max(...X16_GP))]}`,[`가장 내리는 역량 ${X16_CN[X16_GP.indexOf(Math.min(...X16_GP))]}`]])
   +tbl(['사람',c,'점'],[...X16_TM.map(p=>[p[0],p[1][ci],p[1][ci],false]),['윤태오',X16_ME[ci],X16_ME[ci],true]],100)}},
 m5:k=>{const [pi,ci]=k.split('-').map(Number),p=X16_OR[pi],a=X16_OP[p[0]][ci];
  return {t:'면접관 의견 분산',s:`${p[0]} · ${X16_CN[ci]} · ${Math.min(...a)}~${Math.max(...a)}점`,
  h:pipe(['1차 면접 평가표',['면접관 3명 × 역량 6개']],['세 점수의 최소~최대를 띠로',['가운데 값 = 세로선','2점 넘게 벌어지면 갈려요']],[`${p[0]} 갈린 칸 ${X16_OP[p[0]].filter(z=>X16_spd(z)>=2).length}개`,X16_CN.filter((c,j)=>X16_spd(X16_OP[p[0]][j])>=2).map(c=>c+' · 2차에서 물어봐요')])
   +tbl(['면접관',X16_CN[ci],'점'],JUD.map((j,q)=>[j[0],a[q],a[q],false]),5)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 m1:k=>`<div class="vz x16-vz"><h4>현재 역량 × 성장 가능성<small>점 = 나머지 42명</small></h4>${X16_box(k,true)}</div>`,
 m2:k=>{const o=X16_CP[X16_CI],sel=+k,Y=v=>200-(v-55)/40*180;
  const ln=X16_CN.map((c,ci)=>{const a=X16_ME[ci],b=o[3][ci],on=ci===sel,cl=a>=b?'#1f5eff':'#5b5bd6';
   return `<line x1="150" x2="450" y1="${Y(a)}" y2="${Y(b)}" stroke="${on?cl:'#c9d5f0'}" stroke-width="${on?1.8:1}"/><circle cx="150" cy="${Y(a)}" r="${on?4.5:3}" fill="${on?'#1f5eff':'#fff'}" stroke="#1f5eff"/><circle cx="450" cy="${Y(b)}" r="${on?4.5:3}" fill="${on?'#0f2a66':'#fff'}" stroke="#0f2a66"/>
    <text x="140" y="${Y(a)+4}" text-anchor="end" font-size="11" font-weight="${on?750:600}" fill="${on?'#16213a':'#858c96'}">${c} ${a}</text><text x="460" y="${Y(b)+4}" font-size="11" font-weight="${on?750:600}" fill="${on?'#16213a':'#858c96'}">${b} ${c}</text>`}).join('');
  return `<div class="vz x16-vz"><h4>윤태오 → ${o[0]} 역량 기울기<small>선이 내려가면 ${o[0]}이 높아요</small></h4><svg viewBox="0 0 600 226"><text x="150" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#1f5eff">윤태오</text><text x="450" y="222" text-anchor="middle" font-size="11" font-weight="700" fill="#0f2a66">${o[0]}</text>${ln}</svg></div>`},
 m3:k=>{const i=+k;return `<div class="vz x16-vz"><h4>${PPL[i][0]} 영역과 이웃<small>진한 면 = 이웃 영역</small></h4>${X16_vor(i,true)}</div>`},
 m4:k=>{const ci=+k,X=v=>40+(v-55)/40*520,st={};
  const dots=[...X16_TM.map(p=>[p[0],p[1][ci],false]),['윤태오',X16_ME[ci],true]].sort((a,b)=>a[1]-b[1]).map((p,n)=>{const o=(st[p[1]]=(st[p[1]]||0)+1)-1,y=96-o*16;
   return `<g class="x16-pp"><circle cx="${X(p[1])}" cy="${y}" r="${p[2]?7:5}" fill="${p[2]?'#1f5eff':'#fff'}" stroke="${p[2]?'#1f5eff':'#7ea3f5'}" stroke-width="1.2"/><text x="${X(p[1])}" y="${n%2?y-12:y+20}" text-anchor="middle" font-size="10.5" font-weight="${p[2]?750:600}" fill="${p[2]?'#1f5eff':'#50575f'}">${p[0]} ${p[1]}</text></g>`}).join('');
  return `<div class="vz x16-vz"><h4>${X16_CN[ci]} · 팀 6명과 윤태오<small>회색 선 지금 평균 · 파란 선 합류 뒤</small></h4><svg viewBox="0 0 600 160">
   <line x1="40" x2="560" y1="136" y2="136" stroke="#c3cad2"/>${[55,65,75,85,95].map(v=>`<text x="${X(v)}" y="152" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}
   <line x1="${X(X16_TA[ci])}" x2="${X(X16_TA[ci])}" y1="40" y2="136" stroke="#858c96" stroke-dasharray="3 3"/><text x="${X(X16_TA[ci])}" y="34" text-anchor="middle" font-size="10" font-weight="600" fill="#858c96">지금 ${X16_p1(X16_TA[ci])}</text>
   <line x1="${X(X16_AF[ci])}" x2="${X(X16_AF[ci])}" y1="52" y2="136" stroke="#1f5eff"/><text x="${X(X16_AF[ci])}" y="${X16_AF[ci]>=X16_TA[ci]?20:46}" text-anchor="middle" font-size="10" font-weight="700" fill="#1f5eff">합류 뒤 ${X16_p1(X16_AF[ci])}</text>${dots}</svg></div>`},
 m5:k=>{const [pi,ci]=k.split('-').map(Number),X=v=>140+(v-1)/4*420;
  const rows=X16_OR.map((p,q)=>{const a=X16_OP[p[0]][ci],y=78+q*26,lo=Math.min(...a),hi=Math.max(...a),on=q===pi,wd=hi-lo>=2;
   return `<text x="120" y="${y+4}" text-anchor="end" font-size="11" font-weight="${on?750:600}" fill="${on?'#1f5eff':'#50575f'}">${p[0]}</text><line x1="${X(1)}" x2="${X(5)}" y1="${y}" y2="${y}" stroke="#eef1f6"/>
    <rect x="${X(lo)-5}" y="${y-5}" width="${X(hi)-X(lo)+10}" height="10" rx="5" fill="${wd?'#dcdcf7':'#cfdcff'}" ${wd?'stroke="#5b5bd6" stroke-opacity=".5" stroke-width=".8"':''}/><line x1="${X(X16_med(a))}" x2="${X(X16_med(a))}" y1="${y-8}" y2="${y+8}" stroke="#16213a" stroke-width="1.2"/>
    ${on?`<rect x="8" y="${y-12}" width="584" height="24" rx="8" fill="none" stroke="rgba(31,94,255,.3)"/>`:''}`}).join('');
  const a=X16_OP[X16_OR[pi][0]][ci],seen={};
  const js=JUD.map((j,q)=>{const v=a[q],o=(seen[v]=(seen[v]||0)+1)-1,n=a.filter(z=>z===v).length,x=X(v)+(o-(n-1)/2)*30;
   return `<g class="x16-pp">${X16_ph(x,30,12,j[1],'#7ea3f5')}<text x="${x}" y="58" text-anchor="middle" font-size="10" font-weight="650" fill="#16213a">${j[0]} ${v}</text></g>`}).join('');
  return `<div class="vz x16-vz"><h4>${X16_CN[ci]} · 면접관 세 점수<small>위 = ${X16_OR[pi][0]} · 아래 = 6명 띠 비교</small></h4><svg viewBox="0 0 600 ${78+6*26}">${js}${rows}${[1,2,3,4,5].map(v=>`<text x="${X(v)}" y="${78+6*26-6}" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}</svg></div>`}
});

/* ── 머리 아이콘 글리프 ── */
Object.assign(PIC,{
 m1:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9.3 4v16M14.6 4v16M4 9.3h16M4 14.6h16" stroke-opacity=".5"/><circle cx="17.3" cy="6.7" r="1.5" fill="currentColor"/>',
 m2:'<path d="M12 4v16" stroke-opacity=".5"/><path d="M5 7h5M7 12h3M4 17h6M14 7h4M14 12h6M14 17h3"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>',
 m3:'<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M4 11.5L10 10l3.5-6M10 10l2.5 4.5L12 20M12.5 14.5L20 12"/><circle cx="7" cy="7" r="1.4" fill="currentColor"/>',
 m4:'<path d="M12 4v16" stroke-opacity=".5"/><path d="M12 7h6M7 12h5M12 17h3"/><circle cx="18" cy="7" r="1.5" fill="currentColor"/>',
 m5:'<path d="M4 7h16M4 12h16M4 17h16" stroke-opacity=".4"/><rect x="7" y="5.8" width="8" height="2.4" rx="1.2"/><rect x="10" y="10.8" width="4" height="2.4" rx="1.2"/><rect x="5" y="15.8" width="12" height="2.4" rx="1.2"/><circle cx="11" cy="17" r="1.4" fill="currentColor"/>'
});

addIdea({no:'16',id:'s16',name:'리더와 함께 보는 판단 재료',isNew:true,
  desc:'리더가 2차 전에 같이 펼쳐 보는 재료예요. 9칸 · 거울 비교 · 영역 지도 · 팀 평균 변화 · 면접관 의견 분산으로 보여 줘요',
  from:[['9칸 박스','역량과 성장 9칸'],['미러 비교','두 사람 거울 비교'],['보로노이 영역 맵','성향 영역 나눠 갖기'],['갭 막대','합류하면 팀 평균은'],['의견 분산 띠','면접관 의견 분산']],
  body:()=>`<div class="stage">${X16_m1()}${X16_m2()}${X16_m3()}${X16_m4()}${X16_m5()}</div>`,
  init:sec=>{
    sec.addEventListener('click',e=>{const b=e.target.closest('.x16-ct button');if(!b)return;
      X16_CI=+b.dataset.i;$$('button',b.parentElement).forEach(x=>x.classList.toggle('on',x===b));
      const w=$('.x16-mw',sec);w.innerHTML=X16_mrows();});
  }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 m1:{q:'상위 지원자들이 현재 역량과 성장 가능성에서 어디에 있어요?',r:[['pic','사진: 상위 6명, 검은 이름표: 윤태오'],['dot','작은 점: 나머지 42명'],['cell','칸 9개: 가로 현재 역량, 세로 성장 가능성으로 나눈 자리']],f:'윤태오가 든 파란 칸과 같은 줄의 다른 사람',c:'칸 이름은 자리만 말해요. 합격·불합격 칸이 아니에요.'},
 m2:{q:'두 사람을 나란히 놓으면 어느 역량에서 갈려요?',r:[['bar','왼쪽 막대: 윤태오, 오른쪽 막대: 비교 상대'],['dot','가운데 칩: 윤태오 − 상대. 보라는 윤태오가 낮아요'],['dash','점선: 요구 70']],f:'가운데 칩 숫자가 큰 역량',c:'5점 안쪽 차이는 측정 오차일 수 있어요. 위 버튼으로 상대를 바꿔요.'},
 m3:{q:'성향 지도에서 윤태오는 어떤 땅을 차지하고 누가 이웃이에요?',r:[['pic','사진: 상위 6명의 성향 자리'],['area','면 하나: 그 사람에게 가장 가까운 땅. 파란 테두리는 윤태오'],['dot','작은 점: 나머지 42명. 든 면의 사람과 성향이 가까워요']],f:'파란 테두리 면과 맞닿은 면',c:'넓은 땅이 좋다는 뜻은 아니에요. 비슷한 사람이 적다는 뜻이에요.'},
 m4:{q:'윤태오가 들어가면 팀 평균이 얼마나 움직여요?',r:[['bar','막대: 윤태오 − 팀 평균. 파랑은 위, 보라는 아래'],['band','옅은 띠: 팀 6명 점수 범위'],['line','가운데 선: 지금 팀 평균']],f:'오른쪽 숫자(합류 뒤 팀 평균 변화)',c:'7명 평균이라 한 사람이 움직이는 폭은 작아요.'},
 m5:{q:'면접관 3명의 의견이 어디서 갈렸어요?',r:[['band','띠: 면접관 3명 점수의 최소~최대'],['line','세로선: 세 점수의 가운데 값'],['area','보라 띠: 2점 넘게 벌어진 칸'],['pic','사진: 지원자, 테두리 줄: 윤태오']],f:'보라 띠가 있는 칸과 오른쪽 "갈린 칸"',c:'갈렸다는 건 더 물어볼 곳이라는 뜻이에요. 점수가 낮다는 뜻이 아니에요.'}
});

/* ── 데이터 해석 (GUIDE.t / GUIDE.n) ── */
Object.entries({
 m1:{t:['윤태오는 현재 역량 <b>82</b>, 성장 가능성 <b>88</b>로 "앞서 가는 중" 칸에 혼자 있어요.','박서연은 현재 역량이 84로 더 높지만 성장 가능성은 70이에요.','정유나는 현재 역량 70이지만 성장 가능성은 85로 높아요.'],n:'2차에서 최근 1년 동안 새로 익힌 것을 물어 성장 근거를 확인해요.'},
 m2:{t:['박서연과 비교하면 가장 크게 갈리는 역량은 <b>협업</b>이에요(64 대 82, <b>−18</b>).','분석력(+3)과 문제해결(+2)은 윤태오가 조금 높아요.','소통·실행력·적응은 박서연이 4~6점 높아요.'],n:'2차에서 의견이 다른 동료와 결론을 낸 경험을 물어봐요.'},
 m3:{t:['윤태오 영역은 지도의 <b>22%</b>로 6명 중 가장 넓어요.','혼자 파고들고 빠르게 시도하는 쪽이에요. 이 영역에 가까운 지원자는 윤태오까지 <b>8명</b>이에요.','이웃은 김하린·박서연·정유나예요.'],n:'이웃 세 사람과 성향이 어떻게 다른지 2차 질문을 나눠 준비해요.'},
 m4:{t:['윤태오가 들어가면 팀 평균이 가장 많이 오르는 역량은 <b>문제해결</b>이에요(<b>67.0 → 68.3</b>).','윤태오가 팀 평균보다 9점 높은 덕분이에요.','협업(73.0 → 71.7)과 실행력(79.7 → 78.4)은 조금 내려가요.'],n:'협업·실행력은 팀이 받쳐 줄 수 있는지 리더와 이야기해요.'},
 m5:{t:['윤태오는 <b>협업</b>에서만 면접관 의견이 <b>2~4점</b>으로 갈렸어요.','이정민 2점, 오세훈 4점, 강다은 3점이에요.','6명 중 신재윤은 2칸, 정유나는 1칸에서 갈렸어요.'],n:'2차에서 협업 갈등을 푼 장면을 구체적으로 물어봐요.'}
}).forEach(([k,v])=>Object.assign(GUIDE[k],v));
