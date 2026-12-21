/* ══ 09 48명 분포 읽기 ══
   c1 바이올린 · c2 박스 플롯 · c3 리지라인 · c4 지터 스트립 · c5 히스토그램 + 누적 곡선 (넓게) */
addCSS(`
/* 09 공통 */
.x09-sv{flex:1;display:flex;align-items:center;margin-top:.5em}
.x09-sv>svg{display:block;width:100%;height:auto;overflow:visible}
.x09-sv text{font-family:Pretendard,system-ui,sans-serif}
.x09-lg{display:flex;align-items:center;flex-wrap:wrap;gap:.1em 0;margin:.35em 0 0 -.6em}
.lgd .x09-kv{width:1.5em;height:.7em;border-radius:99px;background:#dbe6ff;box-shadow:inset 0 0 0 1px #7ea3f5}
.lgd .x09-kb{width:1.5em;height:.7em;border-radius:.2em;background:#eef3ff;box-shadow:inset 0 0 0 1px #7ea3f5}
.lgd .x09-ku{background:#7ea3f5}
.lgd .x09-kl{background:#bdbdf0}
.lgd .x09-kc{width:1.5em;height:0;border-radius:0;border-top:1.5px solid #0f2a66}
.lgd .x09-kr{width:0;height:1em;border-radius:0;border-left:1px dashed #858c96}
@keyframes x09pop{from{transform:scale(0);opacity:0}}
@keyframes x09fd{from{opacity:0}}

/* c1 바이올린 */
.x09-vs{transform-box:fill-box;transform-origin:center;transition:transform .9s var(--e) var(--dl),opacity .5s var(--dl)}
.pn:not(.in) .x09-vs{transform:scaleX(0);opacity:0}
.x09-me{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x09-me{opacity:0}
.pn.in .x09-me{animation:x09pop .55s var(--sp) backwards;animation-delay:var(--dl)}

/* c2 박스 플롯 */
.x09-bt button{white-space:nowrap}
.x09-bx>svg{animation:x09fd .45s var(--e)}
.x09-br{transform-box:fill-box;transform-origin:left center;transition:transform .8s var(--e) var(--dl),opacity .4s var(--dl)}
.pn:not(.in) .x09-br{transform:scaleX(.2);opacity:0}

/* c3 리지라인 */
.x09-rg{transform-box:fill-box;transform-origin:center bottom;transition:transform 1s var(--e) var(--dl),opacity .5s var(--dl)}
.pn:not(.in) .x09-rg{transform:scaleY(0);opacity:0}
.x09-yl{transition:opacity .5s 1s}
.pn:not(.in) .x09-yl{opacity:0}

/* c4 지터 스트립 */
.x09-sd{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x09-sd{opacity:0}
.pn.in .x09-sd{animation:x09pop .45s var(--sp) backwards;animation-delay:var(--dl)}
.pn[data-p="c4"] .x09-sd.x09-on{opacity:1!important}
.x09-tr{pointer-events:none;transition:opacity .4s 1.2s}
.pn:not(.in) .x09-tr{opacity:0}
.x09-tn{pointer-events:none}

/* c5 히스토그램 + 누적 곡선 */
.x09-hw{flex:1;display:grid;grid-template-columns:11.5em 1fr;gap:1.6em;align-items:stretch;margin-top:.6em}
.x09-hl{display:flex;flex-direction:column;justify-content:space-between}
.x09-hl .big{margin-top:.2em}
.x09-hl .big small b{display:inline;font-size:1em;color:var(--ink);font-weight:600;letter-spacing:0}
.x09-kv2{display:flex;flex-direction:column;gap:.45em}
.x09-kv2 div{display:flex;justify-content:space-between;align-items:baseline;padding:.6em .75em;border-radius:.6em;background:rgba(31,94,255,.05);box-shadow:inset 0 0 0 1px rgba(31,94,255,.14)}
.x09-kv2 span{font-size:.6em;color:var(--g1);font-weight:500}
.x09-kv2 b{font-size:.74em;font-weight:650;color:#0f2a66;font-variant-numeric:tabular-nums}
.x09-hb{transform-box:fill-box;transform-origin:center bottom;transition:transform .8s var(--e) var(--dl)}
.pn:not(.in) .x09-hb{transform:scaleY(0)}
.x09-cv{transition:stroke-dashoffset 1.4s var(--e) .5s}
.pn:not(.in) .x09-cv{stroke-dashoffset:1}
.x09-cp{transition:opacity .4s 1.4s}
.pn:not(.in) .x09-cp{opacity:0}

/* 상세 창 (rem) */
.x09-vz svg{display:block;width:100%;height:auto;overflow:visible}
.x09-vz text{font-family:Pretendard,system-ui,sans-serif}
.x09-vz .x09-vd{transform-box:fill-box;transform-origin:center;animation:x09pop .45s var(--sp) backwards}
.x09-chs{display:flex;flex-wrap:wrap;gap:.35rem;margin-top:.9rem}
.x09-chs span{padding:.25rem .65rem;border-radius:99px;background:#eef3ff;color:#0f2a66;font-size:.72rem;font-weight:650}
.x09-chs span.me{background:#16213a;color:#fff}
`);

/* ── 가상 데이터: 48명 × 역량 6개 ── */
const X09_CN=FLW.map(f=>f[0]); // 분석력 문제해결 소통 협업 실행력 적응
const X09_R=(()=>{let s=4091;return ()=>(s=(s*9301+49297)%233280)/233280})();
const X09_FX=[['윤태오',FLW.map(f=>f[1])],['박서연',[79,74,77,82,75,78]],['김하린',[76,80,79,74,81,70]]];
const X09_NM=i=>i<X09_FX.length?X09_FX[i][0]:`지원자 ${String(i+1).padStart(2,'0')}`;
const X09_M=(()=>{
  const n=48,M=Array.from({length:n},()=>[]),lat=Array.from({length:n},(_,i)=>i+(X09_R()-.5)*16);
  X09_CN.forEach((c,j)=>{const r=RNG.find(x=>x[0]===c),v=spread(r[2],r[3],r[4]).slice();
    X09_FX.forEach(f=>{let bi=0,bd=1e9;v.forEach((x,i)=>{const d=Math.abs(x-f[1][j]);if(d<bd){bd=d;bi=i}});v.splice(bi,1)});
    const ord=Array.from({length:n-X09_FX.length},(_,k)=>k+X09_FX.length).map(p=>[p,lat[p]+(X09_R()-.5)*26]).sort((a,b)=>a[1]-b[1]);
    ord.forEach(([p],k)=>M[p][j]=v[k]);X09_FX.forEach((f,fi)=>M[fi][j]=f[1][j])});
  return M;
})();
const X09_q=(s,p)=>{const k=(s.length-1)*p,a=Math.floor(k),b=Math.ceil(k);return s[a]+(s[b]-s[a])*(k-a)};
const X09_stat=v=>{const s=[...v].sort((a,b)=>a-b),q1=X09_q(s,.25),q3=X09_q(s,.75),iq=q3-q1;
  return {s,n:s.length,min:s[0],max:s[s.length-1],q1,med:X09_q(s,.5),q3,iq,lo:s.find(x=>x>=q1-1.5*iq),hi:[...s].reverse().find(x=>x<=q3+1.5*iq),
   mean:s.reduce((a,b)=>a+b,0)/s.length,up:s.filter(x=>x>=REQ).length}};
const X09_ST=X09_CN.map((_,j)=>X09_stat(X09_M.map(r=>r[j])));
const X09_rk=(a,v)=>a.filter(x=>x>v).length+1;
const X09_pc=(a,v)=>Math.max(1,Math.round(X09_rk(a,v)/a.length*100));
const X09_r=Math.round;
const X09_kde=(v,a,b,n,h)=>{const o=[];for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;let d=0;v.forEach(t=>{const u=(x-t)/h;d+=Math.exp(-.5*u*u)});o.push([x,d/(v.length*h*2.5066)])}return o};
const X09_sp=(n,a,p25,p75)=>{const lo=a-17,hi=a+15,v=[];for(let i=0;i<n;i++){const q=(i+.5)/n;v.push(Math.round(q<.25?lo+(p25-lo)*q/.25:q<.75?p25+(p75-p25)*(q-.25)/.5:p75+(hi-p75)*(q-.75)/.25))}return v};
// 종합 점수 48명 (윤태오 82)
const X09_TOP=[[86,'김민준'],[85,'오지우'],[84,'박서연'],[83,'서예린'],[82,'윤태오'],[81,'김하린'],[79,'장도현'],[78,'이도윤']];
const X09_TOT=spread(67,61,73).slice(0,40).concat(X09_TOP.map(t=>t[0])).sort((a,b)=>a-b);
const X09_MV=82;
const X09_TS=X09_stat(X09_TOT);
// 지난 공고 3개 + 이번 공고
const X09_CO=[['2025 상반기',X09_sp(52,63,57,69)],['2025 하반기',X09_sp(61,65,59,71)],['2026 상반기',X09_sp(44,68,62,74)],['이번 공고',X09_TOT]];
const X09_ax=(sx,y0,y1,a,b,st,lab,ly)=>{let g='';for(let v=a;v<=b;v+=st){g+=`<line x1="${sx(v)}" y1="${y0}" x2="${sx(v)}" y2="${y1}" stroke="${v%10?'#f3f5f8':'#e8ecf2'}"/>`;if(lab&&v%10===0)g+=`<text x="${sx(v)}" y="${ly}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`}return g};

/* ── c1 바이올린: 역량마다 48명이 어떻게 퍼져 있고 윤태오는 어디예요? ── */
function X09_vio(){
  const L=46,R=432,T0=30,B=244,w=(R-L)/6,yv=v=>B-(v-45)/55*(B-T0);
  const ks=X09_ST.map(s=>X09_kde(s.s,s.min-4,s.max+4,56,3.2)),mx=Math.max(...ks.flat().map(p=>p[1]));
  let g='';for(let v=50;v<=100;v+=10)g+=`<line x1="${L}" y1="${yv(v)}" x2="${R}" y2="${yv(v)}" stroke="#eef1f5"/><text x="${L-9}" y="${yv(v)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`;
  g+=`<line x1="${L}" y1="${yv(REQ)}" x2="${R}" y2="${yv(REQ)}" stroke="#858c96" stroke-dasharray="3 3"/><text x="${R}" y="${yv(REQ)-5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">요구 ${REQ}</text>`;
  const vs=X09_ST.map((s,j)=>{const cx=L+w*(j+.5),k=ks[j],hw=d=>d/mx*w*.44;
    const d=`M${k.map(p=>`${(cx-hw(p[1])).toFixed(1)},${yv(p[0]).toFixed(1)}`).join('L')}L${[...k].reverse().map(p=>`${(cx+hw(p[1])).toFixed(1)},${yv(p[0]).toFixed(1)}`).join('L')}Z`;
    const v=FLW[j][1],pc=X09_pc(s.s,v);
    return `<g class="hv" data-d="c1:${j}"${T(`<b>중앙 ${X09_r(s.med)}</b>${X09_CN[j]} · 가운데 50% ${X09_r(s.q1)}~${X09_r(s.q3)} · 요구 넘은 ${s.up}명`)}>
      <g class="x09-vs" style="--dl:${j*70}ms"><path d="${d}" fill="#dbe6ff" fill-opacity=".75" stroke="#7ea3f5" stroke-width="1"/>
      <rect x="${cx-1.6}" y="${yv(s.q3)}" width="3.2" height="${yv(s.q1)-yv(s.q3)}" rx="1.6" fill="#1f5eff" fill-opacity=".55"/>
      <line x1="${cx-6}" y1="${yv(s.med)}" x2="${cx+6}" y2="${yv(s.med)}" stroke="#0f2a66" stroke-width="1.4"/></g>
      <text x="${cx}" y="${B+20}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#16213a">${X09_CN[j]}</text>
      <text x="${cx}" y="${B+34}" text-anchor="middle" font-size="9.5" font-weight="600" fill="${pc<=25?'#1f5eff':'#858c96'}">상위 ${pc}%</text></g>
     <g class="hv x09-me" style="--dl:${800+j*60}ms" data-d="c1:${j}-me"${T(`<b>상위 ${pc}%</b>윤태오 ${v} · ${X09_CN[j]} ${X09_rk(s.s,v)}위 / 48명`)}>
      <circle cx="${cx}" cy="${yv(v)}" r="4.4" fill="#16213a" stroke="#fff" stroke-width="1.5"/>
      <text x="${cx+8}" y="${yv(v)+3.5}" font-size="10" font-weight="700" fill="#16213a" paint-order="stroke" stroke="#fff" stroke-width="3">${v}</text></g>`}).join('');
  return `<svg viewBox="0 0 440 290">${g}${vs}</svg>`;
}
function c1(){
  return `<section class="pn" data-p="c1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>역량별 분포</h3><div class="r"><span class="flt">48명</span></div></div>
   <div class="x09-lg"><span class="lgd"><i class="x09-kv"></i>48명 분포</span><span class="lgd"><i class="k1"></i>윤태오</span><span class="lgd"><i class="x09-kr"></i>요구 ${REQ}</span></div>
   <div class="x09-sv">${X09_vio()}</div>
  </section>`;
}

/* ── c2 박스 플롯: 어느 역량에서 지원자끼리 차이가 커요? ── */
function X09_box(o){
  const L=84,R=386,T0=30,rh=35,yv=i=>T0+rh*(i+.5),sx=v=>L+(v-45)/55*(R-L),B=T0+rh*6;
  const ord=X09_CN.map((_,j)=>j);if(o)ord.sort((a,b)=>X09_ST[b].iq-X09_ST[a].iq);
  const wid=ord.reduce((a,j)=>X09_ST[j].iq>X09_ST[a].iq?j:a,ord[0]);
  let g=X09_ax(sx,T0-6,B,45,100,5,1,B+16);
  g+=`<text x="${R+46}" y="${T0-12}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">가운데 50% 폭</text>`;
  g+=`<line x1="${sx(REQ)}" y1="${T0-8}" x2="${sx(REQ)}" y2="${B}" stroke="#858c96" stroke-dasharray="3 3"/><text x="${sx(REQ)}" y="${T0-12}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#858c96">요구 ${REQ}</text>`;
  const rows=ord.map((j,i)=>{const s=X09_ST[j],y=yv(i),v=FLW[j][1],out=s.s.filter(x=>x<s.lo||x>s.hi);
    return `<g class="hv" data-d="c2:${j}"${T(`<b>${X09_r(s.q1)}~${X09_r(s.q3)}</b>${X09_CN[j]} · 중앙 ${X09_r(s.med)} · 낮음 ${s.min} · 높음 ${s.max}`)}>
     <rect x="0" y="${y-rh/2}" width="${R+48}" height="${rh}" fill="transparent"/>
     <text x="4" y="${y+3.8}" font-size="10.5" font-weight="700" fill="#16213a">${X09_CN[j]}</text>
     <g class="x09-br" style="--dl:${i*70}ms">
      <line x1="${sx(s.lo)}" y1="${y}" x2="${sx(s.hi)}" y2="${y}" stroke="#9db8f7" stroke-width="1"/>
      <line x1="${sx(s.lo)}" y1="${y-5}" x2="${sx(s.lo)}" y2="${y+5}" stroke="#9db8f7" stroke-width="1"/><line x1="${sx(s.hi)}" y1="${y-5}" x2="${sx(s.hi)}" y2="${y+5}" stroke="#9db8f7" stroke-width="1"/>
      <rect x="${sx(s.q1)}" y="${y-8}" width="${sx(s.q3)-sx(s.q1)}" height="16" rx="3" fill="#eef3ff" stroke="#7ea3f5" stroke-width="1"/>
      <line x1="${sx(s.med)}" y1="${y-8}" x2="${sx(s.med)}" y2="${y+8}" stroke="#0f2a66" stroke-width="1.6"/>
      ${out.map(x=>`<circle cx="${sx(x)}" cy="${y}" r="2.2" fill="#fff" stroke="#9db8f7" stroke-width="1"/>`).join('')}</g>
     <text x="${R+46}" y="${y+3.8}" text-anchor="end" font-size="10.5" font-weight="${j===wid?750:600}" fill="${j===wid?'#1f5eff':'#858c96'}">${X09_r(s.iq)}점</text></g>
     <g class="hv x09-me" style="--dl:${700+i*60}ms" data-d="c2:${j}"${T(`<b>${v}</b>윤태오 · ${X09_CN[j]} · ${v>=s.q3?'위 25% 안':v>=s.med?'중앙 위':'중앙 아래'}`)}><circle cx="${sx(v)}" cy="${y}" r="4.2" fill="#16213a" stroke="#fff" stroke-width="1.5"/></g>`}).join('');
  return `<svg viewBox="0 0 440 ${B+24}">${g}${rows}</svg>`;
}
function c2(){
  return `<section class="pn" data-p="c2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>역량별 퍼짐</h3><div class="r"><div class="tg x09-bt"><button class="on" data-k="0">역량 순</button><button data-k="1">퍼짐 큰 순</button></div></div></div>
   <div class="x09-lg"><span class="lgd"><i class="x09-kb"></i>가운데 50%</span><span class="lgd"><i class="k1"></i>윤태오</span><span class="lgd"><i class="x09-kr"></i>요구 ${REQ}</span></div>
   <div class="x09-sv x09-bx">${X09_box(0)}</div>
  </section>`;
}

/* ── c3 리지라인: 이번 지원자 수준은 지난 공고와 비교해 어때요? ── */
function X09_ridge(sel=-1,W=440){
  const L=104,R=W-12,sx=v=>L+(v-45)/55*(R-L),bs=[82,142,202,262],H=74;
  const ks=X09_CO.map(c=>X09_kde(c[1],44,96,64,3)),mx=Math.max(...ks.flat().map(p=>p[1]));
  let g=X09_ax(sx,22,bs[3],50,95,5,1,bs[3]+18);
  const rows=X09_CO.map((c,i)=>{const k=ks[i],b=bs[i],cur=i===3,s=X09_stat(c[1]),hy=d=>b-d/mx*H;
    const d=`M${sx(44)},${b}L${k.map(p=>`${sx(p[0]).toFixed(1)},${hy(p[1]).toFixed(1)}`).join('L')}L${sx(96)},${b}Z`;
    const pc=cur?X09_pc(c[1],X09_MV):X09_pc(c[1].concat(X09_MV),X09_MV),md=k.reduce((a,p)=>Math.abs(p[0]-s.med)<Math.abs(a[0]-s.med)?p:a);
    const on=sel===i;
    return `<g class="hv" data-d="c3:${i}"${T(`<b>중앙 ${X09_r(s.med)}</b>${c[0]} · ${c[1].length}명 · 윤태오 ${X09_MV}면 상위 ${pc}%`)}>
     <g class="x09-rg" style="--dl:${i*140}ms"><path d="${d}" fill="${cur?'#dbe6ff':on?'#e3e3fa':'#eef3ff'}" fill-opacity="${cur?.92:.9}" stroke="${cur?'#1f5eff':on?'#5b5bd6':'#9db8f7'}" stroke-width="${cur?1.4:1}"/>
     <line x1="${sx(s.med)}" y1="${b}" x2="${sx(s.med)}" y2="${hy(md[1])}" stroke="${cur?'#0f2a66':'#9db8f7'}" stroke-width="1"/></g>
     <line x1="${L}" y1="${b}" x2="${R}" y2="${b}" stroke="#dfe4ea"/>
     <text x="4" y="${b-12}" font-size="10.5" font-weight="${cur?750:650}" fill="${cur?'#0f2a66':'#16213a'}">${c[0]}</text>
     <text x="4" y="${b+1}" font-size="9.5" font-weight="600" fill="#858c96">${c[1].length}명 · 중앙 ${X09_r(s.med)}</text>
     <text x="${R}" y="${b-6}" text-anchor="end" font-size="9.5" font-weight="700" fill="${cur?'#16213a':'#50575f'}" paint-order="stroke" stroke="#fff" stroke-width="3">상위 ${pc}%</text></g>`}).join('');
  const mx2=sx(X09_MV);
  const yl=`<g class="x09-yl"><line x1="${mx2}" y1="18" x2="${mx2}" y2="${bs[3]}" stroke="#16213a" stroke-opacity=".7" stroke-width="1"/>
    <rect x="${mx2-30}" y="2" width="60" height="16" rx="8" fill="#16213a"/><text x="${mx2}" y="13.5" text-anchor="middle" font-size="9.5" font-weight="700" fill="#fff">윤태오 ${X09_MV}</text>
    ${bs.map(b=>`<circle cx="${mx2}" cy="${b}" r="2.6" fill="#16213a" stroke="#fff" stroke-width="1.2"/>`).join('')}</g>`;
  return `<svg viewBox="0 0 ${W} 290">${g}${rows}${yl}</svg>`;
}
function c3(){
  return `<section class="pn" data-p="c3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지난 공고와 비교</h3><div class="r"><span class="flt">종합 점수</span></div></div>
   <div class="x09-lg"><span class="lgd"><i class="x09-kv"></i>이번 공고</span><span class="lgd"><i class="x09-kb"></i>지난 공고</span><span class="lgd"><i class="k1"></i>윤태오</span></div>
   <div class="x09-sv">${X09_ridge()}</div>
  </section>`;
}

/* ── c4 지터 스트립: 48명 한 사람 한 사람은 어디에 있어요? ── */
const X09_SG={L:78,R:398,T0:22,rh:40};
const X09_SP=(()=>{const {L,R,T0,rh}=X09_SG,sx=v=>L+(v-45)/55*(R-L);
  return X09_M.map((r,p)=>r.map((v,j)=>[+(sx(v)+(X09_R()-.5)*2.4).toFixed(1),+(T0+rh*(j+.5)+(p===0?0:(X09_R()-.5)*24)).toFixed(1)]))})();
const X09_trace=p=>X09_SP[p].map(q=>q.join(',')).join(' ');
function X09_strip(sel=0){
  const {L,R,T0,rh}=X09_SG,sx=v=>L+(v-45)/55*(R-L),B=T0+rh*6;
  let g=X09_ax(sx,T0-6,B,45,100,5,1,B+16);
  g+=`<line x1="${sx(REQ)}" y1="${T0-10}" x2="${sx(REQ)}" y2="${B}" stroke="#858c96" stroke-dasharray="3 3"/><text x="${sx(REQ)}" y="${T0-12}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#858c96">요구 ${REQ}</text>`;
  g+=X09_CN.map((c,j)=>{const y=T0+rh*(j+.5),s=X09_ST[j],v=X09_M[sel][j];return `<line x1="${L}" y1="${y+rh/2}" x2="${R}" y2="${y+rh/2}" stroke="#eef1f5"/><text x="4" y="${y+3.8}" font-size="10.5" font-weight="700" fill="#16213a">${c}</text>
    <text class="x09-tn" data-j="${j}" x="${R+38}" y="${y+3.8}" text-anchor="end" font-size="10" font-weight="700" fill="#16213a">${v}<tspan font-size="9" font-weight="600" fill="#858c96"> · ${X09_rk(s.s,v)}위</tspan></text>`}).join('');
  const dots=[];X09_M.forEach((r,p)=>{if(p===sel)return;r.forEach((v,j)=>{const q=X09_SP[p][j];
    dots.push(`<circle class="x09-sd hv" data-pi="${p}" style="--dl:${(j*48+p)%96*9}ms" cx="${q[0]}" cy="${q[1]}" r="2.7" fill="${v>=REQ?'#7ea3f5':'#bdbdf0'}" fill-opacity=".9"${T(`<b>${v}</b>${X09_NM(p)} · ${X09_CN[j]}`)} data-d="c4:${p}-${j}"/>`)})});
  const me=X09_M[sel].map((v,j)=>{const q=X09_SP[sel][j];return `<circle class="x09-sd x09-on hv" data-pi="${sel}" style="--dl:${900+j*60}ms" cx="${q[0]}" cy="${q[1]}" r="4.4" fill="#16213a" stroke="#fff" stroke-width="1.5"${T(`<b>${v}</b>${X09_NM(sel)} · ${X09_CN[j]} · ${X09_rk(X09_ST[j].s,v)}위`)} data-d="c4:${sel}-${j}"/>`}).join('');
  return `<svg viewBox="0 0 440 ${B+24}">${g}<polyline class="x09-tr" points="${X09_trace(sel)}" fill="none" stroke="#16213a" stroke-opacity=".55" stroke-width="1"/>${dots.join('')}${me}</svg>`;
}
function c4(){
  return `<section class="pn" data-p="c4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>48명 한 사람씩</h3><div class="r"><span class="flt">점 하나 = 한 사람</span></div></div>
   <div class="x09-lg"><span class="lgd"><i class="x09-ku"></i>요구 넘음</span><span class="lgd"><i class="x09-kl"></i>요구 아래</span><span class="lgd"><i class="k1"></i>윤태오</span></div>
   <div class="x09-sv">${X09_strip(0)}</div>
  </section>`;
}

/* ── c5 히스토그램 + 누적 곡선: 윤태오는 상위 몇 %예요? ── */
const X09_E0=48,X09_BW=3,X09_NB=14;
const X09_BIN=Array.from({length:X09_NB},(_,i)=>{const a=X09_E0+i*X09_BW,b=a+X09_BW;return {a,b,n:X09_TOT.filter(v=>v>=a&&v<b).length,ge:X09_TOT.filter(v=>v>=a).length}});
const X09_MB=X09_BIN.findIndex(b=>X09_MV>=b.a&&X09_MV<b.b);
const X09_who=b=>{const o=[];X09_TOP.forEach(t=>{if(t[0]>=b.a&&t[0]<b.b)o.push(t)});const rest=X09_TOT.filter(v=>v>=b.a&&v<b.b).length-o.length;return {o,rest}};
function X09_hist(sel=-1,W=900,H=250){
  const L=44,R=W-52,T0=26,B=H-38,ex=X09_E0+X09_BW*X09_NB,sx=v=>L+(v-X09_E0)/(ex-X09_E0)*(R-L),mn=Math.max(...X09_BIN.map(b=>b.n)),top=Math.ceil(mn/2)*2+2,sy=n=>B-n/top*(B-T0),sp=p=>B-p/100*(B-T0);
  let g='';for(let n=0;n<=top;n+=2)g+=`<line x1="${L}" y1="${sy(n)}" x2="${R}" y2="${sy(n)}" stroke="${n?'#eef1f5':'#c3cad2'}"/><text x="${L-9}" y="${sy(n)+3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#adb4bc">${n}</text>`;
  g+=[0,50,100].map(p=>`<text x="${R+9}" y="${sp(p)+3.5}" font-size="10" font-weight="600" fill="#7ea3f5">${p}%</text>`).join('');
  g+=`<text x="${L-9}" y="${T0-12}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">명</text><text x="${R+9}" y="${T0-12}" font-size="9.5" font-weight="600" fill="#7ea3f5">위에서부터</text>`;
  for(let e=X09_E0;e<=ex;e+=X09_BW)g+=`<text x="${sx(e)}" y="${B+17}" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${e}</text>`;
  g+=`<line x1="${sx(REQ)}" y1="${T0-8}" x2="${sx(REQ)}" y2="${B}" stroke="#858c96" stroke-dasharray="3 3"/><text x="${sx(REQ)-6}" y="${T0-12}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">요구 ${REQ}</text>`;
  const bw=sx(X09_E0+X09_BW)-sx(X09_E0);
  const bars=X09_BIN.map((b,i)=>{const me=i===X09_MB,on=sel===i,x=sx(b.a)+2,h=B-sy(b.n),c=me?'#1f5eff':b.a>=REQ?'#9db8f7':'#dbe6ff';
    return `<g class="hv" data-d="c5:${i}"${T(`<b>${b.n}명</b>${b.a}~${b.b-1}점 · ${b.a}점 이상 ${b.ge}명 (상위 ${X09_r(b.ge/48*100)}%)`)}>
     <rect x="${sx(b.a)}" y="${T0}" width="${bw}" height="${B-T0}" fill="${on?'rgba(31,94,255,.06)':'transparent'}"/>
     ${b.n?`<rect class="x09-hb" style="--dl:${i*45}ms" x="${x}" y="${sy(b.n)}" width="${bw-4}" height="${h}" rx="2.5" fill="${c}"${on&&!me?' stroke="#0f2a66" stroke-width="1"':''}/>
     <text x="${x+(bw-4)/2}" y="${sy(b.n)-6}" text-anchor="middle" font-size="10" font-weight="${me?750:600}" fill="${me?'#0f2a66':'#858c96'}">${b.n}</text>`:''}</g>`}).join('');
  const pts=[];for(let e=X09_E0;e<=ex;e+=X09_BW){const n=X09_TOT.filter(v=>v>=e).length;pts.push([sx(e),sp(n/48*100),e,n])}
  const cv=`<polyline class="x09-cv" pathLength="1" stroke-dasharray="1 1" points="${pts.map(p=>p[0].toFixed(1)+','+p[1].toFixed(1)).join(' ')}" fill="none" stroke="#0f2a66" stroke-width="1.4" stroke-linejoin="round"/>`
    +pts.map(p=>`<circle class="hv x09-cp" cx="${p[0]}" cy="${p[1]}" r="2.8" fill="#fff" stroke="#0f2a66" stroke-width="1.2"${T(`<b>상위 ${X09_r(p[3]/48*100)}%</b>${p[2]}점 이상 ${p[3]}명`)} data-d="c5:${Math.min(X09_NB-1,(p[2]-X09_E0)/X09_BW)}"/>`).join('');
  const mn2=X09_TOT.filter(v=>v>=X09_MV).length,mp=X09_r(mn2/48*100),mx=sx(X09_MV+.5),my=sp(mn2/48*100);
  const me=`<g class="hv x09-cp" data-d="c5:${X09_MB}"${T(`<b>상위 ${mp}%</b>윤태오 ${X09_MV} · 48명 중 ${X09_rk(X09_TOT,X09_MV)}번째`)}>
    <line x1="${mx}" y1="${my}" x2="${mx}" y2="${B}" stroke="#16213a" stroke-opacity=".6" stroke-width="1"/>
    <circle cx="${mx}" cy="${my}" r="4.6" fill="#16213a" stroke="#fff" stroke-width="1.5"/>
    <rect x="${mx-104}" y="${my-9}" width="94" height="18" rx="9" fill="#16213a"/><text x="${mx-57}" y="${my+3.6}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">윤태오 · 상위 ${mp}%</text></g>`;
  return `<svg viewBox="0 0 ${W} ${H}">${g}${bars}${cv}${me}</svg>`;
}
function c5(){
  const rk=X09_rk(X09_TOT,X09_MV),pc=X09_pc(X09_TOT,X09_MV);
  return `<section class="pn wide" data-p="c5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>종합 점수 분포</h3><div class="r"><span class="lgd"><i class="x09-kb"></i>3점 구간 인원</span><span class="lgd"><i class="x09-kc"></i>위에서부터 누적</span><span class="lgd"><i class="k1"></i>윤태오</span></div></div>
   <div class="x09-hw">
    <div class="x09-hl">
     <div class="big"><div class="hv" data-d="c5:${X09_MB}"${T(`<b>${rk}번째</b>48명 중 · 종합 ${X09_MV}`)}><b>${pc}<span class="u">%</span></b><small>상위 · 48명 중 <b>${rk}번째</b></small></div></div>
     <div class="x09-kv2">
      <div class="hv" data-d="c5:${X09_BIN.findIndex(b=>b.a<=REQ&&REQ<b.b)}"${T(`<b>${X09_TS.up}명</b>요구 ${REQ}점 이상`)}><span>요구 ${REQ} 넘은 사람</span><b>${X09_TS.up}명</b></div>
      <div class="hv" data-d="c5:${X09_MB}"${T(`<b>${X09_r(X09_TS.q1)}~${X09_r(X09_TS.q3)}</b>48명 가운데 50%`)}><span>가운데 50%</span><b>${X09_r(X09_TS.q1)}~${X09_r(X09_TS.q3)}</b></div>
     </div>
    </div>
    <div class="x09-sv" style="margin-top:0">${X09_hist()}</div>
   </div>
  </section>`;
}

/* ── 아이콘 글리프 ── */
Object.assign(PIC,{
 c1:'<path d="M7 4c-2.5 4-2.5 6 0 8s2.5 4 0 8c-2.5-4-2.5-6 0-8s2.5-4 0-8z"/><path d="M17 6c-3 3-3 5 0 7s3 4 0 7c-3-3-3-5 0-7s3-4 0-7z"/><circle cx="17" cy="10" r="1.5" fill="currentColor"/>',
 c2:'<path d="M3.5 7h3M13.5 7h3M3.5 17h5M15.5 17h5" stroke-opacity=".5"/><rect x="6.5" y="5" width="7" height="4" rx="1"/><rect x="8.5" y="15" width="7" height="4" rx="1"/><circle cx="12" cy="17" r="1.3" fill="currentColor"/>',
 c3:'<path d="M3.5 9h17" stroke-opacity=".4"/><path d="M3.5 9c4 0 5-5 8-5s4 5 9 5"/><path d="M3.5 19h17" stroke-opacity=".4"/><path d="M3.5 19c5 0 5-7 9-7s3 7 8 7"/><circle cx="15" cy="12.6" r="1.4" fill="currentColor"/>',
 c4:'<path d="M3.5 7.5h17M3.5 16.5h17" stroke-opacity=".35"/><circle cx="6" cy="6.5" r="1"/><circle cx="9" cy="8.5" r="1"/><circle cx="12" cy="7" r="1"/><circle cx="7.5" cy="16" r="1"/><circle cx="11" cy="17.5" r="1"/><circle cx="17.5" cy="15.5" r="1"/><circle cx="16.5" cy="7.5" r="1.6" fill="currentColor"/>',
 c5:'<path d="M4 20h16" stroke-opacity=".5"/><path d="M5 20v-4h3v4M8.5 20v-8h3v8M12 20v-11h3v11M15.5 20v-6h3v6"/><path d="M4 5c6 0 9 4 16 12" stroke-opacity=".6"/><circle cx="16" cy="12.6" r="1.4" fill="currentColor"/>'
});

/* ── 클릭 상세 ── */
const X09_tb=(rows,mx)=>tbl(['항목','값','점'],rows,mx);
Object.assign(D,{
 c1:k=>{const [a,b]=k.split('-'),j=+a,s=X09_ST[j],v=FLW[j][1],pc=X09_pc(s.s,v);
  return {t:'역량별 분포',s:`${X09_CN[j]} · 윤태오 ${v} · 상위 ${pc}%`,
   h:pipe(['48명 × 역량 6개 점수',['요구 '+REQ]],['역량마다 점수 밀도를 곡선으로',['폭 = 그 점수대 사람 수','막대 = 가운데 50%']],[`윤태오 ${v} · ${X09_rk(s.s,v)}위 / 48명`,[`중앙 ${X09_r(s.med)}`,`요구 넘은 ${s.up}명`]])
   +tbl(['역량','윤태오 점수','점'],X09_CN.map((c,i)=>[c+` <small style="color:var(--g3);font-weight:600">· 중앙 ${X09_r(X09_ST[i].med)} · 상위 ${X09_pc(X09_ST[i].s,FLW[i][1])}%</small>`,FLW[i][1],FLW[i][1],i===j]),100)}},
 c2:k=>{const j=+k,s=X09_ST[j],v=FLW[j][1];
  return {t:'역량별 퍼짐',s:`${X09_CN[j]} · 가운데 50% ${X09_r(s.q1)}~${X09_r(s.q3)}`,
   h:pipe(['48명 × 역량 6개 점수',['요구 '+REQ]],['역량마다 다섯 숫자로 줄이기',['낮음 · 아래 25% · 중앙 · 위 25% · 높음','폭 = 위 25% − 아래 25%']],[`${X09_CN[j]} 폭 ${X09_r(s.iq)}점`,[`윤태오 ${v}`,`벗어난 점 ${s.s.filter(x=>x<s.lo||x>s.hi).length}개`]])
   +X09_tb([['가장 낮음',s.min,s.min],['아래 25%',s.q1,X09_r(s.q1)],['중앙',s.med,X09_r(s.med)],['위 25%',s.q3,X09_r(s.q3)],['가장 높음',s.max,s.max],['윤태오',v,v,true]],100)}},
 c3:k=>{const i=+k,c=X09_CO[i];
  return {t:'지난 공고와 비교',s:`${c[0]} · ${c[1].length}명 · 중앙 ${X09_r(X09_stat(c[1]).med)}`,
   h:pipe(['같은 직군 공고 4개 · 종합 점수',['2025 상반기 ~ 이번']],['공고마다 점수 밀도를 곡선으로',['같은 높이 기준','세로선 = 윤태오 '+X09_MV]],[`이번 공고 중앙 ${X09_r(X09_TS.med)}`,X09_CO.slice(0,3).map(x=>`${x[0]} ${X09_r(X09_stat(x[1]).med)}`)])
   +tbl(['공고','중앙 점수','점'],X09_CO.map((x,n)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· ${x[1].length}명 · 윤태오면 상위 ${n===3?X09_pc(x[1],X09_MV):X09_pc(x[1].concat(X09_MV),X09_MV)}%</small>`,X09_stat(x[1]).med,X09_r(X09_stat(x[1]).med),n===i]),100)}},
 c4:k=>{const [a,b]=k.split('-'),p=+a,j=+b,v=X09_M[p][j];
  return {t:'48명 한 사람씩',s:`${X09_NM(p)} · ${X09_CN[j]} ${v} · ${X09_rk(X09_ST[j].s,v)}위`,
   h:pipe(['48명 × 역량 6개 점수',['점 하나 = 한 사람']],['역량 줄마다 점수 자리에 점 찍기',['겹치지 않게 위아래로 흩기','같은 사람은 선으로 잇기']],[`${X09_NM(p)} · 역량 6개`,X09_CN.map((c,i)=>`${c} ${X09_M[p][i]}`)])
   +tbl(['역량',X09_NM(p)+' 점수','점'],X09_CN.map((c,i)=>[c+` <small style="color:var(--g3);font-weight:600">· ${X09_rk(X09_ST[i].s,X09_M[p][i])}위 / 48명</small>`,X09_M[p][i],X09_M[p][i],i===j]),100)}},
 c5:k=>{const i=+k,b=X09_BIN[i];
  return {t:'종합 점수 분포',s:`${b.a}~${b.b-1}점 · ${b.n}명`,
   h:pipe(['종합 점수 48명',['50~86점']],['3점 구간마다 사람 세기',['막대 = 구간 인원','선 = 위에서부터 누적 비율']],[`윤태오 ${X09_MV} · 상위 ${X09_pc(X09_TOT,X09_MV)}%`,[`48명 중 ${X09_rk(X09_TOT,X09_MV)}번째`,`요구 넘은 ${X09_TS.up}명`]])
   +tbl(['점수 구간','인원','명'],X09_BIN.filter(x=>x.n).map(x=>[`${x.a}~${x.b-1}점 <small style="color:var(--g3);font-weight:600">· 상위 ${X09_r(x.ge/48*100)}%</small>`,x.n,x.n,x===b]),Math.max(...X09_BIN.map(x=>x.n)))}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 c1:k=>{const j=+k.split('-')[0],s=X09_ST[j],v=FLW[j][1],W=720,L=30,R=W-30,cy=96,sx=x=>L+(x-45)/55*(R-L);
  const kd=X09_kde(s.s,s.min-4,s.max+4,90,3.2),m=Math.max(...kd.map(p=>p[1])),hh=d=>d/m*62;
  const d=`M${kd.map(p=>`${sx(p[0]).toFixed(1)},${(cy-hh(p[1])).toFixed(1)}`).join('L')}L${[...kd].reverse().map(p=>`${sx(p[0]).toFixed(1)},${(cy+hh(p[1])).toFixed(1)}`).join('L')}Z`;
  const st={};const dots=s.s.map((x,i)=>{const n=st[x]=(st[x]||0)+1;return `<circle class="x09-vd" style="animation-delay:${i*14}ms" cx="${sx(x)}" cy="${cy+(n%2?1:-1)*Math.floor(n/2)*7}" r="2.6" fill="${x>=REQ?'#1f5eff':'#8f8fe6'}" fill-opacity=".8"/>`}).join('');
  return `<div class="vz x09-vz"><h4>${X09_CN[j]} · 48명 점수 모양<small>점 하나 = 한 사람</small></h4><svg viewBox="0 0 ${W} 200">${X09_ax(sx,20,172,45,100,5,1,190)}
   <path d="${d}" fill="#dbe6ff" fill-opacity=".7" stroke="#7ea3f5"/><rect x="${sx(s.q1)}" y="${cy-3}" width="${sx(s.q3)-sx(s.q1)}" height="6" rx="3" fill="#1f5eff" fill-opacity=".35"/>
   <line x1="${sx(REQ)}" y1="18" x2="${sx(REQ)}" y2="172" stroke="#858c96" stroke-dasharray="3 3"/><text x="${sx(REQ)+5}" y="28" font-size="11" font-weight="600" fill="#858c96">요구 ${REQ}</text>${dots}
   <line x1="${sx(v)}" y1="22" x2="${sx(v)}" y2="${cy}" stroke="#16213a" stroke-width="1"/><circle cx="${sx(v)}" cy="${cy}" r="5.5" fill="#16213a" stroke="#fff" stroke-width="1.8"/>
   <rect x="${sx(v)-62}" y="4" width="124" height="20" rx="10" fill="#16213a"/><text x="${sx(v)}" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">윤태오 ${v} · 상위 ${X09_pc(s.s,v)}%</text></svg></div>`},
 c2:k=>{const j=+k,s=X09_ST[j],v=FLW[j][1],W=720,L=30,R=W-30,cy=92,sx=x=>L+(x-45)/55*(R-L);
  const lab=[[s.min,'낮음'],[s.q1,'아래 25%'],[s.med,'중앙'],[s.q3,'위 25%'],[s.max,'높음']];
  return `<div class="vz x09-vz"><h4>${X09_CN[j]} · 다섯 숫자<small>가운데 50% 폭 ${X09_r(s.iq)}점</small></h4><svg viewBox="0 0 ${W} 200">${X09_ax(sx,30,160,45,100,5,1,182)}
   <line x1="${sx(s.lo)}" y1="${cy}" x2="${sx(s.hi)}" y2="${cy}" stroke="#9db8f7"/><rect x="${sx(s.q1)}" y="${cy-22}" width="${sx(s.q3)-sx(s.q1)}" height="44" rx="6" fill="#eef3ff" stroke="#7ea3f5"/>
   <line x1="${sx(s.med)}" y1="${cy-22}" x2="${sx(s.med)}" y2="${cy+22}" stroke="#0f2a66" stroke-width="2"/>
   ${lab.map((l,i)=>`<text x="${sx(l[0])}" y="${i%2?cy-32:cy-46}" text-anchor="middle" font-size="11" font-weight="650" fill="#50575f">${l[1]} <tspan font-weight="750" fill="#16213a">${X09_r(l[0])}</tspan></text>`).join('')}
   ${s.s.map((x,i)=>`<circle class="x09-vd" style="animation-delay:${i*12}ms" cx="${sx(x)}" cy="${cy+40+(i%3)*6}" r="2.4" fill="${x>=REQ?'#1f5eff':'#8f8fe6'}" fill-opacity=".75"/>`).join('')}
   <circle cx="${sx(v)}" cy="${cy}" r="6" fill="#16213a" stroke="#fff" stroke-width="2"/><text x="${sx(v)}" y="${cy+5}" dx="10" font-size="11" font-weight="750" fill="#16213a" paint-order="stroke" stroke="#fff" stroke-width="3">윤태오 ${v}</text></svg></div>`},
 c3:k=>{const i=+k,W=720,L=30,R=W-30,B=170,sx=x=>L+(x-45)/55*(R-L),a=X09_kde(X09_CO[i][1],44,96,90,3),c=X09_kde(X09_TOT,44,96,90,3),m=Math.max(...a.concat(c).map(p=>p[1])),sy=d=>B-d/m*130;
  const ar=k2=>`M${sx(44)},${B}L${k2.map(p=>`${sx(p[0]).toFixed(1)},${sy(p[1]).toFixed(1)}`).join('L')}L${sx(96)},${B}Z`,same=i===3;
  return `<div class="vz x09-vz"><h4>${same?'이번 공고':X09_CO[i][0]+' vs 이번 공고'} · 종합 점수 모양<small>세로선 = 윤태오 ${X09_MV}</small></h4><svg viewBox="0 0 ${W} 200">${X09_ax(sx,20,B,45,100,5,1,190)}
   ${same?'':`<path d="${ar(a)}" fill="#efeffc" fill-opacity=".8" stroke="#8f8fe6" stroke-dasharray="4 3"/>`}<path d="${ar(c)}" fill="#dbe6ff" fill-opacity=".6" stroke="#1f5eff" stroke-width="1.5"/>
   <line x1="${sx(X09_MV)}" y1="20" x2="${sx(X09_MV)}" y2="${B}" stroke="#16213a" stroke-width="1"/><text x="${sx(X09_MV)+6}" y="32" font-size="11" font-weight="750" fill="#16213a">윤태오 ${X09_MV}</text>
   <text x="${L}" y="34" font-size="11" font-weight="650" fill="#1f5eff">이번 공고 · 중앙 ${X09_r(X09_TS.med)}</text>${same?'':`<text x="${L}" y="50" font-size="11" font-weight="650" fill="#5b5bd6">${X09_CO[i][0]} · 중앙 ${X09_r(X09_stat(X09_CO[i][1]).med)}</text>`}</svg></div>`},
 c4:k=>{const p=+k.split('-')[0];
  return `<div class="vz x09-vz"><h4>${X09_NM(p)} · 역량 6개 자리<small>점 하나 = 한 사람</small></h4>${X09_strip(p)}</div>`},
 c5:k=>{const i=+k,b=X09_BIN[i],w=X09_who(b);
  return `<div class="vz x09-vz"><h4>${b.a}~${b.b-1}점 구간 · ${b.n}명<small>${b.a}점 이상 ${b.ge}명 · 상위 ${X09_r(b.ge/48*100)}%</small></h4>${X09_hist(i,900,250)}
   <div class="x09-chs">${w.o.map(t=>`<span class="${t[1]==='윤태오'?'me':''}">${t[1]} ${t[0]}</span>`).join('')}${w.rest?`<span>지원자 ${w.rest}명</span>`:''}</div></div>`}
});

addIdea({no:'09',id:'s09',name:'48명 분포 읽기',isNew:true,
 desc:'48명 점수가 어떻게 퍼져 있는지 읽어요 · 분포 모양, 다섯 숫자, 지난 공고, 한 사람씩, 상위 몇 %',
 from:[['바이올린 플롯','역량별 분포'],['박스 플롯','역량별 퍼짐'],['리지라인','지난 공고와 비교'],['지터 스트립','48명 한 사람씩'],['히스토그램 + 누적 곡선','종합 점수 분포']],
 body:()=>`<div class="stage">${c1()}${c2()}${c3()}${c4()}${c5()}</div>`,
 init:sec=>{
  // 박스 플롯 정렬
  sec.addEventListener('click',e=>{const b=e.target.closest('.x09-bt button');if(!b)return;$$('.x09-bt button',sec).forEach(x=>x.classList.toggle('on',x===b));$('.x09-bx',sec).innerHTML=X09_box(+b.dataset.k)});
  // 지터 스트립: 가리킨 사람을 역량 6줄에 걸쳐 이어요
  const p4=$('[data-p="c4"]',sec),tr=$('.x09-tr',p4);
  const show=p=>{tr.setAttribute('points',X09_trace(p));$$('.x09-sd',p4).forEach(d=>d.classList.toggle('x09-on',+d.dataset.pi===p));
   $$('.x09-tn',p4).forEach(t=>{const j=+t.dataset.j,v=X09_M[p][j];t.firstChild.textContent=v;t.lastElementChild.textContent=` · ${X09_rk(X09_ST[j].s,v)}위`})};
  p4.addEventListener('mouseover',e=>{const d=e.target.closest('.x09-sd');if(d)show(+d.dataset.pi)});
  p4.addEventListener('mouseleave',()=>show(0));
 }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 c1:{t:['윤태오는 <b>분석력 82점</b>으로 48명 중 <b>상위 25%</b>예요. 여섯 역량 중 가장 앞서요.','문제해결·소통·실행력은 상위 35%, 적응은 42%예요.','<b>협업 64점</b>은 상위 46%로 가운데쯤이고, 요구 70에 6점 모자라요.'],n:'2차에서 협업 갈등을 풀어 본 경험을 물어봐요.',q:'역량마다 48명이 어떻게 퍼져 있고, 윤태오는 어디예요?',r:[['area','바이올린 폭: 그 점수대에 있는 사람 수. 넓을수록 많아요'],['bar','가운데 짧은 막대: 48명 중 가운데 50% 범위'],['me','진한 점: 윤태오 점수, 아래 숫자는 상위 몇 %'],['dash','가로 점선: 요구 70점']],f:'진한 점이 바이올린 위쪽 끝에 가까운 역량',c:'모양의 높이가 아니라 폭이 사람 수예요. 색에는 점수 뜻이 없어요.'},
 c2:{t:['여섯 역량 모두 가운데 50%의 폭이 <b>15~16점</b>이라 퍼진 정도가 비슷해요.','<b>분석력</b>과 문제해결이 16점으로 가장 넓게 갈려요. 분석력 가운데 50%는 66~82점이에요.','<b>협업</b>은 중앙값 63점으로 가장 낮고, 요구 70을 넘은 사람이 <b>13명</b>뿐이에요.'],n:'협업은 지원자 대부분이 낮으니 2차 질문에 공통으로 넣어요.',q:'어느 역량에서 지원자끼리 차이가 커요?',r:[['band','상자: 가운데 50%가 있는 범위. 길수록 차이가 커요'],['line','상자 안 세로선: 중앙값, 양옆 선: 낮은 쪽~높은 쪽 끝'],['me','진한 점: 윤태오 점수'],['dot','빈 점: 다른 사람들과 멀리 떨어진 점수']],f:'오른쪽 "가운데 50% 폭" 숫자가 가장 큰 역량(블루)',c:'폭이 크다고 그 역량이 나쁜 게 아니에요. 사람마다 갈린다는 뜻이에요.'},
 c3:{t:['이번 공고 종합 중앙값은 <b>67점</b>이에요. 2025 상반기(63점), 하반기(65점)보다 높아요.','2026 상반기(68점)와는 비슷해요.','윤태오 82점은 이번 공고에서 <b>상위 10%</b>, 지난 공고였다면 상위 2~4%예요.'],n:'지원자 수준이 오른 만큼 2차 질문을 더 깊게 짜요.',q:'이번 지원자 수준은 지난 공고와 비교해 어때요?',r:[['area','물결 하나: 공고 하나의 종합 점수 분포. 맨 아래가 이번 공고'],['line','물결 안 짧은 선: 그 공고의 중앙값'],['me','세로선: 윤태오 82점'],['dot','오른쪽 %: 윤태오가 그 공고에 있었다면 상위 몇 %']],f:'이번 공고 물결이 지난 공고보다 오른쪽에 있는지',c:'공고마다 인원이 달라요. 지난 공고 %는 가정한 값이에요.'},
 c4:{t:['윤태오의 점 6개는 대부분 요구 70 오른쪽에 있고, <b>협업 64점</b>만 왼쪽에 있어요.','분석력 82점은 48명 중 <b>12위</b>예요. 다른 역량은 17~22위예요.','요구 아래 점(보라)은 협업 줄에 가장 많아요. 48명 중 35명이에요.'],n:'박서연·김하린 점을 가리켜 윤태오와 어느 줄에서 엇갈리는지 봐요.',q:'48명 한 사람 한 사람은 역량마다 어디에 있어요?',r:[['dot','점 하나: 지원자 1명의 그 역량 점수. 위아래 흔들림에는 뜻이 없어요'],['me','진한 점과 선: 윤태오의 6개 역량을 이은 것'],['dash','세로 점선: 요구 70점'],['dot','블루 점은 요구 넘음, 옅은 보라 점은 요구 아래']],f:'점을 가리키면 그 사람의 6개 점이 선으로 이어져요',c:'같은 줄에서 위아래 위치는 겹치지 않게 흩은 것뿐이에요.'},
 c5:{t:['윤태오 종합 <b>82점</b>은 48명 중 <b>5번째</b>, <b>상위 10%</b>예요.','가운데 50%는 61~73점이라 그보다 9점 이상 높아요.','요구 70을 넘은 사람은 <b>19명</b>이에요.'],n:'상위권이니 강점을 검증하는 질문 위주로 2차를 짜요.',q:'윤태오는 종합 점수로 상위 몇 %예요?',r:[['bar','막대: 3점 구간마다 사람 수'],['line','곡선: 그 점수 이상인 사람의 비율(오른쪽 %)'],['me','진한 점과 칩: 윤태오 82점, 상위 비율'],['dash','점선: 요구 70점']],f:'왼쪽 큰 숫자와 곡선 위 윤태오 칩',c:'상위 %는 이번 48명 안에서의 순서예요. 합격 여부가 아니에요.'}
});
