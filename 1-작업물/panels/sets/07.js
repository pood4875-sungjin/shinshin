/* ══ 07 한 사람 더 깊게 · 역량 안쪽 (윤태오) ══
   a1 롤리팝 · a2 불릿 · a3 백분위 스트립 · a4 동심 진행 링 · a5 선버스트 */
addCSS(`
/* 07 공통 */
.x07-sv{flex:1;display:flex;align-items:center;margin-top:.5em;min-height:0}
.x07-sv svg{width:100%;height:auto;display:block;overflow:visible;font-family:Pretendard,sans-serif}
.x07-lg{display:flex;flex-wrap:wrap;align-items:center;gap:.3em 0;margin:.55em 0 0 -.6em}
.lgd .x07-kd{background:#1f5eff}
.lgd .x07-kp{background:#5b5bd6}
.lgd .x07-kt{width:.62em;height:.62em;background:#fff;box-shadow:inset 0 0 0 1px #50575f}
.lgd .x07-kq{width:0;height:1em;border-radius:0;border-left:1px dashed #1f5eff}
.lgd .x07-kb{width:2.4em;height:.7em;border-radius:.2em;background:linear-gradient(90deg,#eef1f7 0 25%,#dfe7fb 25% 75%,#ccdafb 75%)}
.lgd .x07-ku{width:.5em;height:.8em;border-radius:.12em;background:#b8cbff}
.lgd .x07-kn{width:.5em;height:.8em;border-radius:.12em;background:#e3e7ef}
.lgd .x07-km{width:.5em;height:1em;border-radius:.12em;background:#16213a}

/* a1 롤리팝 */
.x07-st{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset .9s var(--e) var(--dl)}
.pn:not(.in) .x07-st{stroke-dashoffset:1}
.x07-dt{transition:opacity .45s calc(var(--dl) + .55s)}
.pn:not(.in) .x07-dt{opacity:0}

/* a2 불릿 */
.x07-bw{flex:1;display:flex;flex-direction:column;justify-content:space-between;margin-top:.45em}
.x07-br,.x07-bx{display:grid;grid-template-columns:4.6em 1fr 3.4em;align-items:center;gap:.8em;padding:0 .55em}
.x07-br{height:2.45em;border-radius:.6em;transition:background .2s}
.x07-br.on{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.2)}
.x07-bn{font-size:.68em;font-weight:600;white-space:nowrap}
.x07-bt{position:relative;height:1.25em}
.x07-bt>i{position:absolute;top:0;bottom:0;display:block}
.x07-bt .k0{background:#eef1f7;border-radius:.3em 0 0 .3em}
.x07-bt .k1{background:#dfe7fb}
.x07-bt .k2{background:#ccdafb;border-radius:0 .3em .3em 0}
.x07-bt .x07-bm{left:0;top:50%;bottom:auto;height:.4em;margin-top:-.2em;background:#1f5eff;border-radius:0 .2em .2em 0;transform-origin:left;transition:transform 1s var(--e) var(--dl)}
.x07-bt .x07-bm.lo{background:#5b5bd6}
.pn:not(.in) .x07-bm{transform:scaleX(0)}
.x07-bt .x07-bq{top:-.3em;bottom:-.3em;width:0;border-left:1px solid #1748c8}
.x07-bt .x07-ba{top:50%;bottom:auto;width:.6em;height:.6em;margin:-.3em 0 0 -.3em;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1px #50575f}
.x07-bg{justify-self:end;display:inline-flex;align-items:center;height:1.95em;padding:0 .75em;border-radius:99px;background:#eef3ff;color:#1748c8;font-size:.6em;font-weight:700;font-variant-numeric:tabular-nums;white-space:nowrap}
.x07-bg.lo{background:#f1f1fd;color:#5b5bd6}
.x07-bx{height:1.25em}
.x07-bx div{position:relative;height:100%}
.x07-bx em{position:absolute;top:.15em;transform:translateX(-50%);font-style:normal;font-size:.56em;font-weight:600;color:var(--g3);white-space:nowrap}
.x07-bx em.q{color:#1f5eff}

/* a3 백분위 스트립 */
.x07-pw{flex:1;display:flex;flex-direction:column;justify-content:space-between;margin-top:.5em}
.x07-pr,.x07-px{display:grid;grid-template-columns:6.4em 1fr 6.6em;align-items:center;gap:1.1em;padding:0 .6em}
.x07-pr{height:2.5em;border-radius:.6em}
.x07-pn{display:flex;align-items:baseline;gap:.5em;white-space:nowrap}
.x07-pn b{font-size:.68em;font-weight:600}
.x07-pn small{font-size:.56em;color:var(--g2);font-weight:500}
.x07-ps{position:relative;display:grid;grid-template-columns:repeat(48,1fr);gap:.16em;align-items:center;height:1.7em}
.x07-ps i{display:block;height:.9em;border-radius:.14em;background:#e3e7ef;transition:transform .5s var(--sp) var(--d),opacity .4s var(--d)}
.x07-ps i.up{background:#b8cbff}
.x07-ps i.me{height:1.7em;background:#16213a;border-radius:.18em}
.pn:not(.in) .x07-ps i{transform:scaleY(0);opacity:0}
.x07-ps u{position:absolute;top:-.25em;bottom:-.25em;width:0;border-left:1px dashed #c3cad2;pointer-events:none}
.x07-pv{display:flex;flex-direction:column;align-items:flex-end}
.x07-pv b{font-size:.72em;font-weight:700;color:#1748c8;white-space:nowrap}
.x07-pv b.lo{color:#50575f}
.x07-pv small{font-size:.54em;color:var(--g2);font-weight:500;margin-top:.15em;white-space:nowrap}
.x07-px{height:1.3em}
.x07-px div{position:relative;height:100%}
.x07-px em{position:absolute;top:.1em;transform:translateX(-50%);font-style:normal;font-size:.56em;font-weight:600;color:var(--g3);white-space:nowrap}

/* a4 동심 진행 링 */
.x07-rw{flex:1;display:grid;grid-template-columns:1fr 1.1fr;gap:1.1em;align-items:center;margin-top:.6em}
.x07-rw svg{width:100%;max-width:15em;justify-self:center;display:block;overflow:visible;font-family:Pretendard,sans-serif}
.x07-arc{transition:stroke-dasharray 1.3s var(--e) var(--dl)}
.pn:not(.in) .x07-arc{stroke-dasharray:0 100!important}
.x07-ct{transition:opacity .5s 1s}
.pn:not(.in) .x07-ct{opacity:0}
.x07-rl{display:flex;flex-direction:column;gap:.45em}
.x07-ri{display:grid;grid-template-columns:.7em 1fr auto;align-items:center;gap:.65em;padding:.65em .8em;border-radius:.65em;background:#f5f7fb}
.x07-ri>i{width:.7em;height:.7em;border-radius:50%}
.x07-ri b{display:block;font-size:.68em;font-weight:600}
.x07-ri small{display:block;font-size:.54em;color:var(--g2);font-weight:500;margin-top:.2em;white-space:nowrap}
.x07-ri strong{font-size:1.15em;font-weight:600;letter-spacing:-.03em;text-align:right;line-height:1;font-variant-numeric:tabular-nums}
.x07-ri strong em{display:block;font-style:normal;font-size:.47em;color:var(--g2);font-weight:500;margin-top:.35em;letter-spacing:0}

/* a5 선버스트 */
.x07-sb{flex:1;display:grid;grid-template-columns:1.3fr 1fr;gap:1em;align-items:center;margin-top:.4em}
.x07-sb svg{width:100%;display:block;overflow:visible;font-family:Pretendard,sans-serif}
.x07-sg{transform-origin:150px 150px;transition:transform 1.1s var(--sp),opacity .6s}
.pn:not(.in) .x07-sg{transform:scale(.55) rotate(-40deg);opacity:0}
.x07-so{transform-origin:150px 150px;transition:transform 1.1s var(--sp) .25s,opacity .6s .25s}
.pn:not(.in) .x07-so{transform:scale(.8);opacity:0}
.x07-lw h6{font-size:.62em;font-weight:600;color:var(--g2);margin-bottom:.6em}
.x07-lw{display:flex;flex-direction:column;gap:.4em}
.x07-li{display:grid;grid-template-columns:1fr auto;align-items:center;gap:.6em;padding:.6em .75em;border-radius:.6em;background:#f5f7fb}
.x07-li b{display:block;font-size:.66em;font-weight:600;white-space:nowrap}
.x07-li small{display:block;font-size:.54em;color:var(--g2);font-weight:500;margin-top:.15em}
.x07-li span{height:1.9em;padding:0 .7em;border-radius:99px;display:inline-flex;align-items:center;font-size:.6em;font-weight:700;background:#eef3ff;color:#1748c8}
.x07-li span.lo{background:#f1f1fd;color:#5b5bd6}

/* ── 상세 창 큰 시각화 (rem) ── */
.x07-vsv svg{display:block;width:100%;max-height:22rem;font-family:Pretendard,sans-serif}
.x07-vb{position:relative;height:3.2rem;margin:2.4rem .6rem 2.6rem}
.x07-vb>i{position:absolute;top:0;bottom:0;display:block}
.x07-vb .k0{background:#eef1f7;border-radius:.6rem 0 0 .6rem}.x07-vb .k1{background:#dfe7fb}.x07-vb .k2{background:#ccdafb;border-radius:0 .6rem .6rem 0}
.x07-vb .bm{left:0;top:50%;bottom:auto;height:1rem;margin-top:-.5rem;border-radius:0 .3rem .3rem 0;background:#1f5eff;animation:grow .7s var(--e) both;transform-origin:left}
.x07-vb .bm.lo{background:#5b5bd6}
.x07-vb .bq{top:-.6rem;bottom:-.6rem;width:0;border-left:1.5px solid #1748c8}
.x07-vb .ba{top:50%;bottom:auto;width:1rem;height:1rem;margin:-.5rem 0 0 -.5rem;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1.5px #50575f}
.x07-vb em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.72rem;font-weight:700;white-space:nowrap}
.x07-vb em.t{top:-1.7rem}.x07-vb em.b{bottom:-1.8rem;color:var(--g2);font-weight:650}
.x07-vrs{display:flex;flex-direction:column;gap:.55rem}
.x07-vr{display:grid;grid-template-columns:5.5rem 1fr 3rem;align-items:center;gap:1rem}
.x07-vr b{font-size:.85rem;font-weight:700}
.x07-vr>span{font-size:.95rem;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.x07-vr div{position:relative;height:.7rem;border-radius:99px;background:#eef1f4}
.x07-vr div i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;animation:grow .6s var(--e) both;transform-origin:left}
.x07-vr div u{position:absolute;top:-.3rem;bottom:-.3rem;width:0;border-left:1.5px dashed #1f5eff}
.x07-tls{display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem}
.x07-tl{padding:1rem 1.1rem 1.1rem;border-radius:1rem;background:var(--h);animation:pop .5s var(--sp) both}
.x07-tl small{display:block;font-size:.75rem;font-weight:700;color:rgba(22,33,58,.65)}
.x07-tl b{display:block;font-size:2rem;font-weight:800;letter-spacing:-.04em;margin-top:.35rem;line-height:1}
.x07-tl.lo b{color:#5b5bd6}
.x07-tl.on{box-shadow:inset 0 0 0 1.5px #1f5eff}
`);

/* ── 데이터 ── */
const X07_IMG='../sheet2/img/c1.jpg';
// 역량: 이름, 윤태오, 공고 평균, 48명 하위 25%, 상위 25%
const X07_C=FLW.map((f,i)=>({n:f[0],v:f[1],a:f[2],p25:RNG[i][3],p75:RNG[i][4],i}));
const X07_X=v=>(v-50)/50*100;
const X07_sg=d=>(d>0?'+':d<0?'−':'')+Math.abs(d);
// 48명 안 위치(왼쪽 = 낮음)
const X07_PR=X07_C.map(c=>{
  const v=spread(c.a,c.p25,c.p75).sort((a,b)=>a-b);
  let j=0,b=1e9;v.forEach((x,i)=>{const d=Math.abs(x-c.v);if(d<b){b=d;j=i}});
  v.splice(j,1);const lo=v.filter(x=>x<c.v).length;v.splice(lo,0,c.v);
  const rank=48-lo;return {...c,vals:v,mi:lo,rank,top:Math.max(1,Math.round(rank/48*100))};
});
// 세 단계: 이름, 날짜, 완료 내용, 역량 6개 점수, 48명 평균
const X07_ST=[
 ['역검','12월 14일','214문항 모두 응답',FLW.map(f=>f[1]),68],
 ['영상 면접','12월 14일','질문 6개 모두 답변',[79,75,76,65,72,77],70],
 ['1차 면접','12월 18일','면접관 3명 평가 끝',JS.map(r=>Math.round(r[1].reduce((a,b)=>a+b,0)/3*20)),69]
].map(s=>({n:s[0],d:s[1],c:s[2],cs:s[3],v:Math.round(s[3].reduce((a,b)=>a+b,0)/6),a:s[4]}));
const X07_RC=['#1f5eff','#0f2a66','#22a7f0'];
// 역량 → 하위 요소 3개 (평균 = 역량 점수)
const X07_SUB=[
 ['분석력',[['데이터 해석',86],['가설 세우기',81],['숫자 감각',79]]],
 ['문제해결',[['원인 찾기',80],['대안 만들기',75],['우선순위',73]]],
 ['소통',[['설명력',77],['경청',72],['글쓰기',70]]],
 ['협업',[['역할 나누기',70],['갈등 조율',58],['정보 공유',64]]],
 ['실행력',[['마감 지키기',75],['추진',70],['꼼꼼함',68]]],
 ['적응',[['변화 수용',76],['학습 속도',74],['압박 견디기',66]]]];
const X07_fill=v=>v>=REQ?heat(v):v<65?'#c4c4f3':'#dedefa';
const X07_ann=(cx,cy,r0,r1,a0,a1)=>{const p=(r,a)=>[(cx+r*Math.cos(a)).toFixed(2),(cy+r*Math.sin(a)).toFixed(2)],lg=a1-a0>Math.PI?1:0;
  const [x0,y0]=p(r1,a0),[x1,y1]=p(r1,a1),[x2,y2]=p(r0,a1),[x3,y3]=p(r0,a0);
  return `M${x0} ${y0}A${r1} ${r1} 0 ${lg} 1 ${x1} ${y1}L${x2} ${y2}A${r0} ${r0} 0 ${lg} 0 ${x3} ${y3}Z`};

/* ── a1 롤리팝: 어느 역량이 가장 높아? ── */
function X07_a1(){
  const o=[...X07_C].sort((a,b)=>b.v-a.v),L=78,R=372,x=v=>L+(v-50)/50*(R-L),T0=30,H=34,B=T0+(o.length-1)*H+18;
  let g='';
  for(let v=50;v<=100;v+=5){const m=v%10===0;g+=`<line x1="${x(v)}" y1="${T0-12}" x2="${x(v)}" y2="${B}" stroke="${m?'#e6eaf0':'#f1f3f7'}" stroke-width=".8"/>`;
    if(m)g+=`<text x="${x(v)}" y="${B+14}" text-anchor="middle" font-size="9" font-weight="600" fill="#adb4bc">${v}</text>`}
  const rq=`<line x1="${x(REQ)}" y1="${T0-18}" x2="${x(REQ)}" y2="${B}" stroke="#1f5eff" stroke-opacity=".6" stroke-width=".9" stroke-dasharray="2.5 2.5"/><text x="${x(REQ)+4}" y="${T0-12}" font-size="8.5" font-weight="600" fill="#7ea3f5">요구 ${REQ}</text>`;
  const rows=o.map((c,i)=>{const cy=T0+i*H,lo=c.v<REQ;
    return `<g class="hv" data-d="a1:${c.i}"${T(`<b>${c.v}</b>${c.n} · ${i+1}번째 · 평균 ${c.a}`)} style="--dl:${i*90}ms">
     <rect x="-4" y="${cy-H/2}" width="${R+8}" height="${H}" fill="transparent"/>
     <text x="0" y="${cy+3.6}" font-size="10" font-weight="600" fill="#16213a">${c.n}</text>
     <line class="x07-st" x1="${x(50)}" y1="${cy}" x2="${x(c.v)}" y2="${cy}" stroke="${lo?'#c4c4f3':'#9db8f7'}" stroke-width="1.4" pathLength="1"/>
     <line x1="${x(c.a)}" y1="${cy-6}" x2="${x(c.a)}" y2="${cy+6}" stroke="#50575f" stroke-width=".9"/>
     <circle cx="${x(c.a)}" cy="${cy}" r="2.6" fill="#fff" stroke="#50575f" stroke-width=".9"/>
     <circle class="x07-dt" cx="${x(c.v)}" cy="${cy}" r="5.4" fill="${lo?'#5b5bd6':'#1f5eff'}"/>
     <text class="x07-dt" x="${x(c.v)+10}" y="${cy+3.8}" font-size="10.5" font-weight="700" fill="${lo?'#5b5bd6':'#16213a'}">${c.v}</text>
    </g>`}).join('');
  return `<section class="pn" data-p="a1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>역량 점수 순서</h3><div class="r"><span class="flt">높은 순</span></div></div>
   <div class="x07-lg"><span class="lgd"><i class="x07-kd"></i>윤태오</span><span class="lgd"><i class="x07-kp"></i>요구 아래</span><span class="lgd"><i class="x07-kt"></i>공고 평균</span></div>
   <div class="x07-sv"><svg viewBox="-6 0 392 ${B+20}">${g}${rq}${rows}</svg></div>
  </section>`;
}

/* ── a2 불릿: 어느 역량이 요구에 가장 가까워? ── */
function X07_a2(){
  const o=[...X07_C].sort((a,b)=>Math.abs(a.v-REQ)-Math.abs(b.v-REQ)),X=X07_X;
  const rows=o.map((c,i)=>{const d=c.v-REQ,lo=d<0;
    return `<div class="x07-br hv ${i===0?'on':''}" data-d="a2:${c.i}" style="--dl:${i*80}ms"${T(`<b>${X07_sg(d)}</b>${c.n} ${c.v} · 요구 ${REQ} · 평균 ${c.a}`)}>
     <b class="x07-bn">${c.n}</b>
     <div class="x07-bt"><i class="k0" style="left:0;width:${X(c.p25)}%"></i><i class="k1" style="left:${X(c.p25)}%;width:${X(c.p75)-X(c.p25)}%"></i><i class="k2" style="left:${X(c.p75)}%;right:0"></i>
      <i class="x07-bm ${lo?'lo':''}" style="width:${X(c.v)}%"></i><i class="x07-bq" style="left:${X(REQ)}%"></i><i class="x07-ba" style="left:${X(c.a)}%"></i></div>
     <span class="x07-bg ${lo?'lo':''}">${X07_sg(d)}</span>
    </div>`}).join('');
  return `<section class="pn" data-p="a2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>요구까지 거리</h3><div class="r"><span class="flt">가까운 순</span></div></div>
   <div class="x07-lg"><span class="lgd"><i class="x07-kd"></i>윤태오</span><span class="lgd"><i class="x07-kt"></i>공고 평균</span><span class="lgd"><i class="x07-kb"></i>48명 하위 · 가운데 · 상위</span></div>
   <div class="x07-bw">
    <div class="x07-bx"><span></span><div><em class="q" style="left:${X(REQ)}%">요구 ${REQ}</em></div><span></span></div>
    ${rows}
    <div class="x07-bx"><span></span><div>${[50,60,70,80,90,100].map(v=>`<em style="left:${X(v)}%">${v}</em>`).join('')}</div><span></span></div>
   </div>
  </section>`;
}

/* ── a3 백분위 스트립: 어느 역량에서 48명 앞쪽에 서? ── */
function X07_a3(){
  const o=[...X07_PR].sort((a,b)=>a.rank-b.rank);
  const rows=o.map((c,i)=>`<div class="x07-pr hv" data-d="a3:${c.i}"${T(`<b>${c.rank}위</b>${c.n} ${c.v}점 · 48명 중 상위 ${c.top}%`)}>
    <div class="x07-pn"><b>${c.n}</b><small>${c.v}점</small></div>
    <div class="x07-ps">${c.vals.map((x,j)=>`<i class="${j===c.mi?'me':x>=REQ?'up':''}" style="--d:${i*60+j*9}ms"></i>`).join('')}<u style="left:25%"></u><u style="left:50%"></u><u style="left:75%"></u></div>
    <div class="x07-pv"><b class="${c.top>50?'lo':''}">상위 ${c.top}%</b><small>${c.rank}위 / 48명</small></div>
   </div>`).join('');
  return `<section class="pn wide" data-p="a3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>48명 중 자리</h3>
    <div class="r"><span class="lgd"><i class="x07-km"></i>윤태오</span><span class="lgd"><i class="x07-ku"></i>요구 ${REQ} 넘음</span><span class="lgd"><i class="x07-kn"></i>요구 아래</span></div></div>
   <div class="x07-pw">
    <div class="x07-px"><span></span><div><em style="left:12.5%">하위 25%</em><em style="left:50%">가운데 50%</em><em style="left:87.5%">상위 25%</em></div><span></span></div>
    ${rows}
   </div>
  </section>`;
}

/* ── a4 동심 진행 링: 세 단계 점수가 고르게 나왔어? ── */
function X07_a4(){
  const rs=[84,64,44],c=100,vs=X07_ST.map(s=>s.v),gap=Math.max(...vs)-Math.min(...vs);
  const rings=X07_ST.map((s,i)=>{const r=rs[i],an=(-90+s.a*3.6)*Math.PI/180,x0=c+(r-9)*Math.cos(an),y0=c+(r-9)*Math.sin(an),x1=c+(r+9)*Math.cos(an),y1=c+(r+9)*Math.sin(an);
    return `<g class="hv" data-d="a4:${i}"${T(`<b>${s.v}</b>${s.n} · 48명 평균 ${s.a} · ${s.c}`)}>
     <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#eef1f6" stroke-width="12"/>
     <circle class="x07-arc" cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${X07_RC[i]}" stroke-width="12" stroke-linecap="round" pathLength="100" style="stroke-dasharray:${s.v} 100;--dl:${i*150}ms" transform="rotate(-90 ${c} ${c})"/>
     <line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}" stroke="#16213a" stroke-width="1.1"/>
     <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="transparent" stroke-width="18"/>
    </g>`}).join('');
  const list=X07_ST.map((s,i)=>`<div class="x07-ri hv" data-d="a4:${i}"${T(`<b>${s.v}</b>${s.n} · 평균보다 ${X07_sg(s.v-s.a)}`)}><i style="background:${X07_RC[i]}"></i><div><b>${s.n}</b><small>${s.d} · ${s.c}</small></div><strong>${s.v}<em>평균 ${s.a}</em></strong></div>`).join('');
  return `<section class="pn" data-p="a4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>세 단계 점수</h3><div class="r"><span class="flt">3단계 끝</span></div></div>
   <div class="x07-lg"><span class="lgd"><i class="x07-kd"></i>윤태오 점수</span><span class="lgd"><i class="x07-kq" style="border-left-style:solid;border-color:#16213a"></i>48명 평균</span></div>
   <div class="x07-rw"><svg viewBox="0 0 200 200">${rings}
     <g class="x07-ct"><text x="${c}" y="${c+2}" text-anchor="middle" font-size="24" font-weight="650" fill="#16213a">${gap}<tspan font-size="11" font-weight="600" dx="1">점</tspan></text><text x="${c}" y="${c+17}" text-anchor="middle" font-size="9" font-weight="500" fill="#858c96">단계 사이 차이</text></g></svg>
    <div class="x07-rl">${list}</div></div>
  </section>`;
}

/* ── a5 선버스트: 역량 안에서 어느 하위 요소가 끌어내려? ── */
function X07_a5(){
  const c=150,r0=42,r1=86,o0=89,L=v=>14+(v-55)/35*34,step=Math.PI*2/6,gp=.012;
  let inner='',outer='',lab='';
  X07_SUB.forEach((cp,ci)=>{const a0=-Math.PI/2+ci*step,a1=a0+step,v=X07_C[ci].v,am=(a0+a1)/2;
    inner+=`<path class="hv" d="${X07_ann(c,c,r0,r1,a0+gp,a1-gp)}" fill="${X07_fill(v)}"${T(`<b>${v}</b>${cp[0]} · 하위 요소 3개 평균`)} data-d="a5:${ci}-x"/>`;
    const tc=v>=78?'#fff':'#16213a';
    lab+=`<text x="${(c+64*Math.cos(am)).toFixed(1)}" y="${(c+64*Math.sin(am)).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="650" fill="${tc}" pointer-events="none">${cp[0]}<tspan x="${(c+64*Math.cos(am)).toFixed(1)}" dy="11" font-size="9" font-weight="500" fill-opacity=".75">${v}</tspan></text>`;
    cp[1].forEach((s,si2)=>{const b0=a0+si2*step/3,b1=b0+step/3,bm=(b0+b1)/2,rr=o0+L(s[1]);
      outer+=`<path class="hv" d="${X07_ann(c,c,o0,rr,b0+gp,b1-gp)}" fill="${X07_fill(s[1])}"${T(`<b>${s[1]}</b>${cp[0]} · ${s[0]}`)} data-d="a5:${ci}-${si2}"/>`;
      const inside=L(s[1])>=24,tr=inside?(o0+rr)/2:rr+8;
      lab+=`<text x="${(c+tr*Math.cos(bm)).toFixed(1)}" y="${(c+tr*Math.sin(bm)+3.2).toFixed(1)}" text-anchor="middle" font-size="8.5" font-weight="650" fill="${s[1]<REQ?'#5b5bd6':s[1]>=80&&inside?'#fff':'#16213a'}" pointer-events="none">${s[1]}</text>`})});
  const rq=o0+L(REQ);
  const low=X07_SUB.flatMap((cp,ci)=>cp[1].map((s,si2)=>({c:cp[0],ci,si:si2,n:s[0],v:s[1]}))).sort((a,b)=>a.v-b.v).slice(0,3);
  return `<section class="pn" data-p="a5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>역량 안쪽</h3><div class="r"><span class="flt">하위 요소 18개</span></div></div>
   <div class="x07-sb"><svg viewBox="2 2 296 296">
     <g class="x07-sg">${inner}</g><g class="x07-so">${outer}</g>
     <circle cx="${c}" cy="${c}" r="${rq}" fill="none" stroke="#1f5eff" stroke-opacity=".55" stroke-width=".9" stroke-dasharray="2.5 2.5" pointer-events="none"/>
     <text x="${c+rq*Math.cos(-Math.PI/2+.18)+4}" y="${c+rq*Math.sin(-Math.PI/2+.18)-3}" font-size="8" font-weight="600" fill="#7ea3f5" pointer-events="none">요구 ${REQ}</text>
     ${lab}
     <clipPath id="x07ph"><circle cx="${c}" cy="${c}" r="30"/></clipPath>
     <image href="${X07_IMG}" x="${c-30}" y="${c-30}" width="60" height="60" clip-path="url(#x07ph)" preserveAspectRatio="xMidYMid slice"/>
     <circle cx="${c}" cy="${c}" r="30" fill="none" stroke="#fff" stroke-width="1"/>
    </svg>
    <div class="x07-lw"><h6>낮은 하위 요소</h6>${low.map(l=>`<div class="x07-li hv" data-d="a5:${l.ci}-${l.si}"${T(`<b>${l.v}</b>${l.c} · ${l.n}`)}><div><b>${l.n}</b><small>${l.c}</small></div><span class="${l.v<REQ?'lo':''}">${l.v}</span></div>`).join('')}</div>
   </div>
  </section>`;
}

/* ── 클릭 상세 ── */
Object.assign(D,{
 a1:k=>{const c=X07_C[+k],o=[...X07_C].sort((a,b)=>b.v-a.v),r=o.indexOf(c)+1;
  return {t:'역량 점수 순서',s:`${c.n} ${c.v}점 · 6개 중 ${r}번째`,
  h:pipe(['역검 214문항 · 영상 답변 6개',['역량 6개 점수']],['높은 순으로 줄 세우기',['점 = 윤태오','흰 점 = 공고 평균']],[`${o[0].n} ${o[0].v} 가장 높아요`,[`${o[5].n} ${o[5].v} · 요구 아래`]])
   +tbl(['역량','윤태오 점수','점'],o.map(x=>[x.n+` <small style="color:var(--g3);font-weight:600">· 평균 ${x.a}</small>`,x.v,x.v,x===c]),100)}},
 a2:k=>{const c=X07_C[+k],o=[...X07_C].sort((a,b)=>Math.abs(a.v-REQ)-Math.abs(b.v-REQ));
  return {t:'요구까지 거리',s:`${c.n} ${c.v}점 · 요구 ${REQ}에서 ${X07_sg(c.v-REQ)}`,
  h:pipe(['역량 6개 점수',['요구 수준 '+REQ,'48명 구간']],['점수 − 요구, 거리 가까운 순',['띠 = 48명 하위 · 가운데 · 상위']],[`${o[0].n} ${X07_sg(o[0].v-REQ)} · 가장 가까워요`,['협업 −6 · 요구 아래']])
   +tbl(['역량','요구와 거리','점'],o.map(x=>[x.n+` <small style="color:var(--g3);font-weight:600">· ${x.v}점</small>`,Math.abs(x.v-REQ),X07_sg(x.v-REQ),x===c]),15)}},
 a3:k=>{const c=X07_PR[+k],o=[...X07_PR].sort((a,b)=>a.rank-b.rank);
  return {t:'48명 중 자리',s:`${c.n} ${c.v}점 · ${c.rank}위 · 상위 ${c.top}%`,
  h:pipe(['48명 × 역량 6개',['윤태오 점수']],['역량마다 낮은 순으로 48칸에 줄 세우기',['칸 하나 = 한 사람','파랑 = 요구 넘음']],[`${o[0].n} 상위 ${o[0].top}% · 가장 앞`,[`${o[5].n} 상위 ${o[5].top}%`]])
   +tbl(['역량','순위 (48명 중)','위'],o.map(x=>[x.n+` <small style="color:var(--g3);font-weight:600">· 상위 ${x.top}%</small>`,49-x.rank,x.rank+'위',x===c]),48)}},
 a4:k=>{const s=X07_ST[+k];
  return {t:'세 단계 점수',s:`${s.n} ${s.v}점 · 48명 평균 ${s.a}`,
  h:pipe(['역검 · 영상 면접 · 1차 면접',['단계마다 역량 6개']],['단계마다 역량 6개 평균',['링 길이 = 점수','검은 눈금 = 48명 평균']],[`${s.n} ${s.v} · 평균보다 ${X07_sg(s.v-s.a)}`,[s.d,s.c]])
   +tbl(['역량',s.n+' 점수','점'],CN.map((n,j)=>[n,s.cs[j],s.cs[j],false]),100)}},
 a5:k=>{const [a,b]=k.split('-'),ci=+a,cp=X07_SUB[ci],si2=b==='x'?-1:+b,v=si2<0?X07_C[ci].v:cp[1][si2][1];
  return {t:'역량 안쪽',s:`${cp[0]}${si2<0?'':' · '+cp[1][si2][0]} ${v}점`,
  h:pipe(['역검 214문항',['역량 6개 × 하위 요소 3개']],['안쪽 = 역량, 바깥 = 하위 요소',['바깥 길이 = 점수','점선 = 요구 '+REQ]],[`${cp[0]} 안에서 ${[...cp[1]].sort((x,y)=>x[1]-y[1])[0][0]} 가장 낮아요`,cp[1].map(s=>s[0]+' '+s[1])])
   +tbl(['하위 요소',cp[0]+' 안 점수','점'],cp[1].map((s,j)=>[s[0],s[1],s[1],j===si2]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 a1:k=>{const sel=+k,B=130,u=6.2;
  const cols=X07_C.map((c,i)=>{const x=60+i*100,d=c.v-REQ,y=B-d*u,lo=d<0,on=i===sel;
   return `${on?`<rect x="${x-40}" y="18" width="80" height="196" rx="12" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.2)"/>`:''}
    <line x1="${x}" y1="${B}" x2="${x}" y2="${y}" stroke="${lo?'#8484e2':'#7ea3f5'}" stroke-width="2"/>
    <circle cx="${x}" cy="${y}" r="9" fill="${lo?'#5b5bd6':'#1f5eff'}"/>
    <text x="${x}" y="${lo?y+24:y-15}" text-anchor="middle" font-size="14" font-weight="800" fill="${lo?'#5b5bd6':'#16213a'}">${X07_sg(d)}</text>
    <text x="${x}" y="232" text-anchor="middle" font-size="12" font-weight="700" fill="#16213a">${c.n}</text>`}).join('');
  return `<div class="vz"><h4>요구 ${REQ}에서 얼마나 떨어졌나<small>위 = 요구 넘음 · 아래 = 요구 아래</small></h4><div class="x07-vsv"><svg viewBox="0 0 620 244">
   <line x1="10" y1="${B}" x2="610" y2="${B}" stroke="#1748c8" stroke-width="1.2" stroke-dasharray="4 3"/><text x="610" y="${B-6}" text-anchor="end" font-size="11" font-weight="700" fill="#1f5eff">요구 ${REQ}</text>${cols}</svg></div></div>`},
 a2:k=>{const c=X07_C[+k],X=X07_X,lo=c.v<REQ;
  return `<div class="vz"><h4>${c.n} · 불릿<small>막대 = 윤태오 · 세로선 = 요구 · 흰 점 = 평균</small></h4>
   <div class="x07-vb"><i class="k0" style="left:0;width:${X(c.p25)}%"></i><i class="k1" style="left:${X(c.p25)}%;width:${X(c.p75)-X(c.p25)}%"></i><i class="k2" style="left:${X(c.p75)}%;right:0"></i>
    <i class="bm ${lo?'lo':''}" style="width:${X(c.v)}%"></i><i class="bq" style="left:${X(REQ)}%"></i><i class="ba" style="left:${X(c.a)}%"></i>
    <em class="t" style="left:${X(c.v)}%;color:${lo?'#5b5bd6':'#1f5eff'}">윤태오 ${c.v}</em><em class="t" style="left:${X(REQ)}%;top:-3.2rem;color:#1748c8">요구 ${REQ}</em>
    <em class="b" style="left:${X(c.p25)/2}%">하위 25% · ~${c.p25}</em><em class="b" style="left:${(X(c.p25)+X(c.p75))/2}%">가운데 50%</em><em class="b" style="left:${(X(c.p75)+100)/2}%">상위 25% · ${c.p75}~</em></div></div>`},
 a3:k=>{const c=X07_PR[+k],w=600/48,y=v=>200-(v-40)/60*180;
  const bars=c.vals.map((v,j)=>`<rect x="${10+j*w+1}" y="${y(v)}" width="${w-2}" height="${200-y(v)}" rx="2" fill="${j===c.mi?'#16213a':v>=REQ?'#b8cbff':'#e3e7ef'}" style="animation:pop .4s var(--sp) ${j*12}ms both;transform-origin:${10+j*w+w/2}px 200px"/>`).join('');
  const mx=10+c.mi*w+w/2;
  return `<div class="vz"><h4>${c.n} · 48명 낮은 순<small>막대 하나 = 한 사람</small></h4><div class="x07-vsv"><svg viewBox="0 0 620 230">
   <line x1="10" y1="${y(REQ)}" x2="610" y2="${y(REQ)}" stroke="#1f5eff" stroke-opacity=".6" stroke-dasharray="4 3"/><text x="14" y="${y(REQ)-6}" font-size="11" font-weight="700" fill="#1f5eff">요구 ${REQ}</text>
   ${bars}<line x1="10" y1="200" x2="610" y2="200" stroke="#c3cad2"/>
   <rect x="${mx-52}" y="${y(c.v)-30}" width="104" height="22" rx="11" fill="#16213a"/><text x="${mx}" y="${y(c.v)-15}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">윤태오 ${c.v} · ${c.rank}위</text>
   <text x="10" y="220" font-size="11" font-weight="650" fill="#858c96">낮음</text><text x="610" y="220" text-anchor="end" font-size="11" font-weight="650" fill="#858c96">높음</text></svg></div></div>`},
 a4:k=>{const s=X07_ST[+k];
  return `<div class="vz"><h4>${s.n} · 역량 6개<small>${s.d} · ${s.c}</small></h4><div class="x07-vrs">${CN.map((n,j)=>{const v=s.cs[j];
   return `<div class="x07-vr"><b>${n}</b><div><i style="width:${v}%;background:${v<REQ?'#8484e2':heat(v)};animation-delay:${j*60}ms"></i><u style="left:${REQ}%"></u></div><span style="color:${v<REQ?'#5b5bd6':'inherit'}">${v}</span></div>`}).join('')}</div></div>`},
 a5:k=>{const [a,b]=k.split('-'),ci=+a,cp=X07_SUB[ci],si2=b==='x'?-1:+b;
  return `<div class="vz"><h4>${cp[0]} · 하위 요소 3개<small>평균 ${X07_C[ci].v}</small></h4><div class="x07-tls">${cp[1].map((s,j)=>`<div class="x07-tl ${s[1]<REQ?'lo':''} ${j===si2?'on':''}" style="--h:${s[1]<REQ?'#f1f1fd':'#eef3ff'};animation-delay:${j*70}ms"><small>${s[0]}</small><b>${s[1]}</b></div>`).join('')}</div></div>`}
});

Object.assign(PIC,{
 a1:'<path d="M4 6h9.8M4 12h13.8M4 18h6.8"/><circle cx="15.5" cy="6" r="1.7"/><circle cx="19.5" cy="12" r="1.7" fill="currentColor"/><circle cx="12.5" cy="18" r="1.7"/>',
 a2:'<rect x="3.5" y="4.5" width="17" height="5.5" rx="1" stroke-opacity=".35"/><rect x="3.5" y="14" width="17" height="5.5" rx="1" stroke-opacity=".35"/><path d="M5 7.25h8M5 16.75h5M16 3v8.5M16 12.5V21"/><circle cx="13" cy="7.25" r="1.3" fill="currentColor"/>',
 a3:'<path d="M4 7h16M4 12h16M4 17h16" stroke-opacity=".35"/><path d="M16 4.5v5M10 9.5v5M18 14.5v5"/><circle cx="16" cy="7" r="1.5" fill="currentColor"/>',
 a4:'<path d="M12 3.5a8.5 8.5 0 1 1-8.1 5.9"/><path d="M12 7a5 5 0 1 1-4.3 2.5"/><circle cx="12" cy="12" r="1.5" fill="currentColor"/>',
 a5:'<circle cx="12" cy="12" r="4.5"/><path d="M12 3.2a8.8 8.8 0 0 1 8.8 8.8M20.8 12a8.8 8.8 0 0 1-6 8.3M12 7.5V3.2M16.5 12h4.3M13.6 16.2l1.2 4.1"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/>'
});

addIdea({no:'07',id:'s07',name:'한 사람 더 깊게 · 역량 안쪽',isNew:true,
 desc:'윤태오 역량을 한 겹 더 열어 봐요 · 점수 순서, 요구까지 거리, 48명 중 자리, 세 단계 점수, 하위 요소',
 from:[['롤리팝','역량 점수 순서'],['불릿','요구까지 거리'],['백분위 스트립','48명 중 자리'],['동심 진행 링','세 단계 점수'],['선버스트','역량 안쪽']],
 body:()=>`<div class="stage">${X07_a1()}${X07_a2()}${X07_a3()}${X07_a4()}${X07_a5()}</div>`});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 a1:{t:['가장 높은 역량은 <b>분석력 82점</b>, 가장 낮은 역량은 <b>협업 64점</b>이에요.','여섯 역량 모두 공고 평균보다 2~8점 높아요.','요구 70점에 못 미친 건 <b>협업</b> 하나예요.'],n:'2차 면접에서 협업 경험을 구체적으로 물어봐요.',q:'윤태오는 어느 역량이 가장 높아요?',r:[['dot','진한 점: 윤태오 점수. 위에서부터 높은 순'],['line','점까지 이어진 선: 50점부터의 길이'],['dot','흰 점: 공고 평균'],['dash','세로 점선: 요구 70점']],f:'맨 위 역량과 점선 왼쪽에 있는 보라 점',c:'순서는 윤태오 안에서의 순서예요. 다른 지원자와 비교한 순위가 아니에요.'},
 a2:{t:['요구 70점에 가장 가까운 역량은 <b>실행력 71점(+1)</b>이에요.','적응 +2, 소통 +3도 요구 바로 위에 있어요.','<b>협업은 −6</b>으로 요구 아래이고, 분석력은 +12로 가장 여유 있어요.'],n:'실행력·적응은 아슬아슬하게 넘었으니 2차에서 사례 하나씩 더 확인해요.',q:'어느 역량이 요구 70점에 가장 가까워요?',r:[['bar','가는 막대: 윤태오 점수'],['line','세로선: 요구 70점'],['band','바탕 띠 세 칸: 48명 하위 25% · 가운데 50% · 상위 25%'],['dot','흰 점: 공고 평균']],f:'오른쪽 숫자(요구와 차이)가 가장 작은 맨 위 줄',c:'요구에 가깝다는 건 아슬아슬하게 넘었거나 못 미쳤다는 뜻이에요. 좋고 나쁨이 아니에요.'},
 a3:{t:['48명 안에서 가장 앞에 선 역량은 <b>분석력 13위(상위 27%)</b>예요.','문제해결 17위, 소통·실행력 18위로 뒤를 이어요.','<b>협업은 22위(상위 46%)</b>로 가운데쯤이에요.'],n:'분석력은 강점 검증 질문으로, 협업은 보완 질문으로 나눠 준비해요.',q:'역량마다 48명 중 어디쯤 서 있어요?',r:[['cell','칸 하나: 지원자 1명. 왼쪽이 낮고 오른쪽이 높아요'],['me','검은 칸: 윤태오'],['cell','파란 칸: 요구 70점을 넘은 사람'],['dash','점선: 하위 25% · 가운데 · 상위 25% 경계']],f:'검은 칸이 오른쪽 점선을 넘은 역량',c:'점수가 같아도 다른 사람들이 높으면 자리가 뒤로 가요. 점수와 자리를 함께 봐요.'},
 a4:{t:['세 단계 점수는 <b>73 · 74 · 75점</b>으로 차이가 <b>2점</b>뿐이에요.','역검 73점(평균 68), 영상 면접 74점(평균 70), 1차 면접 75점(평균 69)이에요.','세 단계 모두 48명 평균보다 4~6점 높아요.'],n:'단계마다 결과가 비슷하니 2차에서는 새로운 영역보다 약한 역량 확인에 시간을 써요.',q:'역검 · 영상 면접 · 1차 면접 점수가 고르게 나왔어요?',r:[['ring','고리 길이: 그 단계 점수. 한 바퀴가 100점'],['line','고리 위 검은 눈금: 48명 평균'],['area','가운데 숫자: 가장 높은 단계와 낮은 단계의 차이']],f:'가운데 차이 숫자와 눈금을 넘은 고리',c:'단계마다 보는 방법이 달라서 점수 차이가 작아도 이유가 다를 수 있어요.'},
 a5:{t:['가장 낮은 하위 요소는 <b>협업 · 갈등 조율 58점</b>이에요.','다음은 정보 공유 64점, 압박 견디기 66점이에요.','가장 높은 건 분석력 · <b>데이터 해석 86점</b>이에요.'],n:'2차에서 의견이 부딪친 경험과 그때 어떻게 조율했는지 물어봐요.',q:'역량 안에서 어느 하위 요소가 점수를 끌어내려요?',r:[['area','안쪽 조각: 역량 6개'],['area','바깥 조각: 하위 요소. 바깥으로 길수록 점수가 높아요'],['dash','점선 고리: 요구 70점'],['pic','가운데 사진: 윤태오']],f:'점선 고리에 못 미친 보라 조각과 오른쪽 낮은 요소 3개',c:'조각 넓이는 모두 같아요. 비중이 아니라 길이와 색으로 읽어요.'}
});
