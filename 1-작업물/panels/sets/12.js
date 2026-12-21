/* ══ 12 점수가 만들어진 과정 ══
   g1 폭포수 차트 · g2 관리도 · g3 누적 영역 차트 · g4 사이클 플롯 · g5 막대 레이스 정지 화면 + 스크럽 */
addCSS(`
@keyframes x12pop{from{transform:scale(0);opacity:0}}
@keyframes x12rise{from{transform:scaleY(0)}}
@keyframes x12w{from{width:0}}
.x12-sv{flex:1;display:flex;align-items:center;margin-top:.6em;min-height:0}
.x12-sv svg{display:block;width:100%;height:auto;overflow:visible;font-family:Pretendard,sans-serif}
.x12-lg{display:flex;flex-wrap:wrap;gap:.25em 1em;margin-top:.55em}
.x12-lg span{display:inline-flex;align-items:center;gap:.4em;font-size:.6em;color:var(--g1);font-weight:500;white-space:nowrap}
.x12-lg i{width:.8em;height:.8em;border-radius:.22em}
.x12-lg i.me{width:.7em;height:.7em;border-radius:50%;background:#16213a}
.x12-lg i.ln{width:1.4em;height:0;border-radius:0;border-top:1px solid #1f5eff}
.x12-lg i.dl{width:1.4em;height:0;border-radius:0;border-top:1px dashed #5b5bd6}
.x12-tg button{white-space:nowrap}
.x12-cr{transform-box:fill-box;transform-origin:left center;transition:transform 1.4s var(--e)}
.pn:not(.in) .x12-cr{transform:scaleX(0)}
.x12-fd{transition:opacity .6s 1s}
.pn:not(.in) .x12-fd{opacity:0}

/* g1 폭포수 */
.x12-wb{transform-box:fill-box;transform-origin:center bottom}
.x12-wb.ng{transform-origin:center top}
.pn:not(.in) .x12-wb{transform:scaleY(0)}
.pn.in .x12-wb{animation:x12rise .55s var(--e) backwards;animation-delay:var(--dl)}
.x12-wl{transition:opacity .4s}
.pn:not(.in) .x12-wl{opacity:0}
.pn.in .x12-wl{transition-delay:var(--dl)}

/* g2 관리도 · g4 사이클 점 */
.x12-pt{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x12-pt{opacity:0}
.pn.in .x12-pt{animation:x12pop .45s var(--sp) backwards;animation-delay:var(--dl)}

/* g5 막대 레이스 */
.x12-rc{position:relative;flex:1;min-height:18em;margin-top:.7em}
.x12-br{position:absolute;left:0;right:0;top:0;height:2.25em;display:grid;grid-template-columns:1.4em 1.7em 3.6em 1fr 2.2em 3.1em;align-items:center;gap:.55em;padding:0 .5em;border-radius:.6em;
 transform:translateY(calc(var(--r) * 2.25em));transition:transform .7s var(--e),opacity .45s,filter .25s}
.x12-br.no{opacity:0;pointer-events:none}
.x12-br.me{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x12-br .rk{font-size:.66em;font-weight:700;color:var(--g2);text-align:center;font-variant-numeric:tabular-nums}
.x12-br img{width:1.7em;height:1.7em;border-radius:.4em;object-fit:cover;display:block}
.x12-br .nm{display:flex;align-items:center;gap:.4em;font-size:.66em;font-weight:600;white-space:nowrap}
.x12-br .nm i{width:.55em;height:.55em;border-radius:50%;flex:none}
.x12-br .tk{position:relative;height:.62em;border-radius:99px;background:#eef3ff}
.x12-br .tk i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:#7ea3f5;transition:width .7s var(--e)}
.x12-br.me .tk i{background:#1f5eff}
.pn:not(.in) .x12-br .tk i{width:0!important}
.x12-br .tk em{position:absolute;top:-.25em;bottom:-.25em;width:1px;background:#5b5bd6;opacity:.5}
.x12-br b{font-size:.7em;font-weight:700;text-align:right;font-variant-numeric:tabular-nums}
.x12-br .ch{justify-self:end;height:1.75em;min-width:3em;padding:0 .6em;border-radius:99px;display:inline-flex;align-items:center;justify-content:center;font-size:.56em;font-weight:650;white-space:nowrap;background:#f1f3f6;color:var(--g2)}
.x12-br .ch.u{background:#eef3ff;color:#0f2a66}
.x12-br .ch.d{background:#efeefe;color:#5b5bd6}
.x12-br .ch.n{background:#eef3ff;color:#1f5eff}
.x12-sb{margin-top:.6em;padding:.1em .2em 0}
.x12-rg{-webkit-appearance:none;appearance:none;display:block;width:100%;height:1.4em;background:none;cursor:pointer}
.x12-rg::-webkit-slider-runnable-track{height:.25em;border-radius:99px;background:linear-gradient(90deg,#1f5eff var(--p),#dbe6ff var(--p))}
.x12-rg::-moz-range-track{height:.25em;border-radius:99px;background:#dbe6ff}
.x12-rg::-moz-range-progress{height:.25em;border-radius:99px;background:#1f5eff}
.x12-rg::-webkit-slider-thumb{-webkit-appearance:none;width:1.1em;height:1.1em;margin-top:-.425em;border-radius:50%;background:#fff;border:1px solid #1f5eff}
.x12-rg::-moz-range-thumb{width:1.1em;height:1.1em;border-radius:50%;background:#fff;border:1px solid #1f5eff}
.x12-sl{display:flex;justify-content:space-between;margin-top:.15em}
.x12-sl button{font-size:.58em;font-weight:600;color:var(--g3);padding:.2em .1em}
.x12-sl button.on{color:#0f2a66}

/* ── 상세 창 (rem) ── */
.x12-vsv svg{display:block;width:100%;height:auto;max-width:46rem;margin:0 auto;overflow:visible;font-family:Pretendard,sans-serif}
.x12-vf{display:flex;align-items:stretch;justify-content:center;gap:.6rem;flex-wrap:wrap}
.x12-vf>div{min-width:7rem;padding:.9rem 1rem;border-radius:.9rem;background:#f5f7fa;text-align:center;animation:x12pop .45s var(--sp) backwards}
.x12-vf>div.on{background:#1f5eff;color:#fff}
.x12-vf>div.on small{color:#dbe6ff}
.x12-vf>span{align-self:center;font-size:1.3rem;font-weight:700;color:var(--g3)}
.x12-vf small{display:block;font-size:.72rem;font-weight:650;color:var(--g2)}
.x12-vf b{display:block;font-size:1.6rem;font-weight:800;letter-spacing:-.03em;margin-top:.25rem;font-variant-numeric:tabular-nums}
`);

/* ── 데이터 ── */
const X12_IMG=c=>`../sheet2/img/${c}.jpg`;
const X12_r1=v=>Math.round(v*10)/10;
const X12_sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v).toFixed(1);
// 폭포수: 공고 평균 72 → 역량 6개 (점수 − 공고 평균) × 가중치 → 보정 3개 → 종합 82
const X12_W=[.4,.3,.3,.3,.3,.3];
const X12_WF=(()=>{const a=[['공고 평균',72,'b','48명 종합 점수 평균']];
  FLW.forEach((f,i)=>a.push([f[0],X12_r1((f[1]-f[2])*X12_W[i]),'c',`${f[1]} − 평균 ${f[2]} = ${f[1]-f[2]} · 가중치 ${X12_W[i]}`,i]));
  a.push(['성향 반영',1.4,'x','직무 성향 문항과 가까운 정도'],['응답 신뢰',-.2,'x','빨리 넘긴 블록 1개만큼 덜어요'],['영상 반영',-.4,'x','영상 답변 6개 평가 반영']);
  const sum=X12_r1(a.reduce((s,x)=>s+x[1],0));a.push(['종합',sum,'t','윤태오 종합 점수']);return a})();
const X12_CSUM=X12_r1(X12_WF.filter(x=>x[2]==='c').reduce((s,x)=>s+x[1],0)),X12_XSUM=X12_r1(X12_WF.filter(x=>x[2]==='x').reduce((s,x)=>s+x[1],0));
// 관리도: 48명 기준 중심선과 한계
const X12_CC={
 rt:{n:'응답 속도',u:'초',ax:'블록',c:6.2,ucl:8.8,lcl:3.6,lo:0,hi:12,v:[6.1,5.8,6.6,7.0,5.9,6.4,6.2,5.5,2.1,6.0,6.8,7.2,6.3,5.7,6.1,6.6,10.4,6.9,6.2,5.8,6.5,6.0,5.6,6.3],
  nt:{8:'문항 73~81 · 빨리 넘겼어요',16:'문항 145~153 · 오래 머물렀어요'}},
 tm:{n:'응시 시간',u:'분',ax:'파트',c:10.8,ucl:14,lcl:7.6,lo:4,hi:20,v:[11.2,9.8,12.5,10.1,17.9,10.6,9.4,10.8],
  nt:{4:'상황 판단 파트 · 오래 머물렀어요'}}};
const X12_out=(m,v)=>v>m.ucl||v<m.lcl;
// 누적 영역: 단계별 남은 사람을 점수대로
const X12_STG=['역검 응시','영상 초대','영상 완료','1차 초대','1차 면접'];
const X12_BD=[['85점 이상',[5,5,5,4,4]],['80~84점',[9,9,8,5,5]],['75~79점',[12,11,9,4,3]],['70~74점',[11,8,6,1,0]],['70점 미만',[11,3,2,0,0]]];
const X12_BC=['#0f2a66','#1f5eff','#7ea3f5','#b8cbff','#e2e1fb'];
const X12_BME=1; // 윤태오 82 → 80~84점
const X12_TOT=X12_STG.map((s,i)=>X12_BD.reduce((a,b)=>a+b[1][i],0));
// 사이클 플롯: 요일별 × 주
const X12_DAY=ACT.map(a=>a.reduce((x,y)=>x+y,0));
const X12_WD=['월','화','수','목','금','토','일'];
const X12_CY=X12_WD.map((w,wd)=>{const pts=[];for(let d=1;d<=21;d++)if(d%7===wd)pts.push([Math.floor(d/7),d,X12_DAY[d-1]]);return pts});
const X12_MEAN=X12_CY.map(p=>p.reduce((a,x)=>a+x[2],0)/p.length);
const X12_MED=14;
// 막대 레이스: 주마다 종합 점수 (응시 전은 null)
const X12_RW=['1주 · 12/6','2주 · 12/13','3주 · 12/20','오늘 · 12/21'];
const X12_RP=[['김하린','c0','#3b82f6',[78,80,81,81]],['한승민','c3','#eab308',[80,77,76,76]],['이도윤','c9','#22c55e',[76,78,74,73]],['박서연','c2','#22c55e',[null,83,84,84]],
 ['신재윤','c4','#f97316',[null,75,75,75]],['최가은','c10','#8b5cf6',[null,79,78,72]],['윤태오','c1','#8b5cf6',[null,null,80,82]],['정유나','c5','#3b82f6',[null,null,68,70]]];
const X12_rank=w=>X12_RP.map((p,i)=>[i,p[3][w]]).filter(x=>x[1]!=null).sort((a,b)=>b[1]-a[1]||X12_RP[a[0]][0].localeCompare(X12_RP[b[0]][0])).map(x=>x[0]);
const X12_bx=v=>Math.max(2,(v-60)/30*100);

/* ── g1 폭포수 ── */
function X12_wf(sel){
  const Y=v=>200-(v-68)/16*168,bw=30,x0=56,st=(590-x0)/X12_WF.length;let run=0;
  const grid=[68,72,76,80,84].map(v=>`<line x1="${x0-8}" y1="${Y(v)}" x2="592" y2="${Y(v)}" stroke="#eef1f4" stroke-width=".8"/><text x="${x0-14}" y="${Y(v)+3}" text-anchor="end" font-size="8.5" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const bars=X12_WF.map((w,i)=>{const cx=x0+st*i+st/2,tot=w[2]==='b'||w[2]==='t',a=tot?68:run,b=tot?w[1]:X12_r1(run+w[1]);const top=Y(Math.max(a,b)),h=Math.max(1.2,Math.abs(Y(a)-Y(b))),ng=w[1]<0&&!tot;
    const prev=run;run=tot?w[1]:b;const on=sel==null||sel===i;
    const fill=w[2]==='b'?'#dbe6ff':w[2]==='t'?'#1f5eff':ng?'#5b5bd6':w[2]==='x'?'#22a7f0':'#7ea3f5';
    const conn=i<X12_WF.length-1?`<line x1="${cx+bw/2}" y1="${Y(run)}" x2="${cx+st-bw/2}" y2="${Y(run)}" stroke="#adb4bc" stroke-width=".7" stroke-dasharray="1.6 1.6"/>`:'';
    const lab=tot?`${w[1]}`:X12_sg(w[1]),lc=tot?'#16213a':ng?'#5b5bd6':'#0f2a66';
    const sub=w[2]==='c'?`${FLW[w[4]][1]} · 평균 ${FLW[w[4]][2]}`:w[2]==='x'?'보정':w[2]==='b'?'48명':'윤태오';
    return `<g class="${sel==null?'hv':''}" opacity="${on?1:.3}"${sel==null?T(`<b>${tot?w[1]:X12_sg(w[1])}</b>${w[0]} · ${w[3]}${tot?'':` · 누적 ${run}`}`)+` data-d="g1:${i}"`:''}>
     <rect x="${cx-st/2+2}" y="24" width="${st-4}" height="${200-24}" fill="transparent"/>
     <rect class="x12-wb ${ng?'ng':''}" style="--dl:${i*110}ms" x="${cx-bw/2}" y="${top}" width="${bw}" height="${h}" rx="2" fill="${fill}"/>
     <text class="x12-wl" style="--dl:${i*110+250}ms" x="${cx}" y="${ng?top+h+11:top-5}" text-anchor="middle" font-size="${tot?12:10}" font-weight="700" fill="${lc}">${lab}</text>
     <text x="${cx}" y="216" text-anchor="middle" font-size="9.5" font-weight="${tot?700:600}" fill="#16213a">${w[0]}</text>
     <text x="${cx}" y="228" text-anchor="middle" font-size="8.5" font-weight="500" fill="#858c96">${sub}</text></g>${conn}`}).join('');
  const bx=i=>x0+st*i+st/2,br=(a,b,t)=>`<path d="M${bx(a)-bw/2} 16v-4H${bx(b)+bw/2}v4" fill="none" stroke="#c3cad2" stroke-width=".8"/><text x="${(bx(a)+bx(b))/2}" y="8" text-anchor="middle" font-size="9" font-weight="650" fill="#50575f">${t}</text>`;
  return `<svg viewBox="0 -4 600 238">${grid}<line x1="${x0-8}" y1="200" x2="592" y2="200" stroke="#858c96" stroke-width=".8"/>${bars}
   <g class="x12-fd" pointer-events="none">${br(1,6,`역량 6개 ${X12_sg(X12_CSUM)}`)}${br(7,9,`보정 3개 ${X12_sg(X12_XSUM)}`)}</g></svg>`;
}
function g1(){
  return `<section class="pn wide" data-p="g1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>종합 82점은 어떻게 쌓였나</h3><div class="r"><span class="flt">윤태오 · 공고 평균에서 시작</span></div></div>
   <div class="x12-sv">${X12_wf(null)}</div>
   <div class="x12-lg"><span><i style="background:#7ea3f5"></i>역량 · (점수 − 공고 평균) × 가중치</span><span><i style="background:#22a7f0"></i>보정 더하기</span><span><i style="background:#5b5bd6"></i>보정 빼기</span><span><i style="background:#1f5eff"></i>종합</span></div>
  </section>`;
}

/* ── g2 관리도 ── */
function X12_cc(key,sel){
  const m=X12_CC[key],n=m.v.length,x0=30,x1=288,X=i=>x0+i*(x1-x0)/(n-1),Y=v=>158-(v-m.lo)/(m.hi-m.lo)*140;
  const ln=(v,t,c,d)=>`<line x1="${x0-6}" y1="${Y(v)}" x2="${x1+4}" y2="${Y(v)}" stroke="${c}" stroke-width="${d?.8:1}" ${d?'stroke-dasharray="3 2.4"':''}/><text x="${x1+4}" y="${Y(v)-3.5}" text-anchor="end" font-size="8.5" font-weight="600" fill="${c}">${t} ${v}</text>`;
  const step=n>12?4:1,xl=m.v.map((v,i)=>i%step===0||i===n-1?`<text x="${X(i)}" y="174" text-anchor="middle" font-size="8.5" font-weight="600" fill="#adb4bc">${i+1}</text>`:'').join('');
  const yl=[m.lo,(m.lo+m.hi)/2,m.hi].map(v=>`<text x="${x0-10}" y="${Y(v)+3}" text-anchor="end" font-size="8.5" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const pts=m.v.map((v,i)=>{const o=X12_out(m,v),on=sel==null||sel===i;
    return `<g class="${sel==null?'hv':''}"${sel==null?T(`<b>${v}${m.u}</b>${i+1}${m.ax} · 평균 ${m.c}${m.u}${o?' · '+m.nt[i]:''}`)+` data-d="g2:${key}-${i}"`:''} opacity="${on?1:.35}"><circle cx="${X(i)}" cy="${Y(v)}" r="7" fill="transparent"/>
     <circle class="x12-pt" style="--dl:${400+i*35}ms" cx="${X(i)}" cy="${Y(v)}" r="${o?3.6:2.4}" fill="${o?'#5b5bd6':'#fff'}" stroke="${o?'#5b5bd6':'#1f5eff'}" stroke-width="1"/>
     ${o?`<text x="${X(i)}" y="${v>m.c?Y(v)-8:Y(v)+15}" text-anchor="middle" font-size="8.5" font-weight="650" fill="#5b5bd6">${i+1}${m.ax}</text>`:''}</g>`}).join('');
  return `<svg viewBox="0 0 300 182">
   <defs><clipPath id="x12c${key}${sel==null?'p':'v'}"><rect class="x12-cr" x="0" y="0" width="300" height="182"/></clipPath></defs>
   <rect x="${x0-6}" y="${Y(m.ucl)}" width="${x1-x0+10}" height="${Y(m.lcl)-Y(m.ucl)}" fill="#1f5eff" fill-opacity=".05"/>
   ${yl}${ln(m.ucl,'위 한계','#5b5bd6',1)}${ln(m.lcl,'아래 한계','#5b5bd6',1)}${ln(m.c,'평균','#1f5eff',0)}
   <polyline clip-path="url(#x12c${key}${sel==null?'p':'v'})" points="${m.v.map((v,i)=>X(i)+','+Y(v)).join(' ')}" fill="none" stroke="#7ea3f5" stroke-width="1.1" stroke-linejoin="round"/>
   ${pts}${xl}<text x="${x0-10}" y="174" text-anchor="end" font-size="8.5" font-weight="600" fill="#adb4bc">${m.ax}</text>
  </svg>`;
}
function g2(){
  const o=k=>X12_CC[k].v.filter(v=>X12_out(X12_CC[k],v)).length;
  return `<section class="pn" data-p="g2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>평소 속도에서 벗어난 곳</h3><div class="r"><div class="tg x12-tg" id="x12t2"><button class="on" data-k="rt">응답 속도</button><button data-k="tm">응시 시간</button></div></div></div>
   <div class="x12-sv" id="x12c2">${X12_cc('rt',null)}</div>
   <div class="x12-lg"><span><i class="ln"></i>48명 평균</span><span><i class="dl"></i>48명 기준 한계</span><span><i style="background:#5b5bd6;border-radius:50%"></i>벗어난 점 · 영상과 함께 확인해요</span></div>
  </section>`;
}

/* ── g3 누적 영역 ── */
function X12_area(mode,sel){
  const x0=36,x1=284,X=i=>x0+i*(x1-x0)/(X12_STG.length-1),Y=v=>152-v*132;
  const val=(j,i)=>X12_BD[j][1][i]/(mode==='p'?X12_TOT[i]:48);
  const base=X12_STG.map(()=>0),layers=[];
  X12_BD.forEach((b,j)=>{const lo=base.slice(),hi=lo.map((v,i)=>v+val(j,i));hi.forEach((v,i)=>base[i]=v);layers.push([lo,hi])});
  const paths=X12_BD.map((b,j)=>{const [lo,hi]=layers[j],on=sel==null||sel===j;
    const d=`M${hi.map((v,i)=>X(i)+' '+Y(v)).join('L')}L${lo.map((v,i)=>[X(i),Y(v)]).reverse().map(p=>p.join(' ')).join('L')}Z`;
    return `<path class="${sel==null?'hv':''}" d="${d}" fill="${X12_BC[j]}" fill-opacity="${on?1:.25}" stroke="#fff" stroke-width=".8"${sel==null?T(`<b>${b[0]}</b>${X12_STG.map((s,i)=>b[1][i]).join(' → ')}명 · 남은 사람 중 ${Math.round(b[1][0]/X12_TOT[0]*100)}% → ${Math.round(b[1][4]/X12_TOT[4]*100)}%`)+` data-d="g3:${j}"`:''}/>`}).join('');
  const yt=(mode==='p'?[0,.5,1]:[0,24/48,1]).map(v=>`<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="#eef1f4" stroke-width=".7"/><text x="${x0-6}" y="${Y(v)+3}" text-anchor="end" font-size="8.5" font-weight="600" fill="#adb4bc">${mode==='p'?Math.round(v*100)+'%':Math.round(v*48)}</text>`).join('');
  const top=X12_STG.map((s,i)=>{const hi80=(X12_BD[0][1][i]+X12_BD[1][1][i]),v=mode==='p'?Math.round(hi80/X12_TOT[i]*100)+'%':X12_TOT[i]+'명',y=mode==='p'?Y(hi80/X12_TOT[i])-4:Y(X12_TOT[i]/48)-5;
    return `<text x="${X(i)}" y="${y}" text-anchor="middle" font-size="9" font-weight="700" fill="${mode==='p'?'#0f2a66':'#16213a'}">${v}</text>`}).join('');
  const me=layers[X12_BME].map((a,i)=>[X(i),Y((a+layers[X12_BME][1][i])/2)]);
  const meL=X12_STG.map((s,i)=>[X(i),Y((layers[X12_BME][0][i]+layers[X12_BME][1][i])/2)]);
  return `<svg viewBox="0 0 300 184">
   <defs><clipPath id="x12a${sel==null?'p':'v'}"><rect class="x12-cr" x="0" y="0" width="300" height="184"/></clipPath></defs>
   ${yt}<g clip-path="url(#x12a${sel==null?'p':'v'})">${paths}</g>
   <g class="x12-fd" pointer-events="none">${top}
    <polyline points="${meL.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#fff" stroke-width="1" stroke-dasharray="2 2"/>
    <circle cx="${meL[4][0]}" cy="${meL[4][1]}" r="3" fill="#16213a" stroke="#fff" stroke-width="1"/>
    <rect x="${meL[4][0]-52}" y="${meL[4][1]-7}" width="46" height="14" rx="7" fill="#16213a"/><text x="${meL[4][0]-29}" y="${meL[4][1]+3}" text-anchor="middle" font-size="8.5" font-weight="650" fill="#fff">윤태오 82</text></g>
   ${X12_STG.map((s,i)=>`<text x="${X(i)}" y="170" text-anchor="${i===0?'start':i===X12_STG.length-1?'end':'middle'}" dx="${i===0?-8:i===X12_STG.length-1?8:0}" font-size="8.5" font-weight="600" fill="#50575f">${s}</text>`).join('')}
  </svg>`;
}
function g3(){
  return `<section class="pn" data-p="g3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>단계마다 어떤 점수대가 남았나</h3><div class="r"><div class="tg x12-tg" id="x12t3"><button class="on" data-k="n">인원</button><button data-k="p">비율</button></div></div></div>
   <div class="x12-sv" id="x12c3">${X12_area('n',null)}</div>
   <div class="x12-lg">${X12_BD.map((b,j)=>`<span><i style="background:${X12_BC[j]}"></i>${b[0]}</span>`).join('')}</div>
  </section>`;
}

/* ── g4 사이클 플롯 ── */
function X12_cycle(sel){
  const x0=30,x1=292,gw=(x1-x0)/7,Y=v=>140-v/6*112,mx=Math.max(...X12_MEAN);
  const grid=[0,2,4,6].map(v=>`<line x1="${x0}" y1="${Y(v)}" x2="${x1}" y2="${Y(v)}" stroke="#eef1f4" stroke-width=".7"/><text x="${x0-6}" y="${Y(v)+3}" text-anchor="end" font-size="8.5" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const gs=X12_CY.map((pts,wd)=>{const gx=x0+wd*gw,px=w=>gx+gw*.2+w/3*gw*.6,mn=X12_MEAN[wd],top=Math.abs(mn-mx)<.01,on=sel==null||sel===wd;
    const dots=pts.map(([w,d,v],q)=>{const me=d===X12_MED;return `<g class="${sel==null?'hv':''}"${sel==null?T(`<b>${v}명</b>12월 ${d}일 ${X12_WD[wd]}요일${me?' · 윤태오 응시':''}`)+` data-d="g4:${wd}"`:''}><circle cx="${px(w)}" cy="${Y(v)}" r="6" fill="transparent"/><circle class="x12-pt" style="--dl:${300+(wd*3+q)*40}ms" cx="${px(w)}" cy="${Y(v)}" r="${me?3:2.4}" fill="${me?'#16213a':'#fff'}" stroke="${me?'#fff':'#1f5eff'}" stroke-width="1"/></g>`}).join('');
    return `<g class="${sel==null?'hv':''}" opacity="${on?1:.3}"${sel==null?T(`<b>평균 ${mn.toFixed(1)}명</b>${X12_WD[wd]}요일 · ${pts.map(p=>p[2]).join(' → ')}명`)+` data-d="g4:${wd}"`:''}>
     ${top?`<rect x="${gx+2}" y="18" width="${gw-4}" height="${140-18}" rx="4" fill="#1f5eff" fill-opacity=".06" stroke="#1f5eff" stroke-opacity=".2" stroke-width=".8"/>`:`<rect x="${gx+2}" y="18" width="${gw-4}" height="${140-18}" fill="transparent"/>`}
     <line x1="${gx+gw*.12}" y1="${Y(mn)}" x2="${gx+gw*.88}" y2="${Y(mn)}" stroke="#1f5eff" stroke-width="1.2"/>
     <polyline points="${pts.map(([w,d,v])=>px(w)+','+Y(v)).join(' ')}" fill="none" stroke="#7ea3f5" stroke-width="1"/>
     ${dots}
     ${wd?`<line x1="${gx}" y1="20" x2="${gx}" y2="140" stroke="#e3e7ec" stroke-width=".7"/>`:''}
     <text x="${gx+gw/2}" y="156" text-anchor="middle" font-size="9.5" font-weight="${top?700:600}" fill="${top?'#1f5eff':'#16213a'}">${X12_WD[wd]}</text>
     <text x="${gx+gw/2}" y="168" text-anchor="middle" font-size="8.5" font-weight="500" fill="#858c96">${mn.toFixed(1)}</text></g>`}).join('');
  return `<svg viewBox="0 0 300 176">${grid}<line x1="${x0}" y1="140" x2="${x1}" y2="140" stroke="#858c96" stroke-width=".8"/>${gs}</svg>`;
}
function g4(){
  return `<section class="pn" data-p="g4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>어느 요일에 응시가 많나</h3><div class="r"><span class="flt">12/1 ~ 12/21 · 요일마다 3주</span></div></div>
   <div class="x12-sv">${X12_cycle(null)}</div>
   <div class="x12-lg"><span><i class="ln"></i>요일 평균</span><span><i style="background:#fff;box-shadow:inset 0 0 0 1px #1f5eff;border-radius:50%"></i>그 주 그 요일</span><span><i class="me"></i>윤태오 12/14 월</span></div>
  </section>`;
}

/* ── g5 막대 레이스 ── */
function X12_rows(w){
  const ord=X12_rank(w),pv=w?X12_rank(w-1):[];
  return X12_RP.map((p,i)=>{const r=ord.indexOf(i),v=p[3][w],me=p[0]==='윤태오';
    if(r<0)return `<div class="x12-br no" style="--r:${X12_RP.length-1}" data-i="${i}"></div>`;
    const pr=pv.indexOf(i),ch=!w?['','첫 주']:pr<0?['n','새로']:pr>r?['u','▲ '+(pr-r)]:pr<r?['d','▼ '+(r-pr)]:['','그대로'];
    return `<div class="x12-br hv ${me?'me':''}" style="--r:${r}" data-i="${i}"${T(`<b>${v}</b>${p[0]} · ${X12_RW[w]} ${r+1}위`)} data-d="g5:${i}">
     <span class="rk">${r+1}</span><img src="${X12_IMG(p[1])}" alt=""><span class="nm"><i style="background:${p[2]}"></i>${p[0]}</span>
     <div class="tk"><i style="width:${X12_bx(v)}%"></i></div><b>${v}</b><span class="ch ${ch[0]}">${ch[1]}</span></div>`}).join('');
}
function g5(){
  const w=X12_RW.length-1;
  return `<section class="pn" data-p="g5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>주마다 순위가 어떻게 바뀌었나</h3><div class="r"><span class="flt" id="x12w5">${X12_RW[w]}</span></div></div>
   <div class="x12-rc" id="x12r5">${X12_rows(w)}</div>
   <div class="x12-sb"><input class="x12-rg" id="x12s5" type="range" min="0" max="${w}" step="1" value="${w}" style="--p:100%" aria-label="주 고르기">
    <div class="x12-sl">${X12_RW.map((r,i)=>`<button class="${i===w?'on':''}" data-w="${i}">${r.split(' · ')[0]}</button>`).join('')}</div></div>
  </section>`;
}
function X12_setW(sec,w){
  const ord=X12_rank(w),pv=w?X12_rank(w-1):[];
  $$('#x12r5 .x12-br',sec).forEach(el=>{const i=+el.dataset.i,p=X12_RP[i],r=ord.indexOf(i),v=p[3][w];
    if(r<0){el.classList.add('no');el.style.setProperty('--r',X12_RP.length-1);return}
    if(el.classList.contains('no')||!el.children.length){const t=document.createElement('div');t.innerHTML=X12_rows(w);el.replaceWith($(`[data-i="${i}"]`,t));return}
    const pr=pv.indexOf(i),ch=!w?['','첫 주']:pr<0?['n','새로']:pr>r?['u','▲ '+(pr-r)]:pr<r?['d','▼ '+(r-pr)]:['','그대로'];
    el.style.setProperty('--r',r);$('.rk',el).textContent=r+1;$('.tk i',el).style.width=X12_bx(v)+'%';$('b',el).textContent=v;
    const c=$('.ch',el);c.className='ch '+ch[0];c.textContent=ch[1];el.dataset.tip=`<b>${v}</b>${p[0]} · ${X12_RW[w]} ${r+1}위`});
  const s=$('#x12s5',sec);s.value=w;s.style.setProperty('--p',w/(X12_RW.length-1)*100+'%');
  $('#x12w5',sec).textContent=X12_RW[w];$$('.x12-sl button',sec).forEach(b=>b.classList.toggle('on',+b.dataset.w===w));
}

/* ── 상세 ── */
const X12_sm=t=>` <small style="color:var(--g3);font-weight:600">· ${t}</small>`;
Object.assign(D,{
 g1:k=>{const i=+k,w=X12_WF[i];return {t:'종합 점수가 쌓인 과정 · 윤태오',s:`${w[0]} ${w[2]==='b'||w[2]==='t'?w[1]:X12_sg(w[1])} · ${w[3]}`,
  h:pipe(['역검 214문항 · 영상 답변 6개',['역량 6개','성향 · 신뢰 · 영상']],['공고 평균에서 시작해 항목마다 더하고 빼기',['역량은 (점수 − 평균) × 가중치']],[`공고 평균 72 → 종합 ${X12_WF[X12_WF.length-1][1]}`,[`역량 ${X12_sg(X12_CSUM)}`,`보정 ${X12_sg(X12_XSUM)}`]])
   +tbl(['항목','더하고 뺀 크기','점'],X12_WF.slice(1,-1).map((x,j)=>[x[0]+X12_sm(x[2]==='c'?'역량':'보정'),Math.abs(x[1]),X12_sg(x[1]),j+1===i]),3.5)}},
 g2:k=>{const [key,ix]=k.split('-'),m=X12_CC[key],i=+ix,v=m.v[i],o=X12_out(m,v);return {t:`${m.n} · ${i+1}${m.ax}`,s:`${v}${m.u} · 48명 평균 ${m.c}${m.u}${o?' · '+m.nt[i]:''}`,
  h:pipe([key==='rt'?'역검 214문항 응답 기록':'역검 8파트 응시 기록',[key==='rt'?'9문항씩 24블록':'파트 8개']],['48명 평균과 한계선 안팎 보기',['한계 = 평균 ± 3 표준편차']],[`벗어난 점 ${m.v.filter(x=>X12_out(m,x)).length}개`,Object.entries(m.nt).map(([q,t])=>`${+q+1}${m.ax} · ${t.split(' · ')[1]}`)])
   +tbl(['기준','값',m.u],[[`${i+1}${m.ax} · 윤태오`,v,v,true],['48명 평균',m.c,m.c,false],['위 한계',m.ucl,m.ucl,false],['아래 한계',m.lcl,m.lcl,false]],m.hi)}},
 g3:k=>{const j=+k,b=X12_BD[j];return {t:`점수대 · ${b[0]}`,s:`${b[1][0]}명 → ${b[1][4]}명${j===X12_BME?' · 윤태오 82':''}`,
  h:pipe(['역검 종합 점수 48명',['점수대 5개']],['단계마다 남은 사람을 점수대로 쌓기',['인원 · 비율 두 가지로']],[`${b[0]} 비율 ${Math.round(b[1][0]/X12_TOT[0]*100)}% → ${Math.round(b[1][4]/X12_TOT[4]*100)}%`,['80점 이상 29% → 75%']])
   +tbl(['단계','남은 사람','명'],X12_STG.map((s,i)=>[s+X12_sm(`전체 ${X12_TOT[i]}명`),b[1][i],b[1][i],false]),Math.max(...b[1],1))}},
 g4:k=>{const wd=+k,pts=X12_CY[wd];return {t:`${X12_WD[wd]}요일 응시`,s:`평균 ${X12_MEAN[wd].toFixed(1)}명 · ${pts.length}주`,
  h:pipe(['응시 기록 48건',['12월 1일 ~ 21일']],['요일마다 주별 응시를 나란히',['가로선 = 요일 평균']],[`${X12_WD[X12_MEAN.indexOf(Math.max(...X12_MEAN))]}요일 평균이 가장 높아요`,X12_WD.map((w,q)=>[w,X12_MEAN[q]]).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>`${x[0]} ${x[1].toFixed(1)}명`)])
   +tbl(['날짜','응시 인원','명'],pts.map(([w,d,v])=>[`12월 ${d}일`+(d===X12_MED?X12_sm('윤태오'):''),v,v,d===X12_MED]),6)}},
 g5:k=>{const i=+k,p=X12_RP[i];return {t:`주별 순위 · ${p[0]}`,s:`${X12_RW[3]} ${p[3][3]}점 · ${X12_rank(3).indexOf(i)+1}위`,
  h:pipe(['응시한 사람의 주별 종합 점수',['상위 8명']],['주마다 점수 높은 순으로 줄 세우기',['영상 · 면접 점수가 더해지면 바뀌어요']],[`${p[0]} ${p[3].map((v,w)=>v==null?null:X12_rank(w).indexOf(i)+1).filter(x=>x).join(' → ')}위`,[`지금 ${p[3][3]}점`]])
   +tbl(['주','종합 점수','점'],X12_RW.map((r,w)=>[r+(p[3][w]==null?X12_sm('응시 전'):X12_sm(X12_rank(w).indexOf(i)+1+'위')),p[3][w]||0,p[3][w]==null?'−':p[3][w],w===3]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 g1:k=>{const i=+k,w=X12_WF[i];let body;
  if(w[2]==='c'){const f=FLW[w[4]];body=`<div class="x12-vf"><div><small>윤태오 ${f[0]}</small><b>${f[1]}</b></div><span>−</span><div style="animation-delay:.08s"><small>공고 평균</small><b>${f[2]}</b></div><span>×</span><div style="animation-delay:.16s"><small>가중치</small><b>${X12_W[w[4]]}</b></div><span>=</span><div class="on" style="animation-delay:.24s"><small>더한 점수</small><b>${X12_sg(w[1])}</b></div></div>`}
  else body=`<div class="x12-vf"><div><small>공고 평균</small><b>72</b></div><span>+</span><div style="animation-delay:.08s"><small>역량 6개</small><b>${X12_sg(X12_CSUM)}</b></div><span>+</span><div style="animation-delay:.16s"><small>보정 3개</small><b>${X12_sg(X12_XSUM)}</b></div><span>=</span><div class="on" style="animation-delay:.24s"><small>종합</small><b>${X12_WF[X12_WF.length-1][1]}</b></div></div>`;
  return `<div class="vz"><h4>${w[0]} · 계산<small>${w[3]}</small></h4>${body}<div class="x12-vsv" style="margin-top:1.25rem">${X12_wf(i)}</div></div>`},
 g2:k=>{const [key,ix]=k.split('-');return `<div class="vz"><h4>${X12_CC[key].n} · ${+ix+1}${X12_CC[key].ax}<small>48명 기준 평균과 한계</small></h4><div class="x12-vsv">${X12_cc(key,+ix)}</div></div>`},
 g3:k=>`<div class="vz"><h4>${X12_BD[+k][0]} · 단계마다 비율<small>남은 사람 = 100%</small></h4><div class="x12-vsv">${X12_area('p',+k)}</div></div>`,
 g4:k=>`<div class="vz"><h4>${X12_WD[+k]}요일 · 일주일 안에서<small>요일마다 3주 · 가로선 = 평균</small></h4><div class="x12-vsv">${X12_cycle(+k)}</div></div>`,
 g5:k=>{const i=+k,p=X12_RP[i],n=X12_RP.length,X=w=>40+w*120,Y=r=>20+r*18;
  const ln=X12_RP.map((q,j)=>{const pts=X12_RW.map((r,w)=>{const rk=X12_rank(w).indexOf(j);return rk<0?null:[X(w),Y(rk)]}).filter(Boolean);const on=j===i;
   return `<polyline points="${pts.map(x=>x.join(',')).join(' ')}" fill="none" stroke="${on?'#1f5eff':'#dbe6ff'}" stroke-width="${on?2:1}"/>${pts.map(x=>`<circle cx="${x[0]}" cy="${x[1]}" r="${on?4:2.5}" fill="${on?'#1f5eff':'#fff'}" stroke="${on?'#fff':'#b8cbff'}" stroke-width="1"/>`).join('')}${on?'':`<text x="${pts[pts.length-1][0]+8}" y="${pts[pts.length-1][1]+3}" font-size="8" font-weight="500" fill="#adb4bc">${q[0]}</text>`}`}).join('');
  const lab=X12_RW.map((r,w)=>{const rk=X12_rank(w).indexOf(i);return `<text x="${X(w)}" y="${Y(n)+6}" text-anchor="middle" font-size="9" font-weight="600" fill="#858c96">${r}</text>${rk<0?'':`<text x="${X(w)}" y="${Y(rk)-8}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1f5eff">${p[3][w]}</text>`}`}).join('');
  const yl=Array.from({length:n},(x,r)=>`<text x="14" y="${Y(r)+3}" text-anchor="middle" font-size="8.5" font-weight="600" fill="#adb4bc">${r+1}</text>`).join('');
  return `<div class="vz"><h4>${p[0]} · 순위 흐름<small>선 위 숫자 = 종합 점수</small></h4><div class="x12-vsv"><svg viewBox="0 0 460 ${Y(n)+12}">${yl}${ln}${lab}</svg></div></div>`}
});

Object.assign(PIC,{
 g1:'<path d="M4 20h16" stroke-opacity=".5"/><rect x="4.5" y="12" width="3" height="8" rx=".5"/><rect x="8.8" y="8.5" width="3" height="3.5" rx=".5"/><rect x="13" y="6" width="3" height="2.5" rx=".5"/><rect x="17.2" y="6" width="3" height="14" rx=".5" fill="currentColor"/>',
 g2:'<path d="M3.5 7h17M3.5 17h17" stroke-dasharray="2 2" stroke-opacity=".5"/><path d="M3.5 12h17" stroke-opacity=".5"/><path d="M4 12l3-1.5 3 2 3-1 3 1.5 3-8"/><circle cx="19" cy="5" r="1.5" fill="currentColor"/>',
 g3:'<path d="M4 19.5h16" stroke-opacity=".5"/><path d="M4 6l5 3 5 4 6 1.5"/><path d="M4 12l5 2 5 2.5 6 1"/><circle cx="20" cy="14.5" r="1.4" fill="currentColor"/>',
 g4:'<path d="M4 20h16" stroke-opacity=".5"/><path d="M4 13h4M10 9h4M16 12h4" stroke-opacity=".5"/><path d="M4.5 15l3-4M10.5 11l3-4M16.5 14l3-3"/><circle cx="13.5" cy="7" r="1.4" fill="currentColor"/>',
 g5:'<path d="M4 4v16" stroke-opacity=".5"/><path d="M4 7h12M4 12h9M4 17h6"/><path d="M19.5 10l-2 2 2 2"/><circle cx="16" cy="7" r="1.4" fill="currentColor"/>'
});

addIdea({no:'12',id:'s12',name:'점수가 만들어진 과정',isNew:true,
 desc:'종합 점수가 쌓인 순서, 평소 속도에서 벗어난 곳, 단계별로 남은 점수대, 요일 패턴, 주마다 바뀐 순위를 봐요',
 from:[['폭포수 차트','종합 82점은 어떻게 쌓였나'],['관리도','평소 속도에서 벗어난 곳'],['누적 영역 차트','단계마다 어떤 점수대가 남았나'],['사이클 플롯','어느 요일에 응시가 많나'],['막대 레이스 + 스크럽','주마다 순위가 어떻게 바뀌었나']],
 body:()=>`<div class="stage">${g1()}${g2()}${g3()}${g4()}${g5()}</div>`,
 init:sec=>{
  sec.addEventListener('click',e=>{
   const b2=e.target.closest('#x12t2 button');if(b2){$$('#x12t2 button',sec).forEach(x=>x.classList.toggle('on',x===b2));$('#x12c2',sec).innerHTML=X12_cc(b2.dataset.k,null);return}
   const b3=e.target.closest('#x12t3 button');if(b3){$$('#x12t3 button',sec).forEach(x=>x.classList.toggle('on',x===b3));$('#x12c3',sec).innerHTML=X12_area(b3.dataset.k,null);return}
   const b5=e.target.closest('.x12-sl button');if(b5){X12_setW(sec,+b5.dataset.w)}
  });
  sec.addEventListener('input',e=>{if(e.target.id==='x12s5')X12_setW(sec,+e.target.value)});
 }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 g1:{q:'윤태오 종합 82점은 무엇이 더해지고 빠져서 나왔어요?',r:[['bar','왼쪽 막대: 시작점인 공고 평균 72'],['bar','떠 있는 막대: 항목마다 더하거나 뺀 점수. 보라는 뺀 점수'],['dash','점선: 앞 항목까지 쌓인 점수']],f:'가장 긴 떠 있는 막대(분석력 +3.2)',c:'세로축이 68부터 시작해요. 막대 길이는 차이만 크게 보여 줘요.'},
 g2:{q:'응시 중 평소 속도에서 벗어난 곳이 있어요?',r:[['dot','점 하나: 문항 블록(또는 파트) 하나의 윤태오 기록'],['line','파란 선: 48명 평균'],['dash','보라 점선: 48명 기준 한계. 밖에 나간 점은 보라색']],f:'한계선 밖으로 나간 보라 점',c:'벗어났다고 부정행위라는 뜻이 아니에요. 그 구간을 영상과 함께 확인해요.'},
 g3:{q:'단계가 지날수록 어떤 점수대가 남았어요?',r:[['area','색 면: 역검 종합 점수대. 진할수록 높은 점수대'],['line','가로축: 응시부터 1차 면접까지 단계'],['me','검은 점: 윤태오(80~84점대)']],f:'비율로 바꿨을 때 위쪽 숫자(80점 이상 비율)',c:'인원 보기에서는 전체가 줄어서 면이 얇아져요. 구성 변화는 비율 보기로 봐요.'},
 g4:{q:'어느 요일에 응시가 많았어요?',r:[['dot','점 하나: 그 주 그 요일 응시 인원'],['line','짧은 가로선: 그 요일 3주 평균'],['area','옅은 상자: 평균이 가장 높은 요일']],f:'가로선이 가장 높은 요일',c:'3주뿐이라 한 주만 많아도 평균이 크게 흔들려요.'},
 g5:{q:'주마다 상위 지원자 순위가 어떻게 바뀌었어요?',r:[['bar','막대 길이: 그 주까지의 종합 점수'],['pic','사진과 색 점: 지원자와 성향(사람 표시에만 써요)'],['cell','오른쪽 칩: 지난주보다 오르내린 순위']],f:'슬라이더를 움직일 때 윤태오 줄이 옮겨 가는 자리',c:'응시가 늦은 사람은 늦게 나타나요. 순위는 보는 순서를 돕는 참고값이에요.'}
});

/* ── 데이터 해석 (t · n) ── */
Object.entries({
 g1:{t:['윤태오 종합 <b>82점</b>은 공고 평균 <b>72점</b>보다 <b>10점</b> 높아요.','10점 중 <b>9.2점</b>이 역량에서 왔고, 그중 <b>분석력 +3.2</b>가 가장 커요.','협업은 +0.6으로 가장 작고, 응답 신뢰(−0.2)와 영상(−0.4)에서 조금 빠졌어요.'],n:'분석력은 실제 사례로 검증하고, 협업은 2차에서 갈등 경험을 물어봐요.'},
 g2:{t:['응답 속도 24블록 중 <b>2블록</b>이 48명 기준 한계를 벗어났어요.','<b>9블록</b>(문항 73~81)은 <b>2.1초</b>로 빨리 넘겼고, <b>17블록</b>(문항 145~153)은 <b>10.4초</b>로 오래 머물렀어요.','파트로 보면 <b>상황 판단 파트</b>가 <b>17.9분</b>으로 한계 14분보다 길어요. 나머지는 평소 범위예요.'],n:'9블록과 17블록 구간을 응시 영상에서 확인해요.'},
 g3:{t:['80점 이상 비율이 역검 응시 때 <b>29%</b>에서 1차 면접에서는 <b>75%</b>로 늘었어요.','인원은 <b>48명 → 12명</b>으로 줄었고, 70점 미만 11명은 1차 면접에 한 명도 없어요.','윤태오가 속한 80~84점대는 9명 중 5명이 1차 면접까지 남았어요.'],n:'1차 면접에서는 비슷한 점수끼리라 점수 말고 면접 근거로 비교해요.'},
 g4:{t:['응시가 가장 많은 요일은 <b>수·목·토</b>로 평균 <b>3.0명</b>이에요.','월요일은 평균 1.0명으로 가장 적고, 금요일은 1.3명이에요.','모든 요일이 주가 지날수록 늘었고, 셋째 주 목요일(12/17)이 <b>6명</b>으로 가장 많아요.'],n:'응시 독려 안내는 화요일에 보내 수·목 응시를 받쳐 줘요.'},
 g5:{t:['오늘 기준 윤태오는 <b>82점</b>으로 <b>2위</b>예요. 1위는 박서연 84점이에요.','윤태오는 셋째 주에 80점 3위로 처음 들어왔고, 영상면접 점수가 더해져 <b>한 계단 올랐어요</b>.','최가은은 둘째 주 3위(79점)에서 오늘 7위(72점)로 가장 많이 내려갔어요.'],n:'순위가 크게 바뀐 최가은은 어느 점수에서 내려갔는지 상세에서 확인해요.'}
}).forEach(([k,v])=>Object.assign(window.GUIDE[k]=window.GUIDE[k]||{},v));
