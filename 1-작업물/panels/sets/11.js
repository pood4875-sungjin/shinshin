/* ══ 11 채용 흐름과 시간 ══
   f1 생키 다이어그램 · f2 캘린더 히트맵 · f3 스트림그래프 · f4 24시간 방사형 막대 · f5 마일스톤 타임라인 */
addCSS(`
@keyframes x11pop{from{transform:scale(0);opacity:0}}
@keyframes x11up{from{transform:translateY(.6em);opacity:0}}
@keyframes x11w{from{width:0}}
@keyframes x11h{from{transform:scaleY(0)}}
.x11-sv{flex:1;display:flex;align-items:center;margin-top:.6em;min-height:0}
.x11-sv svg{display:block;width:100%;height:auto;overflow:visible;font-family:Pretendard,sans-serif}
.x11-lg{display:flex;flex-wrap:wrap;gap:.25em 1em;margin-top:.55em}
.x11-lg span{display:inline-flex;align-items:center;gap:.4em;font-size:.6em;color:var(--g1);font-weight:500;white-space:nowrap}
.x11-lg i{width:.8em;height:.8em;border-radius:.22em}
.x11-lg i.me{width:.7em;height:.7em;border-radius:50%;background:#16213a}
/* 등장: 왼쪽에서 오른쪽으로 펼치기 */
.x11-cr{transform-box:fill-box;transform-origin:left center;transition:transform 1.5s var(--e)}
.pn:not(.in) .x11-cr{transform:scaleX(0)}
.x11-fd{transition:opacity .6s 1.1s}
.pn:not(.in) .x11-fd{opacity:0}

/* f1 생키 */
.x11-rb path{transition:fill-opacity .25s}
.x11-rb:hover path{fill-opacity:.62}

/* f2 캘린더 */
.x11-cal{flex:1;display:grid;grid-template-columns:repeat(7,1fr) 4.6em;grid-template-rows:auto repeat(5,1fr);gap:.32em;margin-top:.8em;min-height:15em}
.x11-wh{align-self:end;text-align:center;font-size:.58em;font-weight:600;color:var(--g2);padding-bottom:.1em}
.x11-wh.we{color:var(--g3)}
.x11-cd{position:relative;border-radius:.45em;background:var(--c);min-height:2.6em}
.x11-cd.x{background:none;pointer-events:none}
.x11-cd.fu{background:none;box-shadow:inset 0 0 0 1px #dbe6ff}
.x11-cd.td{box-shadow:inset 0 0 0 1px #1f5eff}
.x11-cd small{position:absolute;left:.55em;top:.4em;font-size:.56em;font-weight:600;color:var(--g2)}
.x11-cd.dk small,.x11-cd.dk b{color:#fff}
.x11-cd b{position:absolute;right:.5em;bottom:.35em;font-size:.78em;font-weight:650;color:#16213a;font-variant-numeric:tabular-nums}
.x11-cd em{position:absolute;right:.5em;bottom:.45em;font-style:normal;font-size:.54em;font-weight:650;color:#1f5eff;white-space:nowrap}
.x11-cd.dl em{color:#5b5bd6}
.x11-cd i.me{position:absolute;right:.55em;top:.5em;width:.5em;height:.5em;border-radius:50%;background:#16213a;box-shadow:0 0 0 .14em #fff}
.pn:not(.in) .x11-cd{opacity:0}
.pn.in .x11-cd{animation:x11pop .5s var(--sp) backwards;animation-delay:var(--dl)}
.x11-wk{display:flex;align-items:center;gap:.45em;padding-left:.35em}
.x11-wk i{display:block;height:.42em;border-radius:99px;background:#7ea3f5;transition:width 1s var(--e) .4s}
.pn:not(.in) .x11-wk i{width:0!important}
.x11-wk b{font-size:.62em;font-weight:650;color:#16213a;font-variant-numeric:tabular-nums}
.x11-sc{display:inline-flex;align-items:center;gap:.25em;font-size:.58em;color:var(--g2);font-weight:500}
.x11-sc i{width:.85em;height:.85em;border-radius:.2em}

/* f4 방사형 */
.x11-wg{transform-origin:150px 122px;transition:opacity .25s}
.pn:not(.in) .x11-wg{opacity:0}
.pn.in .x11-wg{animation:x11pop .7s var(--sp) backwards;animation-delay:var(--dl)}

/* f5 타임라인 */
.x11-tr rect.dn{transform-box:fill-box;transform-origin:left center;transition:transform 1.2s var(--e)}
.pn:not(.in) .x11-tr rect.dn{transform:scaleX(0)}
.x11-tr:hover rect.bg{fill:rgba(31,94,255,.05)}

/* ── 상세 창 큰 시각화 (rem) ── */
.x11-vf{display:flex;flex-direction:column;gap:.55rem}
.x11-vr{display:grid;grid-template-columns:8rem 1fr 7.5rem;align-items:center;gap:1rem;padding:.45rem .7rem;border-radius:.7rem}
.x11-vr.on{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x11-vr span{display:flex;align-items:center;gap:.5rem;font-size:.85rem;font-weight:650}
.x11-vr span i{width:.7rem;height:.7rem;border-radius:.2rem}
.x11-vr .t{position:relative;height:1.5rem}
.x11-vr .t i{position:absolute;left:0;top:0;bottom:0;border-radius:.3rem;animation:x11w .8s var(--e) backwards}
.x11-vr b{font-size:.8rem;font-weight:700;text-align:right;font-variant-numeric:tabular-nums;color:var(--g1)}
.x11-vk{display:flex;gap:1.2rem;justify-content:flex-end;font-size:.72rem;font-weight:600;color:var(--g2);margin-top:.6rem}
.x11-vk i{display:inline-block;width:.8rem;height:.8rem;border-radius:.2rem;margin-right:.35rem;vertical-align:-.1rem}
.x11-vb{display:flex;align-items:flex-end;gap:.3rem;height:11rem;padding:0 .2rem;border-bottom:1px solid #dbe6ff}
.x11-vb>div{position:relative;flex:1;height:100%;display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.x11-vb>div i{display:block;width:100%;border-radius:.3rem .3rem 0 0;background:#b8cbff;transform-origin:bottom;animation:x11h .6s var(--e) backwards}
.x11-vb>div.on i{background:#1f5eff}
.x11-vb>div.fu i{background:none;box-shadow:inset 0 0 0 1px #dbe6ff}
.x11-vb>div b{font-size:.72rem;font-weight:700;color:var(--g1);margin-bottom:.25rem}
.x11-vb>div.on b{color:#1f5eff}
.x11-vbl{display:flex;gap:.3rem;padding:0 .2rem;margin-top:.4rem}
.x11-vbl span{flex:1;text-align:center;font-size:.66rem;font-weight:650;color:var(--g3)}
.x11-vbl span.on{color:#16213a}
.x11-vsv svg{display:block;width:100%;height:auto;max-width:44rem;margin:0 auto;overflow:visible;font-family:Pretendard,sans-serif}
`);

/* ── 데이터 ── */
const X11_IMG=c=>`../sheet2/img/${c}.jpg`;
// 지원 경로: [이름, 역검 응시, 영상면접, 1차 면접]
const X11_SRC=[['채용 사이트',20,11,4],['학교 추천',10,7,3],['직원 추천',8,6,3],['회사 홈페이지',6,4,1],['재지원',4,2,1]];
const X11_SC=['#1f5eff','#0f2a66','#22a7f0','#5b5bd6','#7ea3f5'];
const X11_ME=2; // 윤태오는 직원 추천
const X11_DAY=ACT.map(a=>a.reduce((x,y)=>x+y,0)); // 12/1 ~ 12/21
const X11_TODAY=21, X11_MED=14, X11_DL=24;
const X11_WD=['월','화','수','목','금','토','일'];
const X11_wd=d=>X11_WD[d%7]; // 12/1은 화요일
const X11_LV=['#eef3ff','#dbe6ff','#b8cbff','#7ea3f5','#4f86ff','#1f5eff','#0f2a66'];
// 주별 지원 출처 (지원서 낸 주)
const X11_WK=['11/9','11/16','11/23','11/30','12/7','12/14'];
const X11_ST=[[2,3,5,4,4,2],[0,1,2,4,2,1],[1,1,1,2,2,1],[1,2,1,1,1,0],[0,0,1,1,1,1]];
const X11_MEW=4; // 윤태오 지원 주 12/7
// 24시간 응시 시각 (ACT 시간대 합과 같아요)
const X11_HR=(()=>{const h=Array(24).fill(0);[[8,1],[9,3],[10,4],[11,2],[12,5],[13,4],[14,2],[15,2],[16,1],[17,2],[18,2],[19,4],[20,6],[21,4],[22,3],[23,2],[0,1]].forEach(([a,b])=>h[a]=b);return h})();
const X11_SLT=[[8,11],[12,13],[14,17],[18,21],[22,1]];
const X11_slot=h=>X11_SLT.findIndex(([a,b])=>a<=b?h>=a&&h<=b:h>=a||h<=b);
const X11_MEH=22;
// 공고 일정: 11/9를 0일로 세요
const X11_dn=(m,d)=>m===11?d-9:m===12?21+d:52+d;
const X11_ds=n=>n<22?`11/${n+9}`:n<53?`12/${n-21}`:`1/${n-52}`;
const X11_PH=[['서류 접수',X11_dn(11,9),X11_dn(12,18),'60명 접수',X11_dn(12,8),'12/8 지원'],
 ['역검 응시',X11_dn(12,1),X11_dn(12,24),'48명 응시',X11_dn(12,14),'12/14 응시'],
 ['영상면접',X11_dn(12,3),X11_dn(12,26),'30명 완료',X11_dn(12,16),'12/16 완료'],
 ['1차 면접',X11_dn(12,28),X11_dn(1,8),'12명 예정',X11_dn(12,29),'12/29 예정'],
 ['2차 면접',X11_dn(1,12),X11_dn(1,16),'일정 확정',null,''],
 ['결과 안내',X11_dn(1,23),X11_dn(1,23),'1/23',null,'']];
const X11_NOW=X11_dn(12,21), X11_END=X11_dn(1,23);

/* ── f1 생키: 지원 경로 → 단계 ── */
function X11_sankey(sel){
  const k=3.6,W=8,xs=[116,246,382,516],top=34,rb=(x0,a0,a1,x1,b0,b1)=>{const m=(x0+x1)/2;return `M${x0} ${a0}C${m} ${a0} ${m} ${b0} ${x1} ${b0}L${x1} ${b1}C${m} ${b1} ${m} ${a1} ${x0} ${a1}Z`};
  let y=top;const n0=X11_SRC.map(s=>{const o={y,h:s[1]*k};y+=o.h+8;return o});
  const n1={y:top+16,h:48*k},n2a={y:top,h:30*k},n2b={y:top+30*k+22,h:18*k},n3a={y:top,h:12*k},n3b={y:top+12*k+14,h:18*k};
  // 각 노드 안 누적 위치
  let c1=n1.y,o1v=n1.y,o1s=n1.y+30*k,i2a=n2a.y,i2b=n2b.y,o2i=n2a.y,o2s=n2a.y+12*k,i3a=n3a.y,i3b=n3b.y;
  const seg=X11_SRC.map((s,i)=>{const r={};
    r.a=[xs[0]+W/2,n0[i].y,n0[i].y+s[1]*k,xs[1]-W/2,c1,c1+s[1]*k];c1+=s[1]*k;
    r.b=[xs[1]+W/2,o1v,o1v+s[2]*k,xs[2]-W/2,i2a,i2a+s[2]*k];o1v+=s[2]*k;i2a+=s[2]*k;
    r.c=[xs[1]+W/2,o1s,o1s+(s[1]-s[2])*k,xs[2]-W/2,i2b,i2b+(s[1]-s[2])*k];o1s+=(s[1]-s[2])*k;i2b+=(s[1]-s[2])*k;
    r.d=[xs[2]+W/2,o2i,o2i+s[3]*k,xs[3]-W/2,i3a,i3a+s[3]*k];o2i+=s[3]*k;i3a+=s[3]*k;
    r.e=[xs[2]+W/2,o2s,o2s+(s[2]-s[3])*k,xs[3]-W/2,i3b,i3b+(s[2]-s[3])*k];o2s+=(s[2]-s[3])*k;i3b+=(s[2]-s[3])*k;
    return r});
  const ribbons=X11_SRC.map((s,i)=>{const r=seg[i],op=sel==null?.34:i===sel?.6:.1;
    return `<g class="${sel==null?'hv ':''}x11-rb" data-s="${i}"${sel==null?T(`<b>${s[1]} → ${s[2]} → ${s[3]}명</b>${s[0]} · 역검 → 영상면접 → 1차 면접`)+` data-d="f1:${i}"`:''}>
     ${['a','b','c','d','e'].map(q=>`<path d="${rb(...r[q])}" fill="${X11_SC[i]}" fill-opacity="${op}"/>`).join('')}
     <rect x="${xs[0]-W/2}" y="${n0[i].y}" width="${W}" height="${s[1]*k}" rx="1.5" fill="${X11_SC[i]}"/>
     <text x="${xs[0]-12}" y="${n0[i].y+s[1]*k/2+3.4}" text-anchor="end" font-size="9.5" font-weight="600" fill="#16213a">${s[0]}<tspan dx="5" font-weight="500" fill="#858c96">${s[1]}</tspan></text></g>`}).join('');
  const node=(x,n)=>`<rect x="${x-W/2}" y="${n.y}" width="${W}" height="${n.h}" rx="1.5" fill="#16213a"/>`;
  // 윤태오 경로: 직원 추천 띠 가운데 선
  const me=seg[X11_ME],mid=(x0,a0,a1,x1,b0,b1)=>{const m=(x0+x1)/2,a=(a0+a1)/2,b=(b0+b1)/2;return `M${x0} ${a}C${m} ${a} ${m} ${b} ${x1} ${b}`};
  const mp=['a','b','d'].map(q=>mid(...me[q])).join(''),ey=(me.d[4]+me.d[5])/2;
  const hd=[[xs[0]+4,'end','지원 경로',48],[xs[1],'middle','역검 응시',48],[xs[2],'middle','영상면접',30],[xs[3],'middle','1차 면접',12]];
  return `<svg viewBox="0 0 600 ${sel==null?250:250}">
   <defs><clipPath id="x11c${sel==null?'p':'v'}"><rect class="x11-cr" x="0" y="0" width="600" height="250"/></clipPath></defs>
   ${hd.map(h=>`<text x="${h[0]}" y="18" text-anchor="${h[1]}" font-size="9" font-weight="600" fill="#858c96">${h[2]}<tspan dx="4" font-weight="700" fill="#16213a">${h[3]}</tspan></text>`).join('')}
   <g clip-path="url(#x11c${sel==null?'p':'v'})">${ribbons}${node(xs[1],n1)}${node(xs[2],n2a)}${node(xs[2],n2b)}${node(xs[3],n3a)}${node(xs[3],n3b)}
    <path d="${mp}" fill="none" stroke="#16213a" stroke-width="1" stroke-dasharray="2 2" pointer-events="none"/></g>
   <g class="x11-fd" pointer-events="none">
    <text x="${xs[2]+10}" y="${n2b.y+n2b.h/2-1}" font-size="9" font-weight="600" fill="#16213a">역검까지</text><text x="${xs[2]+10}" y="${n2b.y+n2b.h/2+10}" font-size="8.5" font-weight="500" fill="#858c96">18명</text>
    <text x="${xs[3]+10}" y="${n3b.y+n3b.h/2-1}" font-size="9" font-weight="600" fill="#16213a">영상면접까지</text><text x="${xs[3]+10}" y="${n3b.y+n3b.h/2+10}" font-size="8.5" font-weight="500" fill="#858c96">18명</text>
    <rect x="${xs[3]+9}" y="${ey-7.5}" width="40" height="15" rx="7.5" fill="#16213a"/><text x="${xs[3]+29}" y="${ey+3.2}" text-anchor="middle" font-size="8.5" font-weight="650" fill="#fff">윤태오</text></g>
  </svg>`;
}
function f1(){
  return `<section class="pn wide" data-p="f1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>어디서 와서 어디까지 갔나</h3><div class="r"><span class="flt">하반기 데이터 분석가 공채 · 48명</span></div></div>
   <div class="x11-sv">${X11_sankey(null)}</div>
   <div class="x11-lg">${X11_SRC.map((s,i)=>`<span><i style="background:${X11_SC[i]}"></i>${s[0]}</span>`).join('')}<span><i class="me"></i>윤태오 경로</span></div>
  </section>`;
}

/* ── f2 캘린더 히트맵 ── */
function f2(){
  const wkSum=[0,0,0,0,0];X11_DAY.forEach((n,i)=>wkSum[Math.floor((i+1)/7)]+=n);const wmx=Math.max(...wkSum);
  let cells=X11_WD.map((w,i)=>`<span class="x11-wh ${i>4?'we':''}">${w}</span>`).join('')+`<span class="x11-wh">주 합계</span>`;
  for(let r=0;r<5;r++){
    for(let c=0;c<7;c++){const d=r*7+c;
      if(d<1||d>31){cells+=`<div class="x11-cd x"></div>`;continue}
      const fu=d>X11_TODAY,n=fu?null:X11_DAY[d-1],dk=n!=null&&n>=4;
      const tip=fu?(d===X11_DL?`<b>12월 ${d}일</b>역검 응시 마감`:`<b>12월 ${d}일</b>아직 오지 않은 날`):`<b>${n}명</b>12월 ${d}일 ${X11_wd(d)}요일 응시${d===X11_MED?' · 윤태오 응시':''}`;
      cells+=`<div class="x11-cd hv ${fu?'fu':''} ${dk?'dk':''} ${d===X11_TODAY?'td':''} ${d===X11_DL?'dl':''}" style="--c:${fu?'none':X11_LV[Math.min(6,n)]};--dl:${d*22}ms"${T(tip)} data-d="f2:${d}"><small>${d}</small>${fu?(d===X11_DL?'<em>마감</em>':''):(d===X11_TODAY?'<em>오늘</em>':`<b>${n}</b>`)}${d===X11_MED?'<i class="me"></i>':''}</div>`}
    cells+=r<4?`<div class="x11-wk hv"${T(`<b>${wkSum[r]}명</b>${r+1}주 응시 합계`)} data-d="f2:w${r}"><i style="width:${wkSum[r]/wmx*2.6}em"></i><b>${wkSum[r]}</b></div>`:'<div></div>'}
  return `<section class="pn" data-p="f2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>언제 몰렸나</h3><div class="r"><span class="x11-sc">적음${X11_LV.slice(1).map(c=>`<i style="background:${c}"></i>`).join('')}많음</span></div></div>
   <div class="x11-cal">${cells}</div>
   <div class="x11-lg"><span><i class="me"></i>윤태오 응시일 12/14</span><span><i style="box-shadow:inset 0 0 0 1px #1f5eff"></i>오늘 12/21</span><span><i style="box-shadow:inset 0 0 0 1px #dbe6ff"></i>남은 날 · 마감 12/24</span></div>
  </section>`;
}

/* ── f3 스트림그래프: 주별 지원 출처 ── */
function X11_stream(sel){
  const xs=X11_WK.map((w,i)=>24+i*(254/5)),cy=84,k=10.5,tot=X11_WK.map((w,i)=>X11_ST.reduce((a,s)=>a+s[i],0));
  const tops=X11_ST.map((s,j)=>X11_WK.map((w,i)=>cy-tot[i]*k/2+X11_ST.slice(0,j).reduce((a,q)=>a+q[i],0)*k));
  const curve=pts=>pts.map((p,i)=>i?`C${(pts[i-1][0]+p[0])/2} ${pts[i-1][1]} ${(pts[i-1][0]+p[0])/2} ${p[1]} ${p[0]} ${p[1]}`:`M${p[0]} ${p[1]}`).join('');
  const back=pts=>pts.map((p,i)=>i?`C${(pts[i-1][0]+p[0])/2} ${pts[i-1][1]} ${(pts[i-1][0]+p[0])/2} ${p[1]} ${p[0]} ${p[1]}`:`L${p[0]} ${p[1]}`).join('');
  const layers=X11_ST.map((s,j)=>{const T0=xs.map((x,i)=>[x,tops[j][i]]),B=xs.map((x,i)=>[x,tops[j][i]+s[i]*k]).reverse();const sum=s.reduce((a,b)=>a+b,0),pk=s.indexOf(Math.max(...s));
    const op=sel==null?.85:j===sel?.95:.18;
    return `<path class="${sel==null?'hv':''}" d="${curve(T0)}${back(B)}Z" fill="${X11_SC[j]}" fill-opacity="${op}" stroke="#fff" stroke-width=".8"${sel==null?T(`<b>${sum}명</b>${X11_SRC[j][0]} · 가장 많은 주 ${X11_WK[pk]}`)+` data-d="f3:${j}"`:''}/>`}).join('');
  const meY=tops[X11_ME][X11_MEW]+X11_ST[X11_ME][X11_MEW]*k/2,meX=xs[X11_MEW];
  return `<svg viewBox="0 0 300 186">
   <defs><clipPath id="x11s${sel==null?'p':'v'}"><rect class="x11-cr" x="0" y="0" width="300" height="186"/></clipPath></defs>
   ${xs.map(x=>`<line x1="${x}" y1="14" x2="${x}" y2="156" stroke="#eef1f4" stroke-width=".8"/>`).join('')}
   <g clip-path="url(#x11s${sel==null?'p':'v'})">${layers}</g>
   <g class="x11-fd" pointer-events="none">
    ${xs.map((x,i)=>`<text x="${x}" y="${cy-tot[i]*k/2-5}" text-anchor="middle" font-size="9" font-weight="650" fill="#16213a">${tot[i]}</text>`).join('')}
    <circle cx="${meX}" cy="${meY}" r="3" fill="#16213a" stroke="#fff" stroke-width="1"/>
    <line x1="${meX}" y1="${meY+3}" x2="${meX}" y2="${150}" stroke="#16213a" stroke-width=".8" stroke-dasharray="1.5 1.5"/>
    <rect x="${meX-20}" y="148" width="40" height="13" rx="6.5" fill="#16213a"/><text x="${meX}" y="157.4" text-anchor="middle" font-size="8.5" font-weight="650" fill="#fff">윤태오</text>
   </g>
   ${xs.map((x,i)=>i===X11_MEW?'':`<text x="${x}" y="176" text-anchor="middle" font-size="8.5" font-weight="600" fill="#858c96">${X11_WK[i]}</text>`).join('')}
   <text x="${meX}" y="176" text-anchor="middle" font-size="8.5" font-weight="600" fill="#858c96">${X11_WK[X11_MEW]}</text>
  </svg>`;
}
function f3(){
  return `<section class="pn" data-p="f3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>주마다 어디서 왔나</h3><div class="r"><span class="flt">지원서 낸 주</span></div></div>
   <div class="x11-sv">${X11_stream(null)}</div>
   <div class="x11-lg">${X11_SRC.map((s,i)=>`<span><i style="background:${X11_SC[i]}"></i>${s[0]}</span>`).join('')}</div>
  </section>`;
}

/* ── f4 24시간 방사형 막대 ── */
function X11_radial(sel){
  const cx=150,cy=122,r0=34,k=11.5,P=(a,r)=>[cx+Math.cos(a*Math.PI/180)*r,cy+Math.sin(a*Math.PI/180)*r];
  const wedge=(h,r1)=>{const a0=-90+h*15+1.6,a1=-90+(h+1)*15-1.6,[x0,y0]=P(a0,r0),[x1,y1]=P(a1,r0),[x2,y2]=P(a1,r1),[x3,y3]=P(a0,r1);
    return `M${x0.toFixed(1)} ${y0.toFixed(1)}A${r0} ${r0} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}A${r1} ${r1} 0 0 0 ${x3.toFixed(1)} ${y3.toFixed(1)}Z`};
  const grid=[2,4,6].map(v=>`<circle cx="${cx}" cy="${cy}" r="${r0+v*k}" fill="none" stroke="#e3e7ec" stroke-width=".7" stroke-dasharray="1.5 2.5"/><text x="${cx+r0+v*k}" y="${cy-3}" text-anchor="middle" font-size="8" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const bars=X11_HR.map((v,h)=>{const r1=r0+Math.max(.25,v)*k,on=sel==null||h===sel;
    const fill=v===0?'#eef1f4':X11_LV[Math.min(6,v)];
    return `<g class="${sel==null?'hv ':''}x11-wg" style="--dl:${h*30}ms"${sel==null?T(`<b>${v}명</b>${h}시대 응시${h===X11_MEH?' · 윤태오':''}`)+` data-d="f4:${h}"`:''}><path d="${wedge(h,r1)}" fill="${fill}" fill-opacity="${on?1:.3}"/>${sel!=null&&h===sel?`<path d="${wedge(h,r1)}" fill="none" stroke="#1f5eff" stroke-width="1"/>`:''}</g>`}).join('');
  const lab=[0,3,6,9,12,15,18,21].map(h=>{const [x,y]=P(-90+h*15+7.5,r0+6*k+13);return `<text x="${x}" y="${y+3}" text-anchor="middle" font-size="${h%6?8:9}" font-weight="${h%6?500:650}" fill="${h%6?'#adb4bc':'#50575f'}">${h}시</text>`}).join('');
  const [mx,my]=P(-90+X11_MEH*15+7.5,r0+X11_HR[X11_MEH]*k+5);
  const top=X11_SLT.map((s,i)=>[i,SLOTS[i],X11_HR.reduce((a,v,h)=>a+(X11_slot(h)===i?v:0),0)]).sort((a,b)=>b[2]-a[2])[0];
  return `<svg viewBox="0 0 300 244">${grid}${bars}${lab}
   <g pointer-events="none"><circle cx="${mx}" cy="${my}" r="2.8" fill="#16213a" stroke="#fff" stroke-width="1"/>
    <text x="${mx+6}" y="${my-4}" font-size="8.5" font-weight="650" fill="#16213a">윤태오 22시</text>
    <text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="13" font-weight="700" fill="#1f5eff">${top[1]}</text>
    <text x="${cx}" y="${cy+11}" text-anchor="middle" font-size="8.5" font-weight="600" fill="#858c96">${X11_SLT[top[0]][0]}~${X11_SLT[top[0]][1]}시 ${top[2]}명</text></g>
  </svg>`;
}
function f4(){
  return `<section class="pn" data-p="f4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>몇 시에 응시했나</h3><div class="r"><span class="flt">시작 시각 · 48명</span></div></div>
   <div class="x11-sv">${X11_radial(null)}</div>
  </section>`;
}

/* ── f5 마일스톤 타임라인 ── */
function X11_tl(sel){
  const x0=78,x1=290,X=n=>x0+n/X11_END*(x1-x0),ry=i=>44+i*25;
  const ticks=[];for(let n=0;n<=X11_END;n+=7)ticks.push(`<line x1="${X(n)}" y1="30" x2="${X(n)}" y2="${ry(5)+10}" stroke="#f1f3f6" stroke-width=".7"/>`);
  const mon=[[0,'11월'],[X11_dn(12,1),'12월'],[X11_dn(1,1),'1월']].map(m=>`<line x1="${X(m[0])}" y1="22" x2="${X(m[0])}" y2="30" stroke="#c3cad2" stroke-width=".8"/><text x="${X(m[0])+3}" y="28" font-size="8.5" font-weight="650" fill="#50575f">${m[1]}</text>`).join('');
  const rows=X11_PH.map((p,i)=>{const y=ry(i),on=sel==null||sel===i,pt=p[1]===p[2];const dn=Math.max(0,Math.min(p[2],X11_NOW)-p[1]),done=X11_NOW>=p[2],st=done?'마침':X11_NOW>=p[1]?'진행 중':'예정';
    const bar=pt?`<path d="M${X(p[1])} ${y-5}l5 5-5 5-5-5z" fill="${X11_NOW>=p[1]?'#1f5eff':'#fff'}" stroke="#1f5eff" stroke-width="1"/>`
      :`<rect x="${X(p[1])}" y="${y-3.5}" width="${X(p[2])-X(p[1])}" height="7" rx="3.5" fill="#eef3ff" stroke="#b8cbff" stroke-width=".8"/>${dn>0?`<rect class="dn" x="${X(p[1])}" y="${y-3.5}" width="${X(p[1]+dn)-X(p[1])}" height="7" rx="3.5" fill="${done?'#1f5eff':'#7ea3f5'}"/>`:''}`;
    const me=p[4]==null?'':(p[4]<=X11_NOW?`<circle cx="${X(p[4])}" cy="${y}" r="3" fill="#16213a" stroke="#fff" stroke-width="1"/>`:`<circle cx="${X(p[4])}" cy="${y}" r="2.8" fill="#fff" stroke="#16213a" stroke-width="1"/><text x="${X(p[4])+6}" y="${y-5}" font-size="8" font-weight="600" fill="#16213a">윤태오 ${X11_ds(p[4])}</text>`);
    return `<g class="${sel==null?'hv ':''}x11-tr"${sel==null?T(`<b>${pt?X11_ds(p[1]):X11_ds(p[1])+' ~ '+X11_ds(p[2])}</b>${p[0]} · ${st} · ${p[3]}${p[5]?' · 윤태오 '+p[5]:''}`)+` data-d="f5:${i}"`:''} opacity="${on?1:.3}">
     <rect class="bg" x="-4" y="${y-11}" width="${x1+8}" height="22" rx="5" fill="transparent"/>
     <text x="0" y="${y-1}" font-size="9.5" font-weight="650" fill="#16213a">${p[0]}</text><text x="0" y="${y+9}" font-size="8" font-weight="500" fill="#858c96">${p[3]}</text>
     ${bar}${me}</g>`}).join('');
  return `<svg viewBox="-4 0 304 ${ry(5)+20}">${ticks.join('')}${mon}${rows}
   <g pointer-events="none"><line x1="${X(X11_NOW)}" y1="22" x2="${X(X11_NOW)}" y2="${ry(5)+12}" stroke="#1f5eff" stroke-width="1"/>
    <rect x="${X(X11_NOW)-24}" y="4" width="48" height="14" rx="7" fill="#eef3ff"/><text x="${X(X11_NOW)}" y="13.8" text-anchor="middle" font-size="8.5" font-weight="700" fill="#0f2a66">오늘 12/21</text></g>
  </svg>`;
}
function f5(){
  return `<section class="pn" data-p="f5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지금 어디쯤인가</h3><div class="r"><span class="flt">역검 마감까지 ${X11_DL-X11_TODAY}일</span></div></div>
   <div class="x11-sv">${X11_tl(null)}</div>
   <div class="x11-lg"><span><i style="background:#1f5eff"></i>마침</span><span><i style="background:#7ea3f5"></i>진행한 만큼</span><span><i style="background:#eef3ff;box-shadow:inset 0 0 0 1px #b8cbff"></i>남은 기간</span><span><i class="me"></i>윤태오</span></div>
  </section>`;
}

/* ── 상세 ── */
const X11_sm=t=>` <small style="color:var(--g3);font-weight:600">· ${t}</small>`;
Object.assign(D,{
 f1:k=>{const i=+k,s=X11_SRC[i],p=Math.round(s[3]/s[1]*100);return {t:`지원 흐름 · ${s[0]}`,s:`역검 ${s[1]}명 → 영상면접 ${s[2]}명 → 1차 면접 ${s[3]}명${i===X11_ME?' · 윤태오 경로':''}`,
  h:pipe(['지원서 60건 · 역검 응시 48명',['지원 경로 5개']],['경로마다 단계별 인원을 이어 그리기',['띠 두께 = 사람 수']],[`${s[0]} ${s[1]}명 중 ${s[3]}명이 1차 면접까지`,[`1차 면접까지 ${p}%`]])
   +tbl(['지원 경로','1차 면접까지 간 비율','%'],X11_SRC.map((x,j)=>[x[0]+X11_sm(`${x[1]} → ${x[2]} → ${x[3]}`),Math.round(x[3]/x[1]*100),Math.round(x[3]/x[1]*100)+'%',j===i]),100)}},
 f2:k=>{if(k[0]==='w'){const r=+k.slice(1),ds=[];for(let d=Math.max(1,r*7);d<Math.min(22,r*7+7);d++)ds.push(d);
    return {t:`${r+1}주 응시`,s:`12월 ${ds[0]}일 ~ ${ds[ds.length-1]}일 · ${ds.reduce((a,d)=>a+X11_DAY[d-1],0)}명`,
     h:pipe(['응시 기록 48건',['12월 1일 ~ 21일']],['날짜별로 세고 주마다 더하기',['월요일 시작']],[`${r+1}주 ${ds.reduce((a,d)=>a+X11_DAY[d-1],0)}명`,['날짜별 인원은 아래']])
      +tbl(['날짜','응시 인원','명'],ds.map(d=>[`12월 ${d}일`+X11_sm(X11_wd(d)+'요일'),X11_DAY[d-1],X11_DAY[d-1],d===X11_MED]),6)}}
  const d=+k;if(d>X11_TODAY)return {t:`12월 ${d}일`,s:d===X11_DL?'역검 응시 마감일':'아직 오지 않은 날',
    h:pipe(['공고 일정',['역검 12/1 ~ 12/24']],['오늘 12/21 기준',['남은 날 3일']],[d===X11_DL?'이날 응시가 마감돼요':'응시 기록이 아직 없어요',['서류 60명 중 12명 미응시']])+tbl(['주','응시 인원','명'],[0,1,2,3].map(r=>{let n=0;X11_DAY.forEach((v,i)=>{if(Math.floor((i+1)/7)===r)n+=v});return [`${r+1}주`,n,n,false]}),24)};
  const a=ACT[d-1];return {t:`12월 ${d}일 응시`,s:`${X11_DAY[d-1]}명 · ${X11_wd(d)}요일${d===X11_MED?' · 윤태오 응시일':''}`,
  h:pipe(['응시 기록 48건',['12월 1일 ~ 21일']],['날짜별로 세고 칸 진하기로',['0명 ~ 6명 · 7단계']],[`12월 ${d}일 ${X11_DAY[d-1]}명`,[`가장 많은 날 12월 ${X11_DAY.indexOf(Math.max(...X11_DAY))+1}일`]])
   +tbl(['시간대','응시 인원','명'],SLOTS.map((s,j)=>[s,a[j],a[j],false]),Math.max(3,...a))}},
 f3:k=>{const j=+k,s=X11_ST[j],sum=s.reduce((a,b)=>a+b,0);return {t:`주별 지원 · ${X11_SRC[j][0]}`,s:`${sum}명 · 가장 많은 주 ${X11_WK[s.indexOf(Math.max(...s))]}`,
  h:pipe(['지원서 낸 날짜 · 지원 경로',['역검 응시 48명']],['주마다 경로별로 세서 위아래로 쌓기',['가운데 기준으로 퍼져요']],[`${X11_SRC[j][0]} ${sum}명`,[`48명 중 ${Math.round(sum/48*100)}%`]])
   +tbl(['주','지원 인원','명'],X11_WK.map((w,i)=>[w+' 주'+(i===X11_MEW&&j===X11_ME?X11_sm('윤태오 지원'):''),s[i],s[i],i===s.indexOf(Math.max(...s))]),Math.max(...s))}},
 f4:k=>{const h=+k,si2=X11_slot(h),tot=X11_SLT.map((s,i)=>X11_HR.reduce((a,v,q)=>a+(X11_slot(q)===i?v:0),0));const sn=si2<0?'새벽':SLOTS[si2];return {t:`${h}시대 응시`,s:`${X11_HR[h]}명 · ${sn} 시간대${h===X11_MEH?' · 윤태오 응시':''}`,
  h:pipe(['응시 시작 시각 48건',['24시간']],['한 시간씩 세어 바깥으로 길게',['0시가 맨 위']],[si2<0?'새벽 2~7시 0명':`${sn} ${tot[si2]}명`,[`${h}시대 ${X11_HR[h]}명`]])
   +tbl(['시간대','응시 인원','명'],SLOTS.map((s,i)=>[s+X11_sm(`${X11_SLT[i][0]}~${X11_SLT[i][1]}시`),tot[i],tot[i],i===si2]),Math.max(...tot))}},
 f5:k=>{const i=+k,p=X11_PH[i];const pr=q=>Math.round(Math.max(0,Math.min(1,(X11_NOW-q[1])/Math.max(1,q[2]-q[1])))*100);return {t:`공고 일정 · ${p[0]}`,s:`${p[1]===p[2]?X11_ds(p[1]):X11_ds(p[1])+' ~ '+X11_ds(p[2])} · ${p[3]}`,
  h:pipe(['하반기 데이터 분석가 공채 일정',['11/9 ~ 1/23']],['오늘 12/21 기준 지난 기간',['윤태오 날짜 함께 표시']],[`${p[0]} ${pr(p)}% 지남`,p[5]?['윤태오 '+p[5]]:['윤태오 일정 아직 없음']])
   +tbl(['단계','지난 기간','%'],X11_PH.map((q,j)=>[q[0]+X11_sm(q[1]===q[2]?X11_ds(q[1]):X11_ds(q[1])+' ~ '+X11_ds(q[2])),pr(q),pr(q)+'%',j===i]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 f1:k=>{const i=+k;return `<div class="vz"><h4>경로별로 어디까지 갔나<small>막대 길이 = 사람 수</small></h4><div class="x11-vf">${X11_SRC.map((s,j)=>`<div class="x11-vr ${j===i?'on':''}"><span><i style="background:${X11_SC[j]}"></i>${s[0]}</span><div class="t">
    <i style="width:${s[1]/20*100}%;background:#dbe6ff;animation-delay:${j*60}ms"></i><i style="width:${s[2]/20*100}%;background:#7ea3f5;animation-delay:${j*60+120}ms"></i><i style="width:${s[3]/20*100}%;background:#1f5eff;animation-delay:${j*60+240}ms"></i></div><b>${s[1]} · ${s[2]} · ${s[3]}명</b></div>`).join('')}</div>
   <div class="x11-vk"><span><i style="background:#dbe6ff"></i>역검 응시</span><span><i style="background:#7ea3f5"></i>영상면접</span><span><i style="background:#1f5eff"></i>1차 면접</span></div></div>`},
 f2:k=>{const d=k[0]==='w'?-1:+k,mx=6;let bars='',lb='';for(let q=1;q<=24;q++){const fu=q>X11_TODAY,n=fu?0:X11_DAY[q-1];
    bars+=`<div class="${q===d?'on':''} ${fu?'fu':''}">${fu?'':`<b>${n}</b>`}<i style="height:${fu?6:Math.max(3,n/mx*82)}%;animation-delay:${q*20}ms"></i></div>`;lb+=`<span class="${q===d?'on':''}">${q}</span>`}
  return `<div class="vz"><h4>12월 날짜별 응시<small>${d>0?`12월 ${d}일 · ${X11_wd(d)}요일`:'1일 ~ 24일 · 마감 24일'}</small></h4><div class="x11-vb">${bars}</div><div class="x11-vbl">${lb}</div></div>`},
 f3:k=>`<div class="vz"><h4>${X11_SRC[+k][0]} · 주별 흐름<small>다른 경로는 옅게</small></h4><div class="x11-vsv">${X11_stream(+k)}</div></div>`,
 f4:k=>`<div class="vz"><h4>${+k}시대 · 하루 24시간 안에서<small>48명 응시 시작 시각</small></h4><div class="x11-vsv" style="max-width:30rem;margin:0 auto">${X11_radial(+k)}</div></div>`,
 f5:k=>`<div class="vz"><h4>${X11_PH[+k][0]} · 공고 일정 전체<small>오늘 12/21</small></h4><div class="x11-vsv">${X11_tl(+k)}</div></div>`
});

Object.assign(PIC,{
 f1:'<path d="M4 5v5M4 14v5M20 8v8" stroke-opacity=".5"/><path d="M5 7.5c7 0 7 4.5 14 4.5M5 16.5c7 0 7-4.5 14-4.5"/><circle cx="20" cy="12" r="1.6" fill="currentColor"/>',
 f2:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 9.5h16M8 3.5v3M16 3.5v3"/><rect x="7" y="12.2" width="3" height="2.6" rx=".6"/><rect x="14" y="15.6" width="3" height="2.6" rx=".6" fill="currentColor"/>',
 f3:'<path d="M3.5 12c3-4 5-5 8.5-3.5S17 10 20.5 7"/><path d="M3.5 12c3 4 5 5 8.5 3.5S17 14 20.5 17"/><path d="M3.5 12c4-1 6 1 8.5 0s5-1.5 8.5-1" stroke-opacity=".5"/>',
 f4:'<circle cx="12" cy="12" r="2.4"/><path d="M12 9.6V4.5M14.4 12h4.6M12 14.4V17M9.6 12H6.5M13.7 10.3l3.2-3.2M10.3 13.7l-1.8 1.8"/><circle cx="12" cy="4.5" r="1.4" fill="currentColor"/>',
 f5:'<path d="M14 4v16" stroke-opacity=".5"/><path d="M4 7h7M7 12h9M12 17h8"/><circle cx="14" cy="12" r="1.6" fill="currentColor"/>'
});

addIdea({no:'11',id:'s11',name:'채용 흐름과 시간',isNew:true,
 desc:'지원자가 어디서 와서 어디까지 갔는지, 언제 몰렸는지, 공고가 지금 어디쯤인지 봐요',
 from:[['생키 다이어그램','어디서 와서 어디까지 갔나'],['캘린더 히트맵','언제 몰렸나'],['스트림그래프','주마다 어디서 왔나'],['24시간 방사형 막대','몇 시에 응시했나'],['마일스톤 타임라인','지금 어디쯤인가']],
 body:()=>`<div class="stage">${f1()}${f2()}${f3()}${f4()}${f5()}</div>`,
 init:sec=>{}
});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 f1:{q:'지원자는 어느 경로로 와서 어느 단계까지 갔어요?',r:[['band','띠 두께: 그 경로에서 온 사람 수'],['bar','세로 막대: 단계. 왼쪽부터 지원 경로 → 역검 → 영상면접 → 1차 면접'],['dash','점선: 윤태오가 지나온 길(직원 추천)']],f:'오른쪽 끝 1차 면접에 닿은 띠가 어느 경로에서 왔는지',c:'경로별 인원이 달라서 띠 두께만으로 경로를 비교하면 안 돼요. 비율은 눌러서 봐요.'},
 f2:{q:'12월 중 어느 날에 응시가 몰렸어요?',r:[['cell','칸 하나: 하루. 진할수록 그날 응시한 사람이 많아요'],['bar','오른쪽 막대: 그 주 응시 합계'],['me','검은 점: 윤태오 응시일 12/14']],f:'가장 진한 칸과 셋째 주 합계',c:'빈 테두리 칸은 아직 오지 않은 날이에요. 응시가 0명이었다는 뜻이 아니에요.'},
 f3:{q:'주마다 어느 경로로 지원했어요?',r:[['area','색 면: 지원 경로 하나. 위아래 두께가 그 주 지원 인원'],['line','세로 눈금: 지원서 낸 주'],['me','검은 점: 윤태오가 지원한 주']],f:'면 전체가 가장 두꺼운 주와 그 주에 가장 두꺼운 색',c:'가운데를 기준으로 위아래로 퍼진 그림이에요. 높이 위치에는 뜻이 없고 두께만 봐요.'},
 f4:{q:'지원자들은 하루 중 몇 시에 응시했어요?',r:[['bar','바깥으로 뻗은 막대: 그 시간대에 응시를 시작한 사람 수'],['ring','점선 고리: 2·4·6명 눈금'],['me','검은 점: 윤태오 응시 시각 22시']],f:'가장 길게 뻗은 저녁 막대',c:'응시를 시작한 시각이에요. 응시 시각이 점수와 관계있다는 뜻은 아니에요.'},
 f5:{q:'공고 일정이 지금 어디까지 왔어요?',r:[['bar','가로 막대: 단계 기간. 진한 부분이 지난 기간'],['line','파란 세로선: 오늘 12/21'],['me','검은 점: 윤태오 일정. 빈 점은 예정']],f:'오늘 선이 걸친 단계와 남은 기간',c:'예정 일정은 바뀔 수 있어요.'}
});

/* ── 데이터 해석 (t · n) ── */
Object.entries({
 f1:{t:['역검을 본 <b>48명</b> 중 <b>12명</b>이 1차 면접까지 왔어요.','비율은 <b>직원 추천</b>이 8명 중 3명(<b>38%</b>)으로 가장 높고, 인원이 가장 많은 채용 사이트는 20명 중 4명(20%)이에요.','윤태오도 직원 추천으로 와서 1차 면접까지 왔어요.'],n:'다음 공고 홍보 비중을 정할 때 경로별 1차 면접 비율을 같이 봐요.'},
 f2:{t:['응시는 <b>셋째 주(12/14~20)</b>에 <b>24명</b>으로 가장 많이 몰렸어요.','하루로는 <b>12/17(목) 6명</b>이 가장 많아요. 첫 주는 8명, 둘째 주는 15명이었어요.','서류 통과 60명 중 12명이 아직 안 봤고, 마감 12/24까지 3일 남았어요.'],n:'남은 12명에게 마감 전 응시 안내를 한 번 더 보내요.'},
 f3:{t:['지원서는 <b>11/30 주</b>에 <b>12명</b>으로 가장 많이 들어왔어요.','전체 48명 중 <b>채용 사이트</b>가 <b>20명(42%)</b>으로 가장 많고, 11/23 주에 5명으로 정점이었어요.','학교 추천은 11/30 주에 4명이 한꺼번에 들어왔어요.'],n:'학교 추천이 몰린 주와 학교 설명회 일정이 겹쳤는지 확인해요.'},
 f4:{t:['응시는 <b>저녁 18~21시</b>에 <b>16명(33%)</b>으로 가장 많아요.','한 시간으로는 <b>20시대 6명</b>이 가장 많고, 새벽 2~7시에는 아무도 없었어요.','윤태오는 <b>22시</b>에 시작했어요. 밤 시간대(22~1시)에는 6명이 응시했어요.'],n:'응시 문의 응대나 안내 메일은 저녁 전에 보내요.'},
 f5:{t:['지금은 <b>역검 응시</b> 기간이고 마감 <b>12/24</b>까지 <b>3일</b> 남았어요.','서류 접수는 12/18에 끝났고, 영상면접은 12/26까지 이어져요.','윤태오는 역검(12/14)과 영상면접(12/16)을 마쳤고 <b>12/29</b>에 1차 면접이 잡혀 있어요.'],n:'1차 면접(12/28 시작) 전에 면접관 배정과 질문 준비를 끝내요.'}
}).forEach(([k,v])=>Object.assign(window.GUIDE[k]=window.GUIDE[k]||{},v));
