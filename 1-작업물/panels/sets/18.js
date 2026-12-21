/* ══ 18 지난 공고와 견주기 ══
   v1 전후 점 차트 · v2 방사형 막대 · v3 스파크라인 추세 표 · v4 온도계 진행 · v5 작은 배수 영역 차트 (넓게)
   색: 네이비 #16213a · 로열 #1f5eff(주인공) · 페리윙클 #7ea3f5 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) · 연한 블루 #dbe6ff */
addCSS(`
@keyframes x18pop{from{opacity:0;transform:scale(.4)}}
@keyframes x18grow{from{transform:scaleX(0)}}
.x18-sv{width:100%;height:auto;display:block;overflow:visible;font-family:Pretendard,sans-serif}
.x18-lg{display:inline-flex;align-items:center;gap:.4em;font-size:.58em;color:var(--g2);font-weight:500;white-space:nowrap}
.x18-lg i{display:inline-block;width:.75em;height:.75em;border-radius:50%}
.x18-lg i.o{background:#fff;box-shadow:inset 0 0 0 1px #858c96}
.x18-lg i.ln{width:1.3em;height:0;border-radius:0;border-top:1px solid #1f5eff}
.x18-lg i.ds{width:1.3em;height:0;border-radius:0;border-top:1px dashed #858c96}
.x18-lg i.tk{width:1px;height:1em;border-radius:0;background:#16213a}

/* v1 전후 점 차트 */
.x18-dw{flex:1;display:flex;flex-direction:column;justify-content:center;margin-top:.6em}
.x18-dr{display:grid;grid-template-columns:7.6em 1fr 3.6em;align-items:center;gap:.8em;height:2.25em;padding:0 .4em;border-radius:.5em}
.x18-dn{font-size:.66em;font-weight:600;white-space:nowrap}
.x18-dt{position:relative;height:100%}
.x18-dt .gl{position:absolute;top:.35em;bottom:.35em;width:1px;background:#eef1f6}
.x18-dt .ln{position:absolute;top:50%;height:1px;margin-top:-.5px;background:#7ea3f5;transition:width .9s var(--e) .25s,left .9s var(--e) .25s}
.x18-dt .ln.dn{background:#5b5bd6}
.x18-dt .fr,.x18-dt .to{position:absolute;top:50%;width:.62em;height:.62em;margin:-.31em 0 0 -.31em;border-radius:50%}
.x18-dt .fr{background:#fff;box-shadow:inset 0 0 0 1px #858c96}
.x18-dt .to{background:#1f5eff;transition:left .9s var(--e) .25s;z-index:1}
.x18-dt .to.dn{background:#5b5bd6}
.x18-dt em{position:absolute;top:50%;transform:translateY(-50%);font-style:normal;font-size:.56em;font-weight:600;color:var(--g2);white-space:nowrap;transition:opacity .4s .9s}
.x18-dt em.b{color:#16213a;font-weight:700}
.pn:not(.in) .x18-dt .to{left:var(--f)!important}
.pn:not(.in) .x18-dt .ln{width:0!important}
.pn:not(.in) .x18-dt em{opacity:0}
.x18-dd{justify-self:end;display:inline-flex;align-items:center;height:1.9em;padding:0 .7em;border-radius:99px;background:#dbe6ff;color:#0f2a66;font-size:.56em;font-weight:700;white-space:nowrap}
.x18-dd.dn{background:#ebebfa;color:#5b5bd6}
.x18-dx{display:grid;grid-template-columns:7.6em 1fr 3.6em;gap:.8em;height:1.3em;padding:0 .4em}
.x18-dx div{position:relative}
.x18-dx em{position:absolute;top:.2em;transform:translateX(-50%);font-style:normal;font-size:.54em;color:var(--g3);font-weight:600}

/* v2 방사형 막대 */
.x18-rw{flex:1;display:flex;align-items:center;justify-content:center;margin-top:.3em}
.x18-rw svg{max-width:27em}
.x18-ra{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.2s var(--e) var(--dl)}
.pn:not(.in) .x18-ra{stroke-dashoffset:1}
.x18-rt{transition:opacity .4s 1.1s}
.pn:not(.in) .x18-rt{opacity:0}

/* v3 스파크라인 추세 표 */
.x18-tw{flex:1;display:flex;flex-direction:column;justify-content:center;margin-top:.6em}
.x18-tr{display:grid;grid-template-columns:7em 1fr 3.6em 3.8em 2.4em;align-items:center;gap:.8em;height:2.45em;padding:0 .45em;border-radius:.5em}
.x18-tr+.x18-tr{box-shadow:inset 0 1px 0 #eef1f6}
.x18-tr.h{height:1.6em;box-shadow:none}
.x18-tr.h span{font-size:.54em;color:var(--g3);font-weight:600}
.x18-tr.h span.r{text-align:right}
.x18-tn{font-size:.66em;font-weight:600;white-space:nowrap}
.x18-tr svg{width:100%;height:2em;display:block;overflow:visible}
.x18-sl{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.1s var(--e) var(--dl)}
.pn:not(.in) .x18-sl{stroke-dashoffset:1}
.x18-tv{text-align:right;font-size:.8em;font-weight:650;letter-spacing:-.02em;white-space:nowrap}
.x18-tv span{font-size:.65em;color:var(--g1);font-weight:600;margin-left:.1em}
.x18-td{text-align:right;font-size:.6em;font-weight:650;color:#1f5eff;white-space:nowrap}
.x18-td.dn{color:#5b5bd6}
.x18-ta{justify-self:center;width:1.7em;height:1.7em;border-radius:.45em;display:grid;place-items:center;background:#dbe6ff;color:#1f5eff}
.x18-ta.dn{background:#ebebfa;color:#5b5bd6}
.x18-ta svg{width:1.05em;height:1.05em;stroke:currentColor;fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;transition:transform .8s var(--sp) .6s}
.pn:not(.in) .x18-ta svg{transform:rotate(0deg)!important}

/* v4 온도계 */
.x18-mw{flex:1;display:grid;grid-template-columns:1.05fr 1fr;gap:1em;align-items:center;margin-top:.4em}
.x18-mw svg{max-height:19em}
.x18-mf{transform-box:fill-box;transform-origin:50% 100%;transition:transform .7s var(--e) var(--dl)}
.pn:not(.in) .x18-mf{transform:scaleY(0)}
.x18-ms .big{margin:0 0 .9em}
.x18-wk{display:grid;grid-template-columns:.8em 1fr auto;align-items:center;gap:.6em;height:2em;padding:0 .45em;border-radius:.45em}
.x18-wk i{width:.8em;height:.8em;border-radius:.2em}
.x18-wk span{font-size:.62em;font-weight:600}
.x18-wk b{font-size:.66em;font-weight:650;font-variant-numeric:tabular-nums}
.x18-pc{margin-top:.8em;padding:.7em .8em;border-radius:.6em;background:rgba(31,94,255,.05);box-shadow:inset 0 0 0 1px rgba(31,94,255,.18)}
.x18-pc>small{display:block;font-size:.56em;color:var(--g2);font-weight:600;margin-bottom:.5em}
.x18-pr{display:grid;grid-template-columns:3.4em 1fr 2.6em;align-items:center;gap:.5em;height:1.5em}
.x18-pr span{font-size:.58em;font-weight:600;color:var(--g1)}
.x18-pr div{height:.34em;border-radius:99px;background:#fff;overflow:hidden}
.x18-pr div i{display:block;height:100%;border-radius:99px;transition:width 1s var(--e) .6s}
.pn:not(.in) .x18-pr div i{width:0!important}
.x18-pr b{font-size:.6em;font-weight:700;text-align:right}

/* v5 작은 배수 */
.x18-sg{flex:1;display:grid;grid-template-columns:repeat(4,1fr);gap:.7em;margin-top:.8em}
.x18-sc{display:flex;flex-direction:column;padding:.8em .8em .5em;border-radius:.8em;box-shadow:inset 0 0 0 1px #e8edf6}
.x18-sc.me{background:rgba(31,94,255,.05);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x18-sh{display:flex;align-items:baseline;justify-content:space-between;gap:.5em}
.x18-sh b{font-size:.7em;font-weight:650;white-space:nowrap}
.x18-sh small{font-size:.56em;color:var(--g2);font-weight:500;white-space:nowrap}
.x18-sh em{font-style:normal;font-size:1.25em;font-weight:650;letter-spacing:-.03em}
.x18-sh em span{font-size:.5em;font-weight:600;color:var(--g1);margin-left:.1em}
.x18-sc svg{margin-top:.4em;flex:1}
.x18-sa{transform-box:fill-box;transform-origin:50% 100%;transition:transform .9s var(--e) var(--dl)}
.pn:not(.in) .x18-sa{transform:scaleY(0)}
.x18-sp{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x18-sp{opacity:0}
.pn.in .x18-sp{animation:x18pop .45s var(--sp) backwards;animation-delay:var(--dl)}

/* 상세 창 (rem) */
.x18-vrow{display:grid;grid-template-columns:8rem 1fr 6rem;align-items:center;gap:1rem;height:2.3rem;font-size:.82rem;font-weight:650}
.x18-vrow .t{position:relative;height:1.1rem}
.x18-vrow .t i{position:absolute;left:0;height:.42rem;border-radius:99px;transform-origin:left;animation:x18grow .7s var(--e) both}
.x18-vrow .t i.a{top:0;background:#1f5eff}
.x18-vrow .t i.b{bottom:0;background:#c3cad2}
.x18-vrow em{font-style:normal;text-align:right;color:var(--g1);font-variant-numeric:tabular-nums}
.x18-vl{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin-top:.8rem;font-size:.75rem;font-weight:650;color:var(--g1)}
.x18-vl span{display:inline-flex;align-items:center;gap:.4rem}
.x18-vl i{width:.9rem;height:.25rem;border-radius:99px}
`);

const X18_NM=(n,s)=>`${n} <small style="color:var(--g3);font-weight:600">· ${s}</small>`;
const X18_LAST='26 상반기 데이터 분석가 공채';

/* ── v1 전후 점 차트: 지난 공고 → 이번 공고 ── */
// [지표, 지난 공고, 이번 공고] · 모두 %, 마감 5일 전 같은 날 기준
const X18_DB=[['면접 일정 소화율',60,80],['결과표 확인율',57,65],['응시 완료율',72,80],['지원자 경험 긍정',68,76],['서류 → 응시 전환',74,80],['마감 전 응시',81,77]]
  .sort((a,b)=>(b[2]-b[1])-(a[2]-a[1]));
const X18_x=v=>(v-50)/50*100;
const X18_d=r=>{const d=r[2]-r[1];return (d>0?'+':d<0?'−':'±')+Math.abs(d)+'%p'};
function X18_v1(){
  const up=X18_DB.filter(r=>r[2]>r[1]).length;
  const rows=X18_DB.map((r,i)=>{const a=r[1],b=r[2],dn=b<a,lo=Math.min(a,b),hi=Math.max(a,b);
    return `<div class="x18-dr hv" data-d="v1:${i}"${T(`<b>${a}% → ${b}%</b>${r[0]} · ${X18_d(r)}`)}><span class="x18-dn">${r[0]}</span>
     <div class="x18-dt">${[50,60,70,80,90,100].map(v=>`<i class="gl" style="left:${X18_x(v)}%"></i>`).join('')}
      <i class="ln ${dn?'dn':''}" style="left:${X18_x(lo)}%;width:${X18_x(hi)-X18_x(lo)}%"></i>
      <i class="fr" style="left:${X18_x(a)}%"></i><i class="to ${dn?'dn':''}" style="left:${X18_x(b)}%;--f:${X18_x(a)}%"></i>
      <em style="${dn?`left:calc(${X18_x(a)}% + .9em)`:`right:calc(${100-X18_x(a)}% + .9em)`}">${a}</em>
      <em class="b" style="${dn?`right:calc(${100-X18_x(b)}% + .9em)`:`left:calc(${X18_x(b)}% + .9em)`}">${b}</em></div>
     <span class="x18-dd ${dn?'dn':''}">${X18_d(r)}</span></div>`}).join('');
  return `<section class="pn" data-p="v1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지난 공고 → 이번 공고</h3><div class="r"><span class="x18-lg"><i class="o"></i>26 상반기</span><span class="x18-lg"><i style="background:#1f5eff"></i>이번</span><span class="flt">${up} / ${X18_DB.length} 올랐어요</span></div></div>
   <div class="x18-dw">${rows}<div class="x18-dx"><span></span><div>${[50,60,70,80,90,100].map(v=>`<em style="left:${X18_x(v)}%">${v}%</em>`).join('')}</div><span></span></div></div>
  </section>`;
}

/* ── v2 방사형 막대: 지원 경로 ── */
// [경로, 이번 공고, 지난 공고]
const X18_SRC=[['채용 플랫폼',15,18],['회사 채용 페이지',11,7],['지인 추천',8,5],['대학 연계',6,8],['커뮤니티 글',5,2],['다시 지원',3,4]];
const X18_RC=['#1f5eff','#0f2a66','#22a7f0','#5b5bd6','#7ea3f5','#9db7f2'];
const X18_RMX=20;
function X18_radial(cx,cy,R0,st,sw,big){
  const arc=(r,a)=>{const e=(-90+a)*Math.PI/180,x=cx+r*Math.cos(e),y=cy+r*Math.sin(e);return `M${cx} ${cy-r} A${r} ${r} 0 ${a>180?1:0} 1 ${x.toFixed(2)} ${y.toFixed(2)}`};
  const ang=v=>v/X18_RMX*270;
  const grid=[5,10,15,20].map(v=>{const e=(-90+ang(v))*Math.PI/180,r1=R0+sw,r2=R0-st*(X18_SRC.length-1)-sw;
    return `<line x1="${cx+r2*Math.cos(e)}" y1="${cy+r2*Math.sin(e)}" x2="${cx+r1*Math.cos(e)}" y2="${cy+r1*Math.sin(e)}" stroke="#e8edf6" stroke-width="1"/><text x="${cx+(r1+9)*Math.cos(e)}" y="${cy+(r1+9)*Math.sin(e)+3.5}" text-anchor="middle" font-size="${big?11:9.5}" font-weight="600" fill="#adb4bc">${v}</text>`}).join('');
  return grid+X18_SRC.map((s,i)=>{const r=R0-i*st,d=s[1]-s[2],e=(-90+ang(s[2]))*Math.PI/180;
    return `<g class="hv" data-d="v2:${i}"${T(`<b>${s[1]}명</b>${s[0]} · 지난 공고 ${s[2]}명 → ${d>0?'▲':d<0?'▼':''}${Math.abs(d)||'그대로'}`)}>
     <path d="${arc(r,270)}" fill="none" stroke="#eef3ff" stroke-width="${sw}"/>
     <path class="x18-ra" pathLength="1" style="--dl:${i*90}ms" d="${arc(r,ang(s[1]))}" fill="none" stroke="${X18_RC[i]}" stroke-width="${sw}" stroke-linecap="butt"/>
     <line x1="${cx+(r-sw/2-2)*Math.cos(e)}" y1="${cy+(r-sw/2-2)*Math.sin(e)}" x2="${cx+(r+sw/2+2)*Math.cos(e)}" y2="${cy+(r+sw/2+2)*Math.sin(e)}" stroke="#16213a" stroke-width="1.2"/>
     <text class="x18-rt" x="${cx-8}" y="${cy-r+4}" text-anchor="end" font-size="${big?12:10}" font-weight="600" fill="#16213a">${s[0]} <tspan font-weight="750">${s[1]}</tspan><tspan font-size="${big?10.5:9}" font-weight="700" fill="${d>=0?'#1f5eff':'#5b5bd6'}"> ${d>0?'▲':d<0?'▼':''}${Math.abs(d)||''}</tspan></text></g>`}).join('');
}
function X18_v2(){
  const cx=186,cy=136;
  return `<section class="pn" data-p="v2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지원 경로</h3><div class="r"><span class="x18-lg"><i style="background:#1f5eff;border-radius:.15em"></i>이번 48명</span><span class="x18-lg"><i class="tk"></i>지난 공고 44명</span></div></div>
   <div class="x18-rw"><svg class="x18-sv" viewBox="36 8 286 256">${X18_radial(cx,cy,112,17,11,false)}
    <text x="${cx}" y="${cy+5}" text-anchor="middle" font-size="22" font-weight="700" fill="#16213a" class="hv" data-d="v2:all"${T('<b>48명</b>이번 공고 · 지난 공고 44명')}>48</text><text x="${cx}" y="${cy+20}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#858c96">명</text></svg></div>
  </section>`;
}

/* ── v3 스파크라인 + 추세 화살표 표 ── */
const X18_PS=['24 상반기','24 하반기','25 상반기','25 하반기','26 상반기','26 하반기'];
// [지표, 공고 6개 값, 단위, 좋은 쪽(1 높을수록, -1 낮을수록), 소수 자리]
const X18_TR=[['지원자',[33,40,42,38,44,48],'명',1,0],['응시 완료율',[66,70,69,74,72,80],'%',1,0],['평균 응시 시간',[51,49,47,47,47,42],'분',-1,0],
  ['결과표 확인율',[40,45,52,50,57,65],'%',1,0],['마감 전 응시',[84,83,85,82,81,77],'%',1,0],['지원자 경험',[3.6,3.7,3.7,3.9,3.8,4.1],'점',1,1]];
const X18_sl=v=>{const n=v.length,mx=(n-1)/2,my=v.reduce((a,b)=>a+b,0)/n;let s=0,q=0;v.forEach((y,i)=>{s+=(i-mx)*(y-my);q+=(i-mx)**2});return s/q/my*100}; // 공고마다 평균 대비 %
const X18_ang=v=>Math.max(-60,Math.min(60,-X18_sl(v)*12)); // 화면 각도(위가 음수)
const X18_good=r=>X18_sl(r[1])*r[3]>=0;
const X18_fx=(v,d)=>d?v.toFixed(d):v;
function X18_spark(r,i,W,H,big){
  const v=r[1],lo=Math.min(...v),hi=Math.max(...v),pd=(hi-lo)*.18||1,X=j=>j/(v.length-1)*W,Y=y=>H-(y-lo+pd)/(hi-lo+pd*2)*H,d=v.map((y,j)=>`${j?'L':'M'}${X(j).toFixed(1)} ${Y(y).toFixed(1)}`).join(' ');
  return `<path class="x18-sl" pathLength="1" style="--dl:${i*90}ms" d="${d}" fill="none" stroke="#1f5eff" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round"/>`
   +v.map((y,j)=>`<g class="hv" data-d="v3:${i}-${j}"${T(`<b>${X18_fx(y,r[4])}${r[2]}</b>${r[0]} · ${X18_PS[j]}`)}><circle cx="${X(j)}" cy="${Y(y)}" r="7" fill="transparent"/><circle cx="${X(j)}" cy="${Y(y)}" r="${j===v.length-1?2.8:1.6}" fill="${j===v.length-1?'#1f5eff':'#fff'}" stroke="#1f5eff" stroke-width="1"/>${big?`<text x="${X(j)}" y="${Y(y)-9}" text-anchor="middle" font-size="11.5" font-weight="${j===v.length-1?750:600}" fill="${j===v.length-1?'#16213a':'#858c96'}">${X18_fx(y,r[4])}</text>`:''}</g>`).join('');
}
function X18_v3(){
  const rows=X18_TR.map((r,i)=>{const v=r[1],n=v.length,dl=+(v[n-1]-v[n-2]).toFixed(r[4]),g=X18_good(r),gd=dl*r[3]>=0;
    return `<div class="x18-tr hv" data-d="v3:${i}"${T(`<b>${X18_fx(v[n-1],r[4])}${r[2]}</b>${r[0]} · 공고 6개 ${g?'좋은 쪽으로':'확인할 쪽으로'} 가요`)}>
     <span class="x18-tn">${r[0]}</span><svg viewBox="0 0 120 26" preserveAspectRatio="none">${X18_spark(r,i,120,26)}</svg>
     <span class="x18-tv">${X18_fx(v[n-1],r[4])}<span>${r[2]}</span></span>
     <span class="x18-td ${gd?'':'dn'}">${dl>0?'+':dl<0?'−':'±'}${X18_fx(Math.abs(dl),r[4])}${r[2]==='%'?'%p':r[2]}</span>
     <span class="x18-ta ${g?'':'dn'}"><svg viewBox="0 0 24 24" style="transform:rotate(${X18_ang(v).toFixed(0)}deg)"><path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5"/></svg></span></div>`}).join('');
  return `<section class="pn" data-p="v3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>공고 6개 추세</h3><div class="r"><span class="x18-lg"><i style="background:#1f5eff"></i>좋은 쪽</span><span class="x18-lg"><i style="background:#5b5bd6"></i>확인할 쪽</span><span class="flt">24 상반기 ~ 이번</span></div></div>
   <div class="x18-tw"><div class="x18-tr h"><span>지표</span><span>공고 6개</span><span class="r">이번</span><span class="r">지난 대비</span><span class="r">추세</span></div>${rows}</div>
  </section>`;
}

/* ── v4 온도계: 응시 목표 인원 대비 응시 ── */
const X18_GOAL=60,X18_WK=[14,19,15],X18_WC=['#7ea3f5','#22a7f0','#1f5eff'];
const X18_LSAME=41,X18_LFIN=44,X18_LEFT=5; // 지난 공고 같은 날 · 지난 공고 최종 · 마감까지 남은 날
const X18_NOW=X18_WK.reduce((a,b)=>a+b,0);
const X18_PACE=+(X18_NOW/21).toFixed(1),X18_NEED=+((X18_GOAL-X18_NOW)/X18_LEFT).toFixed(1);
function X18_thermo(){
  const cx=112,tw=22,T0=22,B=238,mx=70,y=v=>B-v/mx*(B-T0);
  let cum=0;
  const seg=X18_WK.map((n,i)=>{const a=y(cum),b=y(cum+n);cum+=n;
    return `<g class="hv" data-d="v4:${i}"${T(`<b>${n}명</b>${i+1}주 응시 · 누적 ${cum}명`)}><rect class="x18-mf" style="--dl:${200+i*260}ms" x="${cx-tw/2+3}" y="${b}" width="${tw-6}" height="${a-b}" fill="${X18_WC[i]}"/></g>`}).join('');
  const ticks=[0,10,20,30,40,50,60,70].map(v=>`<line x1="${cx+tw/2+3}" x2="${cx+tw/2+(v%20?7:9)}" y1="${y(v)}" y2="${y(v)}" stroke="#adb4bc" stroke-width="1"/>${v%20?'':`<text x="${cx+tw/2+13}" y="${y(v)+3.5}" font-size="9.5" font-weight="600" fill="#adb4bc">${v}</text>`}`).join('');
  const mk=(v,l,k)=>`<g class="hv" data-d="v4:${k}"${T(`<b>${v}명</b>${l}`)}><line x1="${cx-tw/2-12}" x2="${cx-tw/2-2}" y1="${y(v)}" y2="${y(v)}" stroke="#858c96" stroke-width="1"/><text x="${cx-tw/2-15}" y="${y(v)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">${l.split(' · ')[0]} ${v}</text></g>`;
  return `<svg class="x18-sv" viewBox="20 6 170 270">
   <rect x="${cx-tw/2}" y="${T0-8}" width="${tw}" height="${B-T0+16}" rx="${tw/2}" fill="#fff" stroke="#b8cbff" stroke-width="1"/>
   <circle cx="${cx}" cy="${B+20}" r="17" fill="#fff" stroke="#b8cbff" stroke-width="1"/>
   <rect x="${cx-tw/2+1}" y="${B-4}" width="${tw-2}" height="12" fill="#fff"/>
   <circle cx="${cx}" cy="${B+20}" r="13" fill="${X18_WC[0]}"/><rect x="${cx-tw/2+3}" y="${B-2}" width="${tw-6}" height="12" fill="${X18_WC[0]}"/>
   ${seg}${ticks}
   <g class="hv" data-d="v4:goal"${T(`<b>${X18_GOAL}명</b>응시 목표 인원 · 남은 ${X18_GOAL-X18_NOW}명`)}><line x1="${cx-tw/2-6}" x2="${cx+tw/2+6}" y1="${y(X18_GOAL)}" y2="${y(X18_GOAL)}" stroke="#16213a" stroke-width="1.2" stroke-dasharray="3 2.5"/>
    <text x="${cx-tw/2-10}" y="${y(X18_GOAL)+3.5}" text-anchor="end" font-size="10.5" font-weight="700" fill="#16213a">응시 목표 ${X18_GOAL}</text></g>
   ${mk(X18_LFIN,'지난 최종 · 26 상반기 마감 때','last')}${mk(X18_LSAME,'지난 같은 날 · 26 상반기 21일째','same')}
   <text x="${cx}" y="${B+24}" text-anchor="middle" font-size="10.5" font-weight="750" fill="#fff">${X18_NOW}</text>
  </svg>`;
}
function X18_v4(){
  return `<section class="pn" data-p="v4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>응시 목표 인원 대비</h3><div class="r"><span class="flt">마감 12월 26일 · ${X18_LEFT}일 남음</span></div></div>
   <div class="x18-mw">${X18_thermo()}
    <div class="x18-ms">
     <div class="big"><div class="hv" data-d="v4:all"${T(`<b>응시 ${X18_NOW} / ${X18_GOAL}명</b>응시 목표 인원의 ${Math.round(X18_NOW/X18_GOAL*100)}%`)}><b>${X18_NOW}<span class="u">/ ${X18_GOAL}명</span></b><small>응시 목표 인원 대비 ${Math.round(X18_NOW/X18_GOAL*100)}% · 남은 ${X18_GOAL-X18_NOW}명</small></div></div>
     ${X18_WK.map((n,i)=>`<div class="x18-wk hv" data-d="v4:${i}"${T(`<b>${n}명</b>${i+1}주 응시 · 12월 ${i*7+1}일 ~ ${i*7+7}일`)}><i style="background:${X18_WC[i]}"></i><span>${i+1}주</span><b>${n}명</b></div>`).join('')}
     <div class="x18-pc hv" data-d="v4:all"${T(`<b>하루 ${X18_NEED}명</b>응시 목표까지 남은 ${X18_LEFT}일 동안`)}><small>하루 응시 속도</small>
      <div class="x18-pr"><span>지금</span><div><i style="width:${X18_PACE/3*100}%;background:#1f5eff"></i></div><b>${X18_PACE}명</b></div>
      <div class="x18-pr"><span>필요</span><div><i style="width:${X18_NEED/3*100}%;background:#5b5bd6"></i></div><b style="color:#5b5bd6">${X18_NEED}명</b></div></div>
    </div>
   </div>
  </section>`;
}

/* ── v5 작은 배수 영역 차트: 공고 4개의 주별 지원 ── */
const X18_SM=[['24 하반기','데이터 분석가',[8,12,9,6,3,2]],['25 상반기','데이터 분석가',[10,14,8,5,4,1]],['26 상반기','데이터 분석가',[6,9,11,10,5,3]],['26 하반기','이번 공고 · 진행 중',[14,19,15]]];
const X18_ME=3;
let X18_MODE=0; // 0 주별 · 1 누적
const X18_ser=(v,m)=>m?v.reduce((a,x)=>(a.push((a.length?a[a.length-1]:0)+x),a),[]):v;
function X18_mini(s,i,m){
  const W=220,H=118,L=22,R=212,T0=10,B=96,ymx=m?50:20,X=j=>L+j/5*(R-L),Y=v=>B-v/ymx*(B-T0),v=X18_ser(s[2],m),me=i===X18_ME;
  const gl=(m?[0,25,50]:[0,10,20]).map(t=>`<line x1="${L}" x2="${R}" y1="${Y(t)}" y2="${Y(t)}" stroke="${t?'#eef1f6':'#c3cad2'}" stroke-width="1"/><text x="${L-6}" y="${Y(t)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#adb4bc">${t}</text>`).join('');
  const ctx=X18_SM.map((o,k)=>k===i?'':`<path d="${X18_ser(o[2],m).map((y,j)=>`${j?'L':'M'}${X(j)} ${Y(y)}`).join(' ')}" fill="none" stroke="#d6dceb" stroke-width="1"/>`).join('');
  const ln=v.map((y,j)=>`${j?'L':'M'}${X(j).toFixed(1)} ${Y(y).toFixed(1)}`).join(' '),pk=v.indexOf(Math.max(...v));
  const rest=me?`<rect x="${X(v.length-1)+4}" y="${T0}" width="${R-X(v.length-1)-4}" height="${B-T0}" rx="4" fill="none" stroke="#b8cbff" stroke-width="1" stroke-dasharray="3 3"/><text x="${(X(v.length-1)+R)/2+2}" y="${(T0+B)/2+3.5}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#7ea3f5">마감 전</text>`:'';
  const pts=v.map((y,j)=>`<g class="x18-sp hv" style="--dl:${600+i*80+j*50}ms" data-d="v5:${i}-${j}"${T(`<b>${y}명</b>${s[0]} · ${j+1}주${m?' 누적':''}`)}><circle cx="${X(j)}" cy="${Y(y)}" r="8" fill="transparent"/><circle cx="${X(j)}" cy="${Y(y)}" r="${j===pk?3.2:2}" fill="${j===pk?'#1f5eff':'#fff'}" stroke="#1f5eff" stroke-width="1"/></g>`).join('');
  return `<svg class="x18-sv" viewBox="0 0 ${W} ${H}">${gl}${ctx}${rest}
   <path class="x18-sa" style="--dl:${i*90}ms" d="${ln} L${X(v.length-1)} ${B} L${X(0)} ${B}Z" fill="${me?'#1f5eff':'#7ea3f5'}" fill-opacity="${me?.16:.14}"/>
   <path d="${ln}" fill="none" stroke="#1f5eff" stroke-width="1.4" stroke-linejoin="round"/>${pts}
   <text x="${X(pk)}" y="${Y(v[pk])-8}" text-anchor="middle" font-size="10" font-weight="700" fill="#16213a">${v[pk]}</text>
   ${[0,1,2,3,4,5].map(j=>`<text x="${X(j)}" y="${B+15}" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">${j+1}주</text>`).join('')}</svg>`;
}
function X18_cards(m){
  return X18_SM.map((s,i)=>{const t=s[2].reduce((a,b)=>a+b,0),e3=s[2].slice(0,3).reduce((a,b)=>a+b,0);
    return `<div class="x18-sc ${i===X18_ME?'me':''}"><div class="x18-sh hv" data-d="v5:${i}"${T(`<b>${t}명</b>${s[0]} ${s[1]} · 1~3주 ${e3}명`)}><div><b>${s[0]}</b><br><small>${s[1]}</small></div><em>${t}<span>명</span></em></div>${X18_mini(s,i,m)}</div>`}).join('');
}
function X18_v5(){
  return `<section class="pn wide" data-p="v5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>주별 지원 곡선</h3><div class="r"><span class="x18-lg"><i class="ln"></i>그 공고</span><span class="x18-lg"><i class="ln" style="border-color:#d6dceb"></i>다른 공고</span><div class="tg x18-tg"><button class="on" data-m="0">주별</button><button data-m="1">누적</button></div></div></div>
   <div class="x18-sg">${X18_cards(0)}</div>
  </section>`;
}

/* ── 머리 아이콘 ── */
Object.assign(PIC,{
 v1:'<path d="M7 7h10M5 12h9M9 17h10" stroke-opacity=".5"/><circle cx="7" cy="7" r="1.8"/><circle cx="17" cy="7" r="1.8" fill="currentColor"/><circle cx="5" cy="12" r="1.8"/><circle cx="14" cy="12" r="1.8"/><circle cx="9" cy="17" r="1.8"/><circle cx="19" cy="17" r="1.8"/>',
 v2:'<path d="M12 3.5a8.5 8.5 0 1 1-8.5 8.5"/><path d="M12 7.5a4.5 4.5 0 1 1-4.5 4.5" stroke-opacity=".5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
 v3:'<path d="M3.5 8l3-2.5 3 1.5 3-3"/><path d="M3.5 17l3 1 3-2 3 1"/><path d="M16 8.5l4-4M17.2 4.5H20v2.8"/><path d="M16 15.5l4 4M17.2 19.5H20v-2.8" stroke-opacity=".5"/><circle cx="12.5" cy="4" r="1.2" fill="currentColor"/>',
 v4:'<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a3.6 3.6 0 1 1-4 0z"/><path d="M12 9.5v6"/><circle cx="12" cy="17.6" r="1.4" fill="currentColor"/><path d="M17 6h2.5M17 10h2.5" stroke-opacity=".5"/>',
 v5:'<rect x="3.5" y="4" width="7.5" height="7" rx="1.2"/><rect x="13" y="4" width="7.5" height="7" rx="1.2"/><rect x="3.5" y="13" width="7.5" height="7" rx="1.2"/><rect x="13" y="13" width="7.5" height="7" rx="1.2"/><path d="M14.5 18.5l1.6-2.5 1.5 1 1.4-2.3"/><circle cx="19" cy="14.7" r="1" fill="currentColor"/>'
});

/* ── 클릭 상세 ── */
Object.assign(D,{
 v1:k=>{const r=X18_DB[+k],up=X18_DB.filter(x=>x[2]>x[1]),dn=X18_DB.filter(x=>x[2]<x[1]);
  return {t:'지난 공고 → 이번 공고',s:`${r[0]} · ${r[1]}% → ${r[2]}% · ${X18_d(r)}`,
  h:pipe(['지난 공고 · 이번 공고',[X18_LAST+' 44명','이번 48명']],['마감 5일 전 같은 날끼리 지표 6개 견주기',['모두 비율로 맞춰요']],[`${X18_DB.length}개 중 ${up.length}개가 올랐어요`,[...up.slice(0,1).map(x=>x[0]+' '+X18_d(x)),...dn.map(x=>x[0]+' '+X18_d(x))]])
   +tbl(['지표','이번 공고','지난 → 이번'],X18_DB.map((x,i)=>[X18_NM(x[0],X18_d(x)),x[2],`${x[1]} → ${x[2]}%`,i===+k]),100)}},
 v2:k=>{const all=k==='all',s=all?null:X18_SRC[+k],d=all?0:s[1]-s[2];
  return {t:'지원 경로',s:all?'이번 48명 · 지난 공고 44명':`${s[0]} ${s[1]}명 · 지난 공고 ${s[2]}명 (${d>0?'+':d<0?'−':'±'}${Math.abs(d)})`,
  h:pipe(['지원서 48건 · 지난 공고 44건',['지원 경로 문항']],['경로마다 세고 같은 둘레에 두 공고 겹치기',['호 = 이번','눈금 = 지난 공고']],['회사 채용 페이지가 가장 많이 늘었어요',['+4명','채용 플랫폼 −3명']])
   +tbl(['경로','이번 공고','이번 · 지난'],X18_SRC.map((x,i)=>[x[0],x[1],`${x[1]} · ${x[2]}명`,!all&&i===+k]),X18_RMX)}},
 v3:k=>{const [a,b]=k.split('-'),r=X18_TR[+a],j=b===undefined?5:+b;
  return {t:'공고 6개 추세',s:`${r[0]} · ${X18_PS[j]} ${X18_fx(r[1][j],r[4])}${r[2]}`,
  h:pipe(['지난 공고 5개 + 이번',['24 상반기 ~ 26 하반기']],['지표마다 6개 공고를 선으로 잇고 기울기 구하기',['화살표 = 기울기',r[3]>0?'높을수록 좋아요':'낮을수록 좋아요']],[`${X18_TR.filter(X18_good).length}개는 좋은 쪽`,X18_TR.filter(x=>!X18_good(x)).map(x=>x[0]+'은 확인해요')])
   +tbl(['공고',r[0],r[2]],X18_PS.map((p,n)=>[p,r[1][n],X18_fx(r[1][n],r[4]),n===j]),Math.max(...r[1])*1.1)}},
 v4:k=>{const wi=/^\d$/.test(k)?+k:-1;
  return {t:'응시 목표 인원 대비',s:wi>=0?`${wi+1}주 ${X18_WK[wi]}명`:k==='goal'?`응시 목표 ${X18_GOAL}명 · 남은 ${X18_GOAL-X18_NOW}명`:k==='last'?`지난 공고 최종 ${X18_LFIN}명`:k==='same'?`지난 공고 같은 날 ${X18_LSAME}명`:`응시 ${X18_NOW} / ${X18_GOAL}명`,
  h:pipe(['응시 기록',['12월 1일 ~ 21일','3주']],[`주마다 쌓아 채용팀이 정한 응시 목표 ${X18_GOAL}명과 견주기`,[`지난 공고 같은 날 ${X18_LSAME}명`,`지난 공고 최종 ${X18_LFIN}명`]],[`응시 ${X18_NOW}명 · 응시 목표의 ${Math.round(X18_NOW/X18_GOAL*100)}%`,[`하루 ${X18_NEED}명이면 닿아요`,`지금 하루 ${X18_PACE}명`]])
   +tbl(['기간','응시','명'],[...X18_WK.map((n,i)=>[`${i+1}주`,n,n,i===wi]),['지난 공고 같은 날',X18_LSAME,X18_LSAME,k==='same'],['이번 공고 합계',X18_NOW,X18_NOW,wi<0&&k!=='same']],X18_GOAL)}},
 v5:k=>{const [a,b]=k.split('-'),s=X18_SM[+a],j=b===undefined?-1:+b,c3=X18_SM.map(x=>x[2].slice(0,3).reduce((p,q)=>p+q,0));
  return {t:'주별 지원 곡선',s:j<0?`${s[0]} · ${s[2].reduce((p,q)=>p+q,0)}명`:`${s[0]} · ${j+1}주 ${s[2][j]}명`,
  h:pipe(['데이터 분석가 공고 4개',['주별 지원 인원']],['주마다 세고 같은 축으로 작게 나란히',['세로축 0 ~ 20명','누적으로 바꿔 볼 수 있어요']],[`이번 공고 1~3주 ${c3[3]}명`,[`지난 공고 같은 때 ${c3[2]}명`]])
   +tbl(['주',s[0],'명'],s[2].map((v,n)=>[`${n+1}주`,v,v,n===j]),20)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 v1:k=>{const sel=+k,L=170,R=470,Y=v=>230-(v-50)/50*210;
  const rows=X18_DB.map((r,i)=>({r,i})).sort((p,q)=>(p.i===sel)-(q.i===sel)).map(({r,i})=>{const on=i===sel,dn=r[2]<r[1],c=on?(dn?'#5b5bd6':'#1f5eff'):'#c9d3e6';
    return `<line x1="${L}" x2="${R}" y1="${Y(r[1])}" y2="${Y(r[2])}" stroke="${c}" stroke-width="${on?2:1}"/><circle cx="${L}" cy="${Y(r[1])}" r="${on?4.5:3}" fill="#fff" stroke="${on?'#858c96':'#c9d3e6'}" stroke-width="1.2"/><circle cx="${R}" cy="${Y(r[2])}" r="${on?4.5:3}" fill="${on?c:'#fff'}" stroke="${c}" stroke-width="1.2"/>
     ${on?`<text x="${L-12}" y="${Y(r[1])+4}" text-anchor="end" font-size="12" font-weight="700" fill="#50575f">${r[0]} ${r[1]}%</text><text x="${R+12}" y="${Y(r[2])+4}" font-size="12" font-weight="750" fill="${c}">${r[2]}% ${X18_d(r)}</text>`:''}`}).join('');
  return `<div class="vz"><h4>${X18_DB[sel][0]} · 기울기로 보기<small>회색 = 다른 지표 5개</small></h4><svg class="x18-sv" viewBox="0 0 640 250">
   <line x1="${L}" x2="${L}" y1="16" y2="232" stroke="#c3cad2"/><line x1="${R}" x2="${R}" y1="16" y2="232" stroke="#c3cad2"/>
   <text x="${L}" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#50575f">26 상반기</text><text x="${R}" y="10" text-anchor="middle" font-size="11" font-weight="700" fill="#16213a">이번 공고</text>${rows}</svg></div>`},
 v2:k=>`<div class="vz"><h4>경로마다 · 이번과 지난 공고<small>블루 = 이번 · 회색 = 지난 공고</small></h4>${X18_SRC.map((s,i)=>`<div class="x18-vrow"><span>${s[0]}</span><div class="t"><i class="a" style="width:${s[1]/X18_RMX*100}%;${k!=='all'&&+k!==i?'opacity:.35;':''}animation-delay:${i*60}ms"></i><i class="b" style="width:${s[2]/X18_RMX*100}%;animation-delay:${i*60}ms"></i></div><em>${s[1]} · ${s[2]}명</em></div>`).join('')}</div>`,
 v3:k=>{const r=X18_TR[+k.split('-')[0]];
  return `<div class="vz"><h4>${r[0]} · 공고 6개<small>${r[3]>0?'높을수록 좋아요':'낮을수록 좋아요'}</small></h4><svg class="x18-sv" viewBox="-20 -18 600 150"><g transform="translate(20 0)">${X18_spark(r,0,520,100,true)}</g>
   ${X18_PS.map((p,j)=>`<text x="${20+j/5*520}" y="128" text-anchor="middle" font-size="11" font-weight="600" fill="#adb4bc">${p}</text>`).join('')}</svg></div>`},
 v4:k=>{const th=[1,2,2,3,2,2,2,3,2,3,3,2,3,3,2,2,3,2,2,2,2],la=[1,1,2,2,1,2,2,2,3,2,2,2,1,2,2,2,2,3,2,3,2,1,1,0,1,0];
  const cu=a=>a.reduce((s,x)=>(s.push((s.length?s[s.length-1]:0)+x),s),[]),X=d=>50+d/26*520,Y=v=>200-v/70*185,ln=a=>cu(a).map((v,i)=>`${i?'L':'M'}${X(i+1)} ${Y(v)}`).join(' ');
  return `<div class="vz"><h4>날마다 쌓인 응시 인원<small>응시 목표 ${X18_GOAL}명 · 마감 26일째</small></h4><svg class="x18-sv" viewBox="0 0 640 225">
   ${[0,20,40,60].map(v=>`<line x1="50" x2="570" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef1f6"/><text x="42" y="${Y(v)+4}" text-anchor="end" font-size="11" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}
   <line x1="50" x2="570" y1="${Y(X18_GOAL)}" y2="${Y(X18_GOAL)}" stroke="#16213a" stroke-width="1.2" stroke-dasharray="4 3"/><text x="574" y="${Y(X18_GOAL)+4}" font-size="11" font-weight="700" fill="#16213a">응시 목표</text>
   <path d="${ln(la)}" fill="none" stroke="#adb4bc" stroke-width="1.4" stroke-dasharray="4 4"/><path d="${ln(th)}" fill="none" stroke="#1f5eff" stroke-width="2"/>
   <circle cx="${X(21)}" cy="${Y(X18_NOW)}" r="4.5" fill="#1f5eff"/><text x="${X(21)}" y="${Y(X18_NOW)-10}" text-anchor="middle" font-size="12" font-weight="750" fill="#16213a">${X18_NOW}명</text>
   <text x="${X(26)}" y="${Y(X18_LFIN)+18}" text-anchor="middle" font-size="11" font-weight="600" fill="#858c96">지난 ${X18_LFIN}명</text>
   ${[1,7,14,21,26].map(d=>`<text x="${X(d)}" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="#adb4bc">${d}일</text>`).join('')}</svg>
   <div class="x18-vl"><span><i style="background:#1f5eff"></i>이번 공고</span><span><i style="background:#adb4bc"></i>26 상반기</span></div></div>`},
 v5:k=>{const sel=+k.split('-')[0],X=w=>60+w/5*500,Y=v=>200-v/50*180;
  const ls=X18_SM.map((s,i)=>({s,i})).sort((p,q)=>(p.i===sel)-(q.i===sel)).map(({s,i})=>{const v=X18_ser(s[2],1),on=i===sel,c=on?'#1f5eff':i===X18_ME?'#22a7f0':'#c9d3e6';
    return `<path d="${v.map((y,j)=>`${j?'L':'M'}${X(j)} ${Y(y)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="${on?2:1.2}"/><text x="${X(v.length-1)+8}" y="${Y(v[v.length-1])+4}" font-size="11.5" font-weight="${on?750:600}" fill="${on?'#16213a':'#858c96'}">${s[0]} ${v[v.length-1]}</text>`}).join('');
  return `<div class="vz"><h4>공고 4개 · 누적 지원<small>같은 주끼리 견줘요</small></h4><svg class="x18-sv" viewBox="0 0 680 225">
   ${[0,25,50].map(v=>`<line x1="60" x2="560" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef1f6"/><text x="50" y="${Y(v)+4}" text-anchor="end" font-size="11" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}
   ${[0,1,2,3,4,5].map(j=>`<text x="${X(j)}" y="218" text-anchor="middle" font-size="11" font-weight="600" fill="#adb4bc">${j+1}주</text>`).join('')}${ls}</svg></div>`}
});

addIdea({no:'18',id:'s18',name:'지난 공고와 견주기 · 이번 공고는 어때',isNew:true,
 desc:'이번 공고를 지난 공고 옆에 놓아요 · 지표 변화, 지원 경로, 추세, 응시 목표 인원 대비, 주별 곡선',
 from:[['전후 점 차트','지난 공고 → 이번 공고'],['방사형 막대','지원 경로'],['스파크라인 + 추세 화살표','공고 6개 추세'],['온도계','응시 목표 인원 대비'],['작은 배수 영역 차트','주별 지원 곡선']],
 body:()=>`<div class="stage">${X18_v1()}${X18_v2()}${X18_v3()}${X18_v4()}${X18_v5()}</div>`,
 init:sec=>{
  // 주별 / 누적 바꾸기
  sec.addEventListener('click',e=>{const b=e.target.closest('.x18-tg button');if(!b)return;e.stopPropagation();
   $$('.x18-tg button',sec).forEach(x=>x.classList.toggle('on',x===b));X18_MODE=+b.dataset.m;$('.x18-sg',sec).innerHTML=X18_cards(X18_MODE)});
 }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 v1:{t:['지표 6개 중 <b>5개</b>가 지난 공고보다 올랐어요.','가장 크게 오른 건 <b>면접 일정 소화율</b>로 60%에서 80%, <b>+20%p</b>예요.','<b>마감 전 응시</b>만 81%에서 77%로 <b>4%p</b> 내려갔어요.'],n:'마감 2일 전에 아직 응시 안 한 사람에게 알림을 보내 봐요.',q:'이번 공고가 지난 공고보다 나아졌어요?',r:[['dot','흰 점: 지난 공고(26 상반기) 값'],['dot','블루 점: 이번 공고 값. 내려가면 인디고'],['line','두 점을 잇는 선: 달라진 폭']],f:'오른쪽 차이 칩이 가장 큰 줄',c:'두 공고 모두 마감 5일 전 같은 날 기준이에요. 마감 뒤 값과는 달라요.'},
 v2:{t:['가장 많은 경로는 <b>채용 플랫폼 15명</b>이지만, 지난 공고 18명보다 <b>3명</b> 줄었어요.','<b>회사 채용 페이지</b>는 7명에서 11명으로 <b>+4명</b>, 지인 추천은 5명에서 8명으로 +3명 늘었어요.','전체는 44명에서 48명으로 4명 늘었어요.'],n:'늘어난 채용 페이지와 추천 경로를 다음 공고 홍보에도 먼저 써요.',q:'지원자는 어디를 보고 왔고, 지난 공고와 달라요?',r:[['ring','호 길이: 이번 공고 경로별 인원. 길수록 많아요'],['line','짧은 가로 눈금: 지난 공고 인원'],['cell','라벨 옆 ▲▼: 지난 공고와의 차이']],f:'호 끝이 눈금을 넘었는지',c:'안쪽 고리일수록 둘레가 짧아요. 고리끼리는 숫자로 견줘요.'},
 v3:{t:['지표 6개 중 <b>5개</b>가 공고를 거듭하며 좋은 쪽으로 가요.','<b>결과표 확인율</b>은 40%에서 65%로 오르고, 평균 응시 시간은 51분에서 42분으로 줄었어요.','<b>마감 전 응시</b>만 84%에서 77%로 내려가는 중이에요.'],n:'마감 전 응시 알림 시점을 앞당겨 다음 공고에서 다시 봐요.',q:'공고를 거듭하며 지표가 어느 쪽으로 가요?',r:[['line','작은 선: 지난 공고 5개와 이번 공고 값'],['dot','진한 점: 이번 공고'],['cell','화살표: 6개 공고의 기울기. 블루는 좋은 쪽, 인디고는 확인할 쪽']],f:'인디고 화살표가 있는 줄',c:'선마다 세로 눈금이 달라요. 기울기 크기는 줄끼리 직접 견주지 않아요.'},
 v4:{t:['응시 <b>48명</b>으로 응시 목표 인원 60명의 <b>80%</b>예요. 남은 사람은 12명이에요.','지난 공고 같은 날(41명)보다 <b>7명</b> 많고, 지난 공고 마감 때 인원(44명)도 이미 넘었어요.','남은 5일 동안 하루 <b>2.4명</b>이 필요한데, 지금까지는 하루 2.3명이에요.'],n:'마감 전에 아직 응시 안 한 서류 통과자에게 한 번 더 알려요.',q:'채용팀이 정한 응시 목표 인원에 얼마나 다가왔어요?',r:[['bar','온도계 칸: 주마다 쌓인 응시 인원'],['dash','점선: 응시 목표 60명'],['line','왼쪽 눈금: 지난 공고 같은 날 · 마감 때 인원']],f:'채운 칸 끝과 점선 사이 거리',c:'서류 통과 인원이 아니라 이번 공고에서 정한 응시 목표예요. 하루 속도는 지금까지 평균이에요.'},
 v5:{t:['이번 공고는 1~3주에 <b>48명</b>이 지원했어요. 지난 공고 같은 때는 <b>26명</b>이었어요.','이번 공고는 <b>2주에 19명</b>으로 가장 많았어요.','지난 공고들은 2~3주에 가장 많고 그 뒤로 줄었어요.'],n:'지원이 줄어드는 4주 전에 마감 안내를 한 번 보내요.',q:'이번 공고는 지원이 언제 몰렸고, 지난 공고와 모양이 같아요?',r:[['area','블루 면: 그 공고의 주별 지원 인원'],['line','옅은 회색 선: 다른 공고 3개'],['dash','점선 상자: 아직 오지 않은 주']],f:'이번 공고 칸의 1~3주 높이',c:'세로 눈금이 네 칸 모두 같아요. 이번 공고는 진행 중이라 합계가 더 늘 수 있어요.'}
});
