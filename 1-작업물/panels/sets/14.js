/* ══ 14 역량과 질문 연결 · 무엇으로 무엇을 봤나 ══
   j1 코드 다이어그램 · j2 커버리지 매트릭스 · j3 오차 막대 점 · j4 공출현 네트워크 · j5 스파크라인 표
   색: 로열 #1f5eff(주인공) · 네이비 #0f2a66 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) · 페리윙클 #7ea3f5 */
addCSS(`
/* j1 코드 다이어그램 */
.x14-cd{flex:1;display:grid;place-items:center;margin-top:.3em}
.x14-cd svg{width:100%;max-width:23em;height:auto;overflow:visible}
.x14-rb{transition:opacity .25s,fill-opacity .25s}
.x14-cd.sel .x14-rb:not(.on){opacity:.08}
.x14-cd.sel .x14-rb.on path{fill-opacity:.5}
.x14-rbs{transform-origin:150px 128px;transition:transform 1s var(--sp),opacity .6s}
.pn:not(.in) .x14-rbs{transform:scale(.4);opacity:0}
.x14-sgm{transition:opacity .25s}

/* j2 커버리지 매트릭스 */
.x14-mx{display:flex;flex-direction:column;flex:1;margin-top:.9em;gap:.3em}
.x14-mr{display:grid;grid-template-columns:8.6em repeat(6,minmax(0,1fr)) 2.6em;align-items:center;gap:.35em}
.x14-mr.h span{font-size:.72em;font-weight:600;color:var(--g1);text-align:center}
.x14-mr.h span:first-child{text-align:left;color:var(--g3)}
.x14-qn{display:flex;align-items:center;gap:.45em;min-width:0}
.x14-qn b{font-size:.72em;font-weight:650;color:var(--g2);flex:none}
.x14-qn span{font-size:.72em;font-weight:550;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.x14-qn em{flex:none;font-style:normal;font-size:.72em;font-weight:650;padding:.2em .55em;border-radius:99px;background:#eef3ff;color:#1f5eff}
.x14-c{position:relative;height:1.75em;border-radius:.35em;transition:transform .45s var(--sp),opacity .25s,background .3s}
.x14-c.v2{background:#1f5eff}
.x14-c.v1{background:#b9cdf9}
.x14-c.v0{background:transparent;box-shadow:inset 0 0 0 1px #dbe3f2}
.x14-c.v0::after{content:'';position:absolute;left:50%;top:50%;width:.3em;height:.3em;margin:-.15em;border-radius:50%;background:#dbe3f2}
.x14-mr.add .x14-c.v2{background:#0f2a66}
.x14-mr.add .x14-c.v1{background:#7ea3f5}
.pn:not(.in) .x14-c:not(.v0){transform:scale(.2);opacity:0}
.x14-ct{font-size:.72em;font-weight:600;text-align:right;color:var(--g2);font-variant-numeric:tabular-nums}
.x14-mr.f{margin-top:.35em;padding-top:.5em;border-top:1px solid #e3eaf8}
.x14-mr.f>span{text-align:center;font-size:.72em;font-weight:650;font-variant-numeric:tabular-nums}
.x14-mr.f>span.ck{color:#5b5bd6}
.x14-mr.f>span:first-child{text-align:left;color:var(--g2);font-weight:600}
.x14-col{border-radius:.4em;transition:background .2s}
.x14-mx.cs .x14-c:not(.hot){opacity:.25}
.x14-lgk{display:inline-block;width:.9em;height:.9em;border-radius:.2em}

/* j3 오차 막대 점 */
.x14-ew{display:flex;flex-direction:column;justify-content:space-between;flex:1;margin-top:.9em}
.x14-er{display:grid;grid-template-columns:5.2em 1fr 6.8em;align-items:center;gap:.9em;height:2.55em;padding:0 .4em;border-radius:.6em}
.x14-er.ck{background:rgba(91,91,214,.05);box-shadow:inset 0 0 0 1px rgba(91,91,214,.18)}
.x14-en b{display:block;font-size:.72em;font-weight:600}
.x14-en small{display:block;font-size:.72em;color:var(--g2);font-weight:500;margin-top:.1em}
.x14-et{position:relative;height:100%}
.x14-et .gl{position:absolute;top:22%;bottom:22%;width:0;border-left:1px solid #edf1f8}
.x14-et .rq{position:absolute;top:0;bottom:0;width:0;border-left:1px dashed #7ea3f5}
.x14-et .iv{position:absolute;top:50%;height:.32em;margin-top:-.16em;border-radius:99px;background:#9db8f7;transform-origin:center;transition:transform .9s var(--e)}
.x14-et .iv::before,.x14-et .iv::after{content:'';position:absolute;top:-.45em;bottom:-.45em;width:1px;background:#7ea3f5}
.x14-et .iv::before{left:0}.x14-et .iv::after{right:0}
.x14-er.ck .x14-et .iv{background:#b4b4ee}.x14-er.ck .x14-et .iv::before,.x14-er.ck .x14-et .iv::after{background:#5b5bd6}
.pn:not(.in) .x14-et .iv{transform:scaleX(0)}
.x14-et .dt{position:absolute;top:50%;width:.85em;height:.85em;margin:-.425em 0 0 -.425em;border-radius:50%;background:#1f5eff;box-shadow:0 0 0 1px #fff;transition:left .9s var(--e),transform .3s var(--sp)}
.x14-er.ck .x14-et .dt{background:#5b5bd6}
.pn:not(.in) .x14-et .dt{left:50%!important;opacity:0}
.x14-eb{justify-self:end;font-size:.72em;font-weight:600;color:var(--g2);white-space:nowrap}
.x14-eb.ck{height:2em;padding:0 .8em;border-radius:99px;background:#ececfb;color:#5b5bd6;display:inline-flex;align-items:center}
.x14-ex{display:grid;grid-template-columns:5.2em 1fr 6.8em;gap:.9em;height:1.3em;padding:0 .4em}
.x14-ex div{position:relative}
.x14-ex em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.72em;color:var(--g3);font-weight:600}
.x14-ex em.rq{color:#1f5eff}
.x14-k1{display:inline-block;width:1.4em;height:.32em;border-radius:99px;background:#9db8f7}
.x14-k2{display:inline-block;width:.8em;height:.8em;border-radius:50%;background:#1f5eff}

/* j4 공출현 네트워크 */
.x14-nw{flex:1;display:grid;place-items:center;margin-top:.3em}
.x14-nw svg{width:100%;height:auto;overflow:visible}
.x14-lk{transition:opacity .25s,stroke .2s,stroke-dashoffset 1.1s var(--e)}
.pn:not(.in) .x14-lk{stroke-dashoffset:1}
.x14-nd{transition:opacity .25s}
.x14-nd circle{transform-box:fill-box;transform-origin:center;transition:transform .7s var(--sp)}
.pn:not(.in) .x14-nd circle{transform:scale(0)}
.x14-nw.sel .x14-lk:not(.on){opacity:.12}
.x14-nw.sel .x14-lk.on{stroke:#1f5eff}
.x14-nw.sel .x14-nd:not(.on):not(:hover){opacity:.28!important}
.x14-nw.sel .x14-nd.on{opacity:1!important}
.x14-cl{display:flex;flex-wrap:wrap;justify-content:center;gap:.9em;margin-top:.4em}
.x14-cl .lgd{margin:0}

/* j5 스파크라인 표 */
.x14-st{display:flex;flex-direction:column;flex:1;margin-top:.8em}
.x14-sr{display:grid;grid-template-columns:6em 4.2em minmax(0,1fr) 5.4em 13em;align-items:center;gap:1.1em;padding:0 .6em;min-height:3.1em;border-radius:.6em}
.x14-sr+.x14-sr{box-shadow:0 -1px 0 #edf1f8}
.x14-sr.h{min-height:2em}
.x14-sr.h>span{font-size:.72em;font-weight:600;color:var(--g3)}
.x14-sr.ck{background:rgba(91,91,214,.05);box-shadow:inset 0 0 0 1px rgba(91,91,214,.18)}
.x14-sr.ck+.x14-sr{box-shadow:none}
.x14-sn{display:flex;align-items:center;gap:.55em}
.x14-sn i{width:.7em;height:.7em;border-radius:.2em}
.x14-sn b{font-size:.72em;font-weight:600}
.x14-sv{font-size:1.15em;font-weight:600;letter-spacing:-.03em;font-variant-numeric:tabular-nums}
.x14-sv small{font-size:.72em;color:var(--g2);font-weight:600;margin-left:.3em;letter-spacing:0}
.x14-sp{position:relative;height:2.3em}
.x14-sp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.x14-sp .ln{transition:stroke-dashoffset 1.1s var(--e)}
.pn:not(.in) .x14-sp .ln{stroke-dashoffset:1}
.x14-sp i{position:absolute;width:.62em;height:.62em;margin:-.31em 0 0 -.31em;border-radius:50%;background:#1f5eff;box-shadow:0 0 0 1px #fff;transition:transform .5s var(--sp),opacity .3s}
.x14-sp i.lo{background:#5b5bd6}
.x14-sp i.na{width:.38em;height:.38em;margin:-.19em 0 0 -.19em;background:#fff;box-shadow:inset 0 0 0 1px #c9d3e6}
.pn:not(.in) .x14-sp i:not(.na){transform:scale(0)}
.x14-qh{position:relative;height:100%}
.x14-qh em{position:absolute;top:50%;transform:translate(-50%,-50%);font-style:normal;font-size:.72em;font-weight:600;color:var(--g2)}
.x14-sc{font-size:.72em;font-weight:600;color:var(--g1);white-space:nowrap}
.x14-sc b{color:#16213a;font-weight:650}
.x14-tg{justify-self:start;display:inline-flex;align-items:center;height:2em;padding:0 .85em;border-radius:99px;background:#eef3ff;color:#0f2a66;font-size:.72em;font-weight:600;white-space:nowrap}
.x14-tg.ck{background:#ececfb;color:#5b5bd6}

/* ── 상세 창 (rem) ── */
.x14-vw svg{display:block;width:100%;max-width:38rem;margin:0 auto;height:auto;overflow:visible}
.x14-vw .pt{animation:pop .5s var(--sp) both;transform-box:fill-box;transform-origin:center}
.x14-vl{display:flex;flex-direction:column;gap:.5rem}
.x14-vl>div{display:grid;grid-template-columns:12rem 1fr 3rem;align-items:center;gap:.9rem;padding:.45rem .7rem;border-radius:.7rem}
.x14-vl>div.on{background:#eef3ff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.25)}
.x14-vl span{font-size:.82rem;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.x14-vl .t{position:relative;height:.6rem;border-radius:99px;background:#eef1f6}
.x14-vl .t i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;animation:x14w .8s var(--e) both}
.x14-vl b{text-align:right;font-size:.85rem;font-weight:750;font-variant-numeric:tabular-nums}
@keyframes x14w{from{width:0}}
`);

/* ── 데이터 ── */
const X14_CN=FLW.map(f=>f[0]); // 분석력 문제해결 소통 협업 실행력 적응
const X14_CC=['#1f5eff','#0f2a66','#22a7f0','#5b5bd6','#7ea3f5','#9db8f7'];
// 48명 기준 역량 사이 상관
const X14_R=[[1,.68,.32,.12,.41,.36],[.68,1,.29,.18,.52,.47],[.32,.29,1,.61,.22,.38],[.12,.18,.61,1,.26,.44],[.41,.52,.22,.26,1,.31],[.36,.47,.38,.44,.31,1]];
const X14_MIN=.25;
const X14_rr=r=>'.'+String(Math.round(r*100)).padStart(2,'0');

/* ── j1 코드 다이어그램 ── */
function X14_chord(sel,big){
  const cx=150,cy=128,R=82,seg=60,gap=7,k=(seg-gap)/2.3,A=a=>(a-90)*Math.PI/180,P=(a,r=R)=>[(cx+Math.cos(A(a))*r).toFixed(1),(cy+Math.sin(A(a))*r).toFixed(1)];
  // 역량마다 자기 구간 안에서 띠 자리를 나눠요 (가까운 이웃은 시계 방향 끝 쪽)
  const slot={};
  X14_CN.forEach((c,i)=>{let a=i*seg+gap/2;const tg=[0,1,2,3,4,5].filter(j=>j!==i&&X14_R[i][j]>=X14_MIN).sort((x,y)=>((y-i+6)%6)-((x-i+6)%6));
    tg.forEach(j=>{const w=X14_R[i][j]*k;slot[i+'-'+j]=[a,a+w];a+=w})});
  const rib=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){if(X14_R[i][j]<X14_MIN)continue;
    const [a0,a1]=slot[i+'-'+j],[b0,b1]=slot[j+'-'+i],r=X14_R[i][j],on=sel===`${i}-${j}`;
    const d=`M${P(a0)}A${R} ${R} 0 0 1 ${P(a1)}Q${cx} ${cy} ${P(b0)}A${R} ${R} 0 0 1 ${P(b1)}Q${cx} ${cy} ${P(a0)}Z`;
    rib.push(`<g class="x14-rb${big?'':' hv'}${on?' on':''}" data-c="${i} ${j}"${big?'':T(`<b>${X14_rr(r)}</b>${X14_CN[i]} · ${X14_CN[j]} · ${r>=.5?'함께 움직여요':'조금 함께 움직여요'}`)+` data-d="j1:${i}-${j}"`}><path d="${d}" fill="${on?'#1f5eff':r>=.5?'#1f5eff':'#7ea3f5'}" fill-opacity="${on?.55:(.1+r*.28).toFixed(2)}" stroke="${r>=.5?'#1f5eff':'#7ea3f5'}" stroke-opacity=".55" stroke-width=".7"/></g>`)}
  const arcs=X14_CN.map((c,i)=>{const a0=i*seg+gap/2,a1=(i+1)*seg-gap/2,v=FLW[i][1],lo=v<REQ;
    const d=`M${P(a0,R+3)}A${R+3} ${R+3} 0 0 1 ${P(a1,R+3)}L${P(a1,R+10)}A${R+10} ${R+10} 0 0 0 ${P(a0,R+10)}Z`;
    const am=(a0+a1)/2,[lx,ly]=P(am,R+22),c2=Math.cos(A(am)),anc=c2>.3?'start':c2<-.3?'end':'middle',dy=Math.sin(A(am))>.5?8:Math.sin(A(am))<-.5?-2:3;
    return `<g class="x14-sgm" data-s="${i}"><path d="${d}" fill="${lo?'#5b5bd6':'#1f5eff'}"/><text x="${lx}" y="${+ly+dy}" text-anchor="${anc}" font-size="9" font-weight="650" fill="#16213a">${c}</text><text x="${lx}" y="${+ly+dy+10}" text-anchor="${anc}" font-size="7.5" font-weight="500" fill="${lo?'#5b5bd6':'#858c96'}">윤태오 ${v}</text></g>`}).join('');
  return `<svg viewBox="0 0 300 256"><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#edf1f8" stroke-width=".8"/><g class="x14-rbs">${rib.join('')}</g>${arcs}</svg>`;
}
function X14_j1(){
  return `<section class="pn" data-p="j1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>같이 움직이는 역량</h3><div class="r"><span class="lgd"><i style="background:#1f5eff;opacity:.5;border-radius:.2em"></i>.50 이상</span><span class="lgd"><i style="background:#7ea3f5;opacity:.45;border-radius:.2em"></i>${X14_rr(X14_MIN)} 이상</span></div></div>
   <div class="x14-cd" id="x14c">${X14_chord('',false)}</div>
  </section>`;
}

/* ── j2 커버리지 매트릭스 ── 0 없음 · 1 곁 근거 · 2 주 근거 */
const X14_CV=[[1,0,1,0,1,0],[2,2,0,0,1,0],[1,0,2,1,0,0],[0,0,1,2,1,0],[1,2,0,0,1,1],[0,0,1,0,0,1]];
const X14_AD=[['공모전에서 맡은 부분은요?',[0,0,0,1,2,0]],['처음 쓰는 도구로 끝낸 일은요?',[0,1,0,0,0,2]],['다른 의견과 결론을 낸 적은요?',[0,0,1,2,0,0]]];
let X14_ADD=false;
function X14_mxbody(){
  const rows=QS.map((q,i)=>[`Q${i+1}`,q,X14_CV[i],0]).concat(X14_ADD?X14_AD.map((a,i)=>[`+${i+1}`,a[0],a[1],1]):[]);
  const main=c=>rows.filter(r=>r[2][c]===2).length,any=c=>rows.filter(r=>r[2][c]>0).length;
  const lab=['','곁 근거','주 근거'];
  const body=rows.map((r,ri)=>`<div class="x14-mr${r[3]?' add':''}"><div class="x14-qn"><b>${r[0]}</b><span>${r[1]}</span>${r[3]?'<em>2차</em>':''}</div>${r[2].map((v,c)=>`<i class="x14-c v${v} hv" data-c="${c}" style="transition-delay:${(ri*6+c)*22}ms"${T(`<b>${v?lab[v]:'다루지 않아요'}</b>${r[0]} ${r[1]} · ${X14_CN[c]}`)} data-d="j2:${c}"></i>`).join('')}<span class="x14-ct">${r[2].filter(v=>v).length}개</span></div>`).join('');
  const foot=`<div class="x14-mr f"><span>주 근거</span>${X14_CN.map((c,i)=>`<span class="${main(i)?'':'ck'}">${main(i)?main(i):'0'}</span>`).join('')}<span></span></div>`;
  return `<div class="x14-mr h"><span>질문</span>${X14_CN.map(c=>`<span${T(`<b>${c}</b>`)}>${c.slice(0,2)}</span>`).join('')}<span></span></div>${body}${foot}`;
}
function X14_j2(){
  return `<section class="pn" data-p="j2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>질문이 다룬 역량</h3><div class="r"><div class="tg x14-at"><button class="${X14_ADD?'':'on'}" data-a="0">영상 6개</button><button class="${X14_ADD?'on':''}" data-a="1">2차 질문 더하기</button></div></div></div>
   <div class="x14-mx" id="x14m">${X14_mxbody()}</div>
   <div style="display:flex;gap:1em;margin-top:.6em"><span class="lgd" style="margin:0"><i class="x14-lgk" style="background:#1f5eff"></i>주 근거</span><span class="lgd" style="margin:0"><i class="x14-lgk" style="background:#b9cdf9"></i>곁 근거</span><span class="lgd" style="margin:0"><i class="x14-lgk" style="box-shadow:inset 0 0 0 1px #dbe3f2"></i>다루지 않아요</span></div>
  </section>`;
}

/* ── j3 오차 막대 점 ── [점수, 아래, 위, 근거 수] */
const X14_CI=[[82,78,86,9],[76,71,81,7],[73,67,79,6],[64,55,73,3],[71,64,78,4],[72,63,81,3]];
const X14_WD=15;
const X14_SRC=[['역검 문항',84],['Q1 자기소개',78],['Q2 오류 경험',88],['Q3 설득',83],['Q5 실패',81],['게임 과제',80],['역검 문항',85],['Q2 꼬리 질문',82],['이력서',77]];
const X14_EV=[X14_SRC,
 [['역검 문항',74],['Q2 오류 경험',82],['Q5 실패',74],['게임 과제',78],['역검 문항',75],['Q2 꼬리 질문',79],['이력서',70]],
 [['역검 문항',71],['Q1 자기소개',72],['Q3 설득',80],['Q4 협업 갈등',63],['Q6 지원 동기',74],['역검 문항',78]],
 [['역검 문항',68],['Q3 설득',70],['Q4 협업 갈등',55]],
 [['역검 문항',70],['Q1 자기소개',70],['Q2 오류 경험',74],['Q5 실패',68]],
 [['역검 문항',71],['Q5 실패',70],['Q6 지원 동기',76]]];
const X14_X=v=>(v-50)/50*100;
function X14_j3(){
  const rows=X14_CI.map((c,i)=>{const ck=c[2]-c[1]>=X14_WD;
    return `<div class="x14-er hv${ck?' ck':''}" data-d="j3:${i}"${T(`<b>${c[0]}</b>${X14_CN[i]} · ${c[1]}~${c[2]} · 근거 ${c[3]}개`)}>
     <div class="x14-en"><b>${X14_CN[i]}</b><small>근거 ${c[3]}개</small></div>
     <div class="x14-et">${[60,70,80,90].map(v=>v===REQ?'':`<i class="gl" style="left:${X14_X(v)}%"></i>`).join('')}<i class="rq" style="left:${X14_X(REQ)}%"></i>
      <i class="iv" style="left:${X14_X(c[1])}%;width:${X14_X(c[2])-X14_X(c[1])}%;transition-delay:${i*.08}s"></i><i class="dt" style="left:${X14_X(c[0])}%;transition-delay:${i*.08}s"></i></div>
     ${ck?`<span class="x14-eb ck">근거가 적어요</span>`:`<span class="x14-eb">±${(c[2]-c[1])/2}</span>`}</div>`}).join('');
  return `<section class="pn" data-p="j3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>점수의 흔들림</h3><div class="r"><span class="lgd"><i class="x14-k2"></i>점수</span><span class="lgd"><i class="x14-k1"></i>확신 구간</span></div></div>
   <div class="x14-ew">${rows}<div class="x14-ex"><span></span><div>${[50,60,70,80,90,100].map(v=>`<em class="${v===REQ?'rq':''}" style="left:${X14_X(v)}%">${v}</em>`).join('')}</div><span></span></div></div>
  </section>`;
}

/* ── j4 공출현 네트워크 ── [말, x, y, 횟수, 역량, 이름표 자리] */
const X14_NK=[['데이터',170,100,21,0,'in'],['검증',96,62,9,0,'l'],['실험',252,52,12,1,'t'],['대시보드',50,122,6,0,'l'],['시간대',98,176,4,1,'b'],['근거 표',168,30,5,2,'l'],
 ['설득',236,118,5,2,'r'],['팀',290,150,7,3,'r'],['정의',204,190,5,3,'l'],['혼자',300,206,3,3,'r'],['표본',316,36,4,1,'b'],['문화',34,196,3,5,'r']];
const X14_LK=[[0,1,6],[0,2,5],[0,3,4],[3,4,3],[1,4,3],[2,10,3],[2,5,2],[5,6,3],[0,6,2],[6,7,2],[7,8,3],[8,9,2],[9,7,2],[0,8,2],[0,11,2],[1,2,2]];
const X14_nr=f=>4+Math.sqrt(f)*2.2;
function X14_net(sel,big){
  const N=X14_NK,on=i=>sel===-1||sel===undefined?false:(i===sel||X14_LK.some(l=>(l[0]===sel&&l[1]===i)||(l[1]===sel&&l[0]===i)));
  const lk=X14_LK.map((l,i)=>{const a=N[l[0]],b=N[l[1]],o=sel>=0&&(l[0]===sel||l[1]===sel);
    return `<line class="x14-lk${o?' on':''}" data-l="${l[0]} ${l[1]}" pathLength="1" stroke-dasharray="1" style="transition-delay:${i*.05}s" x1="${a[1]}" y1="${a[2]}" x2="${b[1]}" y2="${b[2]}" stroke="${o?'#1f5eff':'#9db8f7'}" stroke-opacity="${o?1:.75}" stroke-width="${(.5+l[2]*.2).toFixed(2)}"/>`}).join('');
  const nd=N.map((n,i)=>{const r=X14_nr(n[3]),c=X14_CC[n[4]],o=on(i);
    const [lx,ly,an]=n[5]==='l'?[n[1]-r-4,n[2]+3,'end']:n[5]==='r'?[n[1]+r+4,n[2]+3,'start']:n[5]==='t'?[n[1],n[2]-r-4,'middle']:n[5]==='b'?[n[1],n[2]+r+9,'middle']:[n[1],n[2]+3,'middle'];
    const deg=X14_LK.filter(l=>l[0]===i||l[1]===i).length;
    return `<g class="x14-nd${big?'':' hv'}${o?' on':''}" data-n="${i}"${big?'':T(`<b>${n[3]}번</b>${n[0]} · ${X14_CN[n[4]]} · 같이 나온 말 ${deg}개`)+` data-d="j4:${i}"`}>
     <circle cx="${n[1]}" cy="${n[2]}" r="${r.toFixed(1)}" style="fill:${n[5]==='in'?c:`color-mix(in srgb,${c} 16%,#fff)`};transition-delay:${i*.05}s" stroke="${c}" stroke-width=".9"/>
     <text x="${lx}" y="${ly}" text-anchor="${an}" font-size="${n[5]==='in'?8:8.5}" font-weight="650" fill="${n[5]==='in'?'#fff':'#16213a'}">${n[0]}</text></g>`}).join('');
  return `<svg viewBox="0 0 340 226">${lk}${nd}</svg>`;
}
function X14_j4(){
  const used=[...new Set(X14_NK.map(n=>n[4]))].sort();
  return `<section class="pn" data-p="j4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>같이 나온 말</h3><div class="r"><span class="flt">답변 6개 · 말 ${X14_NK.length}개</span></div></div>
   <div class="x14-nw" id="x14n">${X14_net(-1,false)}</div>
   <div class="x14-cl">${used.map(c=>`<span class="lgd"><i style="background:${X14_CC[c]}"></i>${X14_CN[c]}</span>`).join('')}</div>
  </section>`;
}

/* ── j5 스파크라인 표 ── 문항별 근거 점수(없으면 null) */
const X14_SL=[[76,88,83,null,81,null],[null,82,null,null,74,null],[72,null,80,63,null,74],[null,null,70,58,null,null],[70,74,null,72,68,null],[null,null,null,null,70,74]];
const X14_Y=v=>(1-(v-52)/40)*100,X14_SX=i=>(i+.5)/6*100;
function X14_note(i){const s=X14_SL[i],k=s.map((v,q)=>[v,q]).filter(x=>x[0]!==null);
  if(k.length<3)return [`근거 문항 ${k.length}개뿐이에요`,1];
  const mn=k.reduce((a,b)=>b[0]<a[0]?b:a),mx=k.reduce((a,b)=>b[0]>a[0]?b:a);
  if(mn[0]<REQ)return [`Q${mn[1]+1}에서 ${mn[0]}로 내려가요`,1];
  return [`Q${mx[1]+1}에서 가장 높아요`,0];}
function X14_spark(i){
  const s=X14_SL[i],pts=s.map((v,q)=>v===null?null:[X14_SX(q)*3,X14_Y(v)*.4]);let solid='',dash='';
  for(let q=0;q<6;q++){if(!pts[q])continue;let n=q+1;while(n<6&&!pts[n])n++;if(n>=6)break;
    const seg=`M${pts[q][0]} ${pts[q][1]}L${pts[n][0]} ${pts[n][1]}`;if(n===q+1)solid+=seg;else dash+=seg}
  return `<svg viewBox="0 0 300 40" preserveAspectRatio="none"><line x1="0" y1="${X14_Y(REQ)*.4}" x2="300" y2="${X14_Y(REQ)*.4}" stroke="#7ea3f5" stroke-opacity=".6" stroke-width=".8" stroke-dasharray="3 3"/>
   ${dash?`<path d="${dash}" fill="none" stroke="#c9d3e6" stroke-width="1" stroke-dasharray="2 3"/>`:''}${solid?`<path class="ln" pathLength="1" stroke-dasharray="1" d="${solid}" fill="none" stroke="#1f5eff" stroke-width="1.3"/>`:''}</svg>
   ${s.map((v,q)=>v===null?`<i class="na" style="left:${X14_SX(q)}%;top:${X14_Y(REQ)}%"></i>`:`<i class="hv${v<REQ?' lo':''}" style="left:${X14_SX(q)}%;top:${X14_Y(v)}%;transition-delay:${q*.08}s"${T(`<b>${v}</b>${X14_CN[i]} · Q${q+1} ${QS[q]}`)} data-d="j5:${i}"></i>`).join('')}`;
}
function X14_j5(){
  const rows=FLW.map((f,i)=>{const [nt,ck]=X14_note(i),n=X14_SL[i].filter(v=>v!==null).length;
    return `<div class="x14-sr hv${ck?' ck':''}" data-d="j5:${i}"${T(`<b>${f[1]}</b>${f[0]} · 근거 문항 ${n}개 · ${nt}`)}>
     <div class="x14-sn"><i style="background:${X14_CC[i]}"></i><b>${f[0]}</b></div><div class="x14-sv">${f[1]}<small>평균 ${f[2]}</small></div>
     <div class="x14-sp">${X14_spark(i)}</div><span class="x14-sc"><b>${n}</b> / 6문항</span><span class="x14-tg${ck?' ck':''}">${nt}</span></div>`}).join('');
  return `<section class="pn wide" data-p="j5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>문항마다 드러난 역량</h3><div class="r"><span class="lgd"><i style="background:#1f5eff"></i>근거 점수</span><span class="lgd"><i style="background:#fff;box-shadow:inset 0 0 0 1px #c9d3e6"></i>근거 없음</span><span class="lgd"><i class="k3" style="border-left-color:#7ea3f5"></i>요구 ${REQ}</span><span class="flt" style="margin-left:.6em">영상 답변 6개</span></div></div>
   <div class="x14-st"><div class="x14-sr h"><span>역량</span><span>점수</span><div class="x14-qh">${QS.map((q,i)=>`<em style="left:${X14_SX(i)}%">Q${i+1}</em>`).join('')}</div><span>근거 문항</span><span>흐름</span></div>${rows}</div>
  </section>`;
}

/* ── 상세 ── */
Object.assign(D,{
 j1:k=>{const [i,j]=k.split('-').map(Number),r=X14_R[i][j];
  return {t:'같이 움직이는 역량',s:`${X14_CN[i]} · ${X14_CN[j]} · 상관 ${X14_rr(r)}`,
   h:pipe(['지원자 48명 × 역량 6개',['같은 공고']],['두 역량씩 함께 오르내리는 정도',[`${X14_rr(X14_MIN)} 이상만 띠로`,'띠 두께 = 상관']],[`${X14_CN[i]} · ${X14_CN[j]} ${X14_rr(r)}`,[r>=.5?'한쪽이 높으면 다른 쪽도 높은 편이에요':'느슨하게 이어져요']])
    +tbl(['짝',`${X14_CN[i]}와 상관`,'r'],[0,1,2,3,4,5].filter(x=>x!==i).map(x=>[`${X14_CN[i]} · ${X14_CN[x]}`,X14_R[i][x],X14_rr(X14_R[i][x]),x===j]),1)}},
 j2:k=>{const c=+k,rows=QS.map((q,i)=>[`Q${i+1} ${q}`,X14_CV[i][c]]).concat(X14_AD.map(a=>[`2차 · ${a[0]}`,a[1][c]]));
  return {t:'질문이 다룬 역량',s:`${X14_CN[c]} · 주 근거 ${X14_CV.filter(r=>r[c]===2).length}개 · 곁 근거 ${X14_CV.filter(r=>r[c]===1).length}개`,
   h:pipe(['영상 질문 6개',['역량 6개']],['질문마다 근거가 나온 역량 표시',['주 근거 · 곁 근거 · 없음']],['실행력 · 적응은 주 근거가 없어요',['2차 질문 3개로 채워요']])
    +tbl(['질문',`${X14_CN[c]} 근거`,'단계'],rows.map(r=>[r[0],r[1],['없음','곁','주'][r[1]],r[1]===2]),2)}},
 j3:k=>{const i=+k,c=X14_CI[i];
  return {t:'점수의 흔들림',s:`${X14_CN[i]} ${c[0]} · ${c[1]}~${c[2]} · 근거 ${c[3]}개`,
   h:pipe(['근거 조각 32개',['역검 문항 · 영상 답변 · 과제']],['근거 점수의 퍼짐으로 확신 구간 구하기',['근거가 적을수록 넓어요']],['협업 · 적응 구간이 넓어요',['2차에서 더 물어봐요']])
    +tbl(['역량','확신 구간 폭','점'],X14_CI.map((x,j)=>[`${X14_CN[j]} <small style="color:var(--g3);font-weight:600">· ${x[1]}~${x[2]}</small>`,x[2]-x[1],x[2]-x[1],j===i]),20)}},
 j4:k=>{const i=+k,n=X14_NK[i],nb=X14_LK.filter(l=>l[0]===i||l[1]===i);
  return {t:'같이 나온 말',s:`${n[0]} · ${n[3]}번 · ${X14_CN[n[4]]}`,
   h:pipe(['영상 답변 6개 전사',['핵심 말 12개']],['같은 답변에 함께 나오면 선으로',['선 굵기 = 함께 나온 횟수']],[`${n[0]}와 이어진 말 ${nb.length}개`,nb.slice(0,3).map(l=>X14_NK[l[0]===i?l[1]:l[0]][0])])
    +tbl(['함께 나온 말','횟수','번'],nb.map(l=>{const o=X14_NK[l[0]===i?l[1]:l[0]];return [o[0],l[2],l[2],false]}),6)}},
 j5:k=>{const i=+k,s=X14_SL[i];
  return {t:'문항마다 드러난 역량',s:`${X14_CN[i]} ${FLW[i][1]} · ${X14_note(i)[0]}`,
   h:pipe(['영상 답변 6개',['문항별 근거 점수']],['역량마다 문항 순서로 잇기',['근거 없는 문항은 비워 둬요']],[X14_note(i)[0],[`근거 문항 ${s.filter(v=>v!==null).length}개`]])
    +tbl(['문항',`${X14_CN[i]} 근거 점수`,'점'],s.map((v,q)=>[`Q${q+1} ${QS[q]}`,v||0,v===null?'—':v,false]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
const X14_rnd=s=>()=>(s=(s*9301+49297)%233280)/233280;
Object.assign(VZ,{
 j1:k=>{const [i,j]=k.split('-').map(Number),r=X14_R[i][j],rd=X14_rnd(7+i*13+j),gz=()=>{const u=Math.max(1e-6,rd()),v=rd();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};
  const W=520,H=300,L=46,B=262,sx=v=>L+(v-45)/55*(W-L-16),sy=v=>B-(v-45)/55*(B-16),cl=v=>Math.max(46,Math.min(99,v));
  const pts=Array.from({length:47},()=>{const z1=gz(),z2=gz();return [cl(FLW[i][2]+z1*7),cl(FLW[j][2]+(r*z1+Math.sqrt(1-r*r)*z2)*7)]});
  const tk=[50,60,70,80,90,100].map(v=>`<line x1="${sx(v)}" y1="${B}" x2="${sx(v)}" y2="${B+4}" stroke="#858c96" stroke-width="1"/><text x="${sx(v)}" y="${B+16}" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${v}</text><line x1="${L-4}" y1="${sy(v)}" x2="${L}" y2="${sy(v)}" stroke="#858c96" stroke-width="1"/><text x="${L-8}" y="${sy(v)+3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const me=[FLW[i][1],FLW[j][1]];
  return `<div class="vz"><h4>${X14_CN[i]} × ${X14_CN[j]} · 48명<small>상관 ${X14_rr(r)}</small></h4><div class="x14-vw"><svg viewBox="0 0 ${W} ${H}">
   <line x1="${L}" y1="${B}" x2="${W-16}" y2="${B}" stroke="#858c96" stroke-width="1"/><line x1="${L}" y1="16" x2="${L}" y2="${B}" stroke="#858c96" stroke-width="1"/>
   <line x1="${sx(REQ)}" y1="16" x2="${sx(REQ)}" y2="${B}" stroke="#7ea3f5" stroke-dasharray="3 3" stroke-width="1"/><line x1="${L}" y1="${sy(REQ)}" x2="${W-16}" y2="${sy(REQ)}" stroke="#7ea3f5" stroke-dasharray="3 3" stroke-width="1"/>
   ${tk}<text x="${W-16}" y="${B-8}" text-anchor="end" font-size="11" font-weight="700" fill="#16213a">${X14_CN[i]} →</text><text x="${L+8}" y="26" font-size="11" font-weight="700" fill="#16213a">↑ ${X14_CN[j]}</text>
   ${pts.map((p,n)=>`<circle class="pt" style="animation-delay:${n*12}ms" cx="${sx(p[0]).toFixed(1)}" cy="${sy(p[1]).toFixed(1)}" r="4.2" fill="#9db8f7" fill-opacity=".8"/>`).join('')}
   <circle class="pt" cx="${sx(me[0])}" cy="${sy(me[1])}" r="6.5" fill="#16213a" stroke="#fff" stroke-width="1.5"/><text x="${sx(me[0])+10}" y="${sy(me[1])-8}" font-size="11" font-weight="700" fill="#16213a">윤태오 ${me[0]} · ${me[1]}</text></svg></div></div>`},
 j2:k=>{const c=+k,rows=QS.map((q,i)=>[`Q${i+1} ${q}`,X14_CV[i][c],0]).concat(X14_AD.map(a=>[`2차 · ${a[0]}`,a[1][c],1]));
  return `<div class="vz"><h4>${X14_CN[c]}을 다룬 질문<small>영상 6개 + 2차 3개</small></h4><div class="x14-vl">${rows.map((r,i)=>`<div class="${r[1]===2?'on':''}"><span>${r[0]}</span><div class="t"><i style="width:${r[1]*50}%;background:${r[2]?'#0f2a66':'#1f5eff'};animation-delay:${i*60}ms"></i></div><b>${['없음','곁','주'][r[1]]}</b></div>`).join('')}</div></div>`},
 j3:k=>{const i=+k,c=X14_CI[i],ev=X14_EV[i],W=520,L=20,sx=v=>L+(v-50)/50*(W-2*L);
  const dots=ev.map((e,n)=>`<g class="pt" style="animation-delay:${n*70}ms"><circle cx="${sx(e[1])}" cy="${40+n*16}" r="4.5" fill="${e[1]<REQ?'#5b5bd6':'#7ea3f5'}"/><text x="${sx(e[1])+9}" y="${44+n*16}" font-size="10" font-weight="600" fill="#50575f">${e[0]} · ${e[1]}</text></g>`).join('');
  const H=60+ev.length*16;
  return `<div class="vz"><h4>${X14_CN[i]} · 근거 ${c[3]}개<small>${c[0]}점 · 구간 ${c[1]}~${c[2]}</small></h4><div class="x14-vw"><svg viewBox="0 0 ${W} ${H+24}">
   <rect x="${sx(c[1])}" y="22" width="${sx(c[2])-sx(c[1])}" height="${H-22}" rx="6" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.25)" stroke-width="1"/>
   <line x1="${sx(c[0])}" y1="16" x2="${sx(c[0])}" y2="${H}" stroke="#1f5eff" stroke-width="1.5"/><text x="${sx(c[0])}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#1f5eff">${c[0]}</text>
   <line x1="${sx(REQ)}" y1="22" x2="${sx(REQ)}" y2="${H}" stroke="#7ea3f5" stroke-dasharray="3 3" stroke-width="1"/>
   ${dots}<line x1="${L}" y1="${H+4}" x2="${W-L}" y2="${H+4}" stroke="#858c96" stroke-width="1"/>${[50,60,70,80,90,100].map(v=>`<text x="${sx(v)}" y="${H+20}" text-anchor="middle" font-size="10" font-weight="600" fill="${v===REQ?'#1f5eff':'#adb4bc'}">${v}</text>`).join('')}</svg></div></div>`},
 j4:k=>`<div class="vz"><h4>${X14_NK[+k][0]}와 함께 나온 말<small>${X14_LK.filter(l=>l[0]===+k||l[1]===+k).length}개</small></h4><div class="x14-vw">${X14_net(+k,true)}</div></div>`,
 j5:k=>{const i=+k,W=520,H=240,L=40,B=200,sx=q=>L+(q+.5)/6*(W-L-10),sy=v=>B-(v-50)/45*(B-20);
  const line=(s,c,w,op)=>{let d='';s.forEach((v,q)=>{if(v===null)return;d+=(d&&s[q-1]!==null&&q>0?'L':'M')+sx(q)+' '+sy(v)});return `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${op}"/>`};
  const others=X14_SL.map((s,j)=>j===i?'':line(s,'#9db8f7',1,.5)).join('');
  const s=X14_SL[i];
  return `<div class="vz"><h4>${X14_CN[i]} · 문항별 근거 점수<small>다른 역량은 옅게</small></h4><div class="x14-vw"><svg viewBox="0 0 ${W} ${H}">
   ${[60,70,80,90].map(v=>`<line x1="${L}" y1="${sy(v)}" x2="${W-10}" y2="${sy(v)}" stroke="${v===REQ?'#7ea3f5':'#edf1f8'}" stroke-width="1" ${v===REQ?'stroke-dasharray="3 3"':''}/><text x="${L-8}" y="${sy(v)+3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}
   ${others}${line(s,'#1f5eff',2,1)}
   ${s.map((v,q)=>v===null?`<circle cx="${sx(q)}" cy="${sy(REQ)}" r="3" fill="#fff" stroke="#c9d3e6"/>`:`<g class="pt" style="animation-delay:${q*80}ms"><circle cx="${sx(q)}" cy="${sy(v)}" r="5.5" fill="${v<REQ?'#5b5bd6':'#1f5eff'}" stroke="#fff" stroke-width="1.5"/><text x="${sx(q)}" y="${sy(v)-11}" text-anchor="middle" font-size="11" font-weight="700" fill="#16213a">${v}</text></g>`).join('')}
   ${QS.map((q,n)=>`<text x="${sx(n)}" y="${B+18}" text-anchor="middle" font-size="10.5" font-weight="650" fill="#16213a">Q${n+1}</text><text x="${sx(n)}" y="${B+32}" text-anchor="middle" font-size="9.5" font-weight="500" fill="#858c96">${q}</text>`).join('')}</svg></div></div>`}
});

/* ── 머리 아이콘 글리프 ── */
Object.assign(PIC,{
 j1:'<circle cx="12" cy="12" r="8.5" stroke-opacity=".4"/><path d="M6 6c3 3 6 9 12 9M18 6c-3 4-6 9-9 12"/><circle cx="6" cy="6" r="1.4" fill="currentColor"/>',
 j2:'<rect x="4" y="4" width="16" height="16" rx="2" stroke-opacity=".4"/><rect x="6.5" y="6.5" width="4" height="4" rx=".8" fill="currentColor"/><rect x="13.5" y="13.5" width="4" height="4" rx=".8"/><rect x="13.5" y="6.5" width="4" height="4" rx=".8"/>',
 j3:'<path d="M5 7h9M9 12h11M4 17h8"/><path d="M5 5.5v3M14 5.5v3M9 10.5v3M20 10.5v3M4 15.5v3M12 15.5v3" stroke-opacity=".4"/><circle cx="14.5" cy="12" r="1.8" fill="currentColor"/>',
 j4:'<path d="M7 7l5 5 6-4M12 12l-4 6M12 12l6 6" stroke-opacity=".4"/><circle cx="12" cy="12" r="2.4" fill="currentColor"/><circle cx="7" cy="7" r="1.7"/><circle cx="18" cy="8" r="1.7"/><circle cx="8" cy="18" r="1.7"/><circle cx="18" cy="18" r="1.7"/>',
 j5:'<path d="M4 7h4M4 12h4M4 17h4" stroke-opacity=".4"/><path d="M11 8l3-2 3 2 3-3M11 13l3 1 3-2 3 1M11 18l3-1 3 1 3-2"/><circle cx="20" cy="5" r="1.3" fill="currentColor"/>'
});

addIdea({no:'14',id:'s14',name:'역량과 질문 연결 · 무엇으로 무엇을 봤나',isNew:true,
  desc:'역량끼리 얽힌 정도, 질문이 다룬 역량과 빈 칸, 점수의 확신 구간, 답변 속 말의 연결, 문항마다 드러난 흐름을 봐요',
  from:[['코드 다이어그램','같이 움직이는 역량'],['커버리지 매트릭스','질문이 다룬 역량'],['오차 막대 점','점수의 흔들림'],['공출현 네트워크','같이 나온 말'],['스파크라인 표','문항마다 드러난 역량']],
  body:()=>`<div class="stage">${X14_j1()}${X14_j2()}${X14_j3()}${X14_j4()}${X14_j5()}</div>`,
  init:sec=>{
    sec.addEventListener('click',e=>{const b=e.target.closest('.x14-at button');if(!b)return;
      X14_ADD=b.dataset.a==='1';$$('.x14-at button',sec).forEach(x=>x.classList.toggle('on',x===b));$('#x14m',sec).innerHTML=X14_mxbody()});
    sec.addEventListener('mouseover',e=>{
      // 코드: 바깥 역량 조각을 가리키면 그 역량의 띠만 남겨요
      const cd=$('#x14c',sec),s=e.target.closest('#x14c .x14-sgm');cd.classList.toggle('sel',!!s);
      $$('.x14-rb',cd).forEach(g=>g.classList.toggle('on',!!s&&g.dataset.c.split(' ').includes(s.dataset.s)));
      // 네트워크: 말을 가리키면 이웃만 남겨요
      const nw=$('#x14n',sec),n=e.target.closest('#x14n .x14-nd');nw.classList.toggle('sel',!!n);const ni=n?n.dataset.n:null;
      $$('.x14-lk',nw).forEach(l=>l.classList.toggle('on',!!n&&l.dataset.l.split(' ').includes(ni)));
      $$('.x14-nd',nw).forEach(g=>g.classList.toggle('on',!!n&&(g.dataset.n===ni||X14_LK.some(l=>(String(l[0])===ni&&String(l[1])===g.dataset.n)||(String(l[1])===ni&&String(l[0])===g.dataset.n)))));
      // 매트릭스: 칸을 가리키면 같은 역량 열만 남겨요
      const mx=$('#x14m',sec),c=e.target.closest('#x14m .x14-c');mx.classList.toggle('cs',!!c);$$('.x14-c',mx).forEach(x=>x.classList.toggle('hot',!!c&&x.dataset.c===c.dataset.c));
    });
  }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 j1:{q:'어떤 역량끼리 함께 오르내려요?',r:[['area','바깥 조각: 역량 하나. 아래 숫자는 윤태오 점수'],['band','띠: 48명에서 두 역량이 함께 움직이는 정도. 두꺼울수록 강해요'],['band','진한 띠: 상관 .50 이상']],f:'가장 두꺼운 띠(분석력 · 문제해결)',c:'상관은 48명 전체의 경향이에요. 한 역량이 다른 역량을 만든다는 뜻이 아니에요.'},
 j2:{q:'면접 질문이 여섯 역량을 빠짐없이 다뤘어요?',r:[['cell','진한 칸: 그 질문의 주 근거 역량'],['cell','옅은 칸: 곁 근거'],['cell','빈 칸(점): 다루지 않았어요'],['bar','아래 줄: 역량마다 주 근거 질문 수']],f:'아래 줄에서 0인 역량(실행력 · 적응)',c:'빈 칸은 그 역량이 낮다는 뜻이 아니라 질문이 없었다는 뜻이에요.'},
 j3:{q:'이 점수를 얼마나 믿을 수 있어요?',r:[['me','점: 윤태오 역량 점수'],['bar','가로 막대: 확신 구간. 짧을수록 점수가 단단해요'],['dash','점선: 요구 70'],['band','인디고 줄: 근거가 적어 구간이 넓은 역량']],f:'구간이 넓은 협업 · 적응',c:'구간이 넓다고 점수가 틀린 건 아니에요. 근거를 더 모으면 좁아져요.'},
 j4:{q:'답변 속 어떤 말들이 같이 나와요?',r:[['dot','원: 답변에 나온 말. 클수록 자주 말했어요'],['dot','원 색: 그 말이 가장 많이 근거가 된 역량'],['line','선: 같은 답변에 함께 나온 말. 굵을수록 자주']],f:'가운데 데이터와 이어진 말',c:'선은 함께 나왔다는 뜻일 뿐 인과가 아니에요.'},
 j5:{q:'답변을 거치며 역량마다 어떻게 드러났어요?',r:[['line','선: 문항 순서대로 이은 근거 점수'],['dot','파란 점: 그 문항의 근거 점수. 인디고는 요구 70 아래'],['dot','빈 점: 그 문항에는 근거가 없어요'],['dash','점선: 요구 70']],f:'오른쪽 흐름 칩이 인디고인 줄',c:'빈 점은 낮은 점수가 아니라 근거가 없다는 뜻이에요.'}
});

/* ── 데이터 해석 ── */
Object.entries({
 j1:{t:['48명에서 가장 함께 움직이는 짝은 <b>분석력 · 문제해결(.68)</b>이에요.','<b>소통 · 협업(.61)</b>도 함께 오르내려요. 한쪽이 높은 사람은 다른 쪽도 높은 편이에요.','윤태오는 소통 73인데 협업은 <b>64</b>라, 보통 함께 가는 두 역량이 벌어져 있어요.'],n:'2차에서 소통은 잘되는데 협업이 어긋난 장면이 있었는지 물어봐요.'},
 j2:{t:['영상 질문 6개 중 <b>실행력과 적응을 주로 다룬 질문은 0개</b>예요.','분석력·소통·협업도 주 근거 질문이 1개뿐이에요. 문제해결만 2개예요.','2차 질문 3개를 더하면 여섯 역량 모두 주 근거가 1개 이상 생겨요.'],n:'2차 질문에 “공모전에서 맡은 부분”과 “처음 쓰는 도구로 끝낸 일”을 꼭 넣어요.'},
 j3:{t:['가장 단단한 점수는 <b>분석력 82점(78~86)</b>이에요. 근거가 9개예요.','<b>협업 64점</b>과 <b>적응 72점</b>은 근거가 3개뿐이라 구간이 18점으로 넓어요.','협업은 55~73점 사이라 요구 70을 넘을 수도, 한참 아래일 수도 있어요.'],n:'협업과 적응은 2차에서 사례를 하나씩 더 들어 근거를 채워요.'},
 j4:{t:['가운데 말은 <b>“데이터” 21번</b>이에요. 검증·실험·대시보드 등 6개 말과 이어져요.','“데이터 · 검증”이 함께 나온 횟수가 <b>6번</b>으로 가장 많아요.','<b>“혼자”</b>는 팀 · 정의와만 이어져, 협업 장면에서만 나온 말이에요.'],n:'2차에서 “혼자”와 “팀”이 함께 나온 장면을 구체적으로 물어봐요.'},
 j5:{t:['분석력은 <b>Q2에서 88점</b>으로 가장 높게 드러났어요.','협업은 Q3 70점에서 <b>Q4 58점</b>으로 내려가고, 소통도 Q4에서 63점이에요.','문제해결과 적응은 근거 문항이 <b>2개뿐</b>이에요.'],n:'Q4 협업 갈등 답변을 다시 보고, 2차에서는 문제해결 · 적응 질문을 더해요.'}
}).forEach(([k,v])=>Object.assign(window.GUIDE[k],v));
