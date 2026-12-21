/* ══ 17 채용 운영 리포트 ══
   n1 코호트 삼각 표 · n2 헥스 타일 지도 · n3 불릿 KPI · n4 다이버징 누적 막대 · n5 파레토 차트 (넓게) */
addCSS(`
@keyframes x17pop{from{opacity:0;transform:scale(.4)}}
@keyframes x17up{from{opacity:0;transform:translateY(.4rem)}}
.x17-sv{width:100%;height:auto;display:block;overflow:visible;font-family:Pretendard,sans-serif}
.x17-lg{display:inline-flex;align-items:center;gap:.4em;font-size:.58em;color:var(--g2);font-weight:500;white-space:nowrap}
.x17-lg i{display:inline-block;width:.75em;height:.75em;border-radius:.2em}
.x17-lg i.ln{width:1.3em;height:0;border-radius:0;border-top:1px solid #1748c8}
.x17-lg i.ds{width:1.3em;height:0;border-radius:0;border-top:1px dashed #5b5bd6}
.x17-lg i.tk{width:1px;height:1em;border-radius:0;background:#16213a}
.x17-lg i.rp{width:3.4em;height:.6em;border-radius:99px}

/* n1 코호트 삼각 표 */
.x17-co{flex:1;display:grid;grid-template-columns:8.4em 2.4em repeat(3,1fr);gap:.3em;margin-top:.9em;align-content:center}
.x17-hd{font-size:.58em;color:var(--g2);font-weight:600;text-align:center;align-self:end;padding-bottom:.35em}
.x17-hd.l{text-align:left}
.x17-nm{display:flex;align-items:center;gap:.5em;min-width:0;padding:0 .3em;border-radius:.45em}
.x17-nm i{flex:none;width:.42em;height:.42em;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 1px #b8cbff}
.x17-nm.same i{background:#1f5eff;box-shadow:none}
.x17-nm div{min-width:0}
.x17-nm b{display:block;font-size:.66em;font-weight:600;white-space:nowrap}
.x17-nm small{display:block;font-size:.54em;color:var(--g2);font-weight:500;margin-top:.1em;white-space:nowrap}
.x17-nn{font-size:.62em;color:var(--g1);font-weight:600;text-align:center;align-self:center}
.x17-cc{height:2.35em;border-radius:.4em;display:grid;place-items:center;background:var(--h);color:var(--fc)}
.x17-cc b{font-size:.68em;font-weight:650;letter-spacing:-.01em}
.x17-cc.na{background:transparent;border:1px dashed #c9d6f5}
.x17-cc.na span{font-size:.54em;color:var(--g3);font-weight:600}
.x17-cc.av{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.2);color:#1748c8}
.x17-sep{grid-column:1/-1;height:1px;background:#e3e9f5;margin:.25em 0}
.pn:not(.in) .x17-cc{opacity:0}
.pn.in .x17-cc{animation:x17pop .5s var(--sp) backwards;animation-delay:var(--dl)}

/* n2 헥스 타일 지도 */
.x17-hw{flex:1;display:grid;grid-template-columns:1.1fr 1fr;gap:1.2em;align-items:center;margin-top:.4em}
.x17-hx{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x17-hx{opacity:0}
.pn.in .x17-hx{animation:x17pop .55s var(--sp) backwards;animation-delay:var(--dl)}
.x17-hs .big{margin:0 0 .9em}
.x17-rr{display:grid;grid-template-columns:2.4em 1fr 1.6em;align-items:center;gap:.6em;height:2em;padding:0 .4em;border-radius:.45em}
.x17-rr span{font-size:.62em;font-weight:600}
.x17-rr div{height:.36em;border-radius:99px;background:#eef3ff;overflow:hidden}
.x17-rr div i{display:block;height:100%;border-radius:99px;background:#1f5eff;transition:width 1s var(--e) var(--dl)}
.pn:not(.in) .x17-rr div i{width:0!important}
.x17-rr em{font-style:normal;font-size:.62em;font-weight:650;text-align:right;font-variant-numeric:tabular-nums}
.pn[data-p="n2"].x17-sync .hv.hot{opacity:1!important}
.pn[data-p="n2"].x17-sync .x17-rr.hot{background:rgba(31,94,255,.06)}

/* n3 불릿 KPI */
.x17-bw{flex:1;display:flex;flex-direction:column;justify-content:space-around;margin-top:.6em}
.x17-br{display:grid;grid-template-columns:7.4em 1fr 5em;align-items:center;gap:1em;padding:.4em .5em;border-radius:.6em}
.x17-bn b{display:block;font-size:.68em;font-weight:600;white-space:nowrap}
.x17-bn small{display:block;font-size:.55em;color:var(--g2);font-weight:500;margin-top:.15em;white-space:nowrap}
.x17-bt{position:relative;height:1.45em}
.x17-bt .bd{position:absolute;top:0;bottom:0}
.x17-bt .bd:first-child{border-radius:.3em 0 0 .3em}.x17-bt .bd:nth-child(3){border-radius:0 .3em .3em 0}
.x17-bt .vb{position:absolute;left:0;top:50%;height:.4em;margin-top:-.2em;background:#1f5eff;transition:width 1.1s var(--e) var(--dl)}
.x17-bt .vb.lo{background:#5b5bd6}
.pn:not(.in) .x17-bt .vb{width:0!important}
.x17-bt .tk{position:absolute;top:-.2em;bottom:-.2em;width:1px;margin-left:-.5px;background:#16213a}
.x17-bt .ax{position:absolute;left:0;right:0;top:100%;height:.3em}
.x17-bt .ax i{position:absolute;top:.15em;width:1px;height:.25em;background:#c3cad2}
.x17-bv{text-align:right;white-space:nowrap}
.x17-bv b{font-size:.92em;font-weight:650;letter-spacing:-.02em}
.x17-bv b span{font-size:.6em;font-weight:600;margin-left:.1em;color:var(--g1)}
.x17-bv small{display:block;font-size:.54em;font-weight:600;color:#1748c8;margin-top:.15em}
.x17-bv small.lo{color:#5b5bd6}

/* n4 다이버징 누적 막대 */
.x17-dw{flex:1;display:flex;flex-direction:column;justify-content:center;margin-top:.6em}
.x17-dr{display:grid;grid-template-columns:8.6em 1fr 2.6em;align-items:center;gap:.7em;height:2.2em;padding:0 .3em;border-radius:.45em}
.x17-dl{font-size:.64em;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.x17-dt{position:relative;height:1.25em}
.x17-dg{position:absolute;inset:0;transform-origin:var(--c) 50%;transition:transform .9s var(--e) var(--dl)}
.pn:not(.in) .x17-dg{transform:scaleX(0)}
.x17-dg i{position:absolute;top:0;bottom:0;box-shadow:inset -1px 0 0 rgba(255,255,255,.95)}
.x17-c0{position:absolute;top:-.35em;bottom:-.35em;width:1px;margin-left:-.5px;background:#858c96;z-index:1;pointer-events:none}
.x17-dp{font-size:.66em;font-weight:650;color:#1748c8;text-align:right;font-variant-numeric:tabular-nums}
.x17-dp.lo{color:#5b5bd6}
.x17-dx{display:grid;grid-template-columns:8.6em 1fr 2.6em;gap:.7em;height:1.3em;padding:0 .3em}
.x17-dx div{position:relative}
.x17-dx em{position:absolute;top:.2em;transform:translateX(-50%);font-style:normal;font-size:.54em;color:var(--g3);font-weight:600;white-space:nowrap}
.x17-dlg{display:flex;justify-content:center;flex-wrap:wrap;gap:.3em 1.1em;margin-top:.5em}

/* n5 파레토 */
.x17-pw{flex:1;display:flex;align-items:center;margin-top:.5em}
.x17-pb{transform-box:fill-box;transform-origin:50% 100%;transition:transform .8s var(--e) var(--dl)}
.pn:not(.in) .x17-pb{transform:scaleY(0)}
.x17-pl{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.3s var(--e) .55s}
.pn:not(.in) .x17-pl{stroke-dashoffset:1}
.x17-pp{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x17-pp{opacity:0}
.pn.in .x17-pp{animation:x17pop .45s var(--sp) backwards;animation-delay:var(--dl)}

/* 상세 창 (rem) */
.x17-vrow{display:grid;grid-template-columns:7rem 1fr 4.5rem;align-items:center;gap:1rem;height:2.1rem;font-size:.82rem;font-weight:650}
.x17-vrow .t{position:relative;height:.7rem;border-radius:99px;background:#eef3ff}
.x17-vrow .t i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;animation:x17grow .7s var(--e) both}
.x17-vrow .t i.p{top:.18rem;bottom:.18rem;background:transparent;box-shadow:inset 0 0 0 1px #16213a;border-radius:99px}
.x17-vrow em{font-style:normal;text-align:right;color:var(--g1);font-variant-numeric:tabular-nums}
@keyframes x17grow{from{transform:scaleX(0)}}
.x17-vrow .t i{transform-origin:left}
.x17-wf{display:grid;grid-template-columns:repeat(14,1fr);gap:.3rem;max-width:34rem}
.x17-wf i{aspect-ratio:1;border-radius:.25rem;background:#eef1f6;animation:x17pop .4s var(--sp) both}
.x17-wf i.on{background:#1f5eff}
.x17-vl{display:flex;flex-wrap:wrap;gap:.4rem 1.2rem;margin-top:.9rem;font-size:.75rem;font-weight:650;color:var(--g1)}
.x17-vl span{display:inline-flex;align-items:center;gap:.4rem}
.x17-vl i{width:.7rem;height:.7rem;border-radius:.2rem}
`);

/* 블루 단계 색: 0(옅음) → 1(진함) */
const X17_RAMP=['#eef3ff','#d6e2ff','#b8cbff','#9db8f7','#7ea3f5','#1f5eff','#1748c8'];
const X17_col=t=>{t=Math.max(0,Math.min(1,t));const n=X17_RAMP.length-1,i=Math.min(n-1,Math.floor(t*n)),f=t*n-i,h=s=>[1,3,5].map(k=>parseInt(s.substr(k,2),16)),a=h(X17_RAMP[i]),b=h(X17_RAMP[i+1]);
  return `rgb(${a.map((x,j)=>Math.round(x+(b[j]-x)*f)).join(',')})`};
const X17_ink=t=>t>.62?'#fff':'#16213a';
const X17_NM=(n,s)=>`${n} <small style="color:var(--g3);font-weight:600">· ${s}</small>`;

/* ── n1 코호트 삼각 표: 공고별 입사 뒤 유지율 ── */
// [공고, 직무, 입사 인원, [1개월, 3개월, 6개월] %, null = 아직 그 달이 안 왔어요]
const X17_CO=[['24 상반기','데이터 분석가',8,[100,88,75]],['24 하반기','데이터 엔지니어',6,[100,83,83]],['25 상반기','데이터 분석가',9,[89,78,67]],
  ['25 하반기','BI 분석가',5,[100,100,80]],['26 상반기','데이터 분석가',8,[100,88,null]],['26 하반기','ML 엔지니어',4,[100,null,null]]];
const X17_M=['1개월','3개월','6개월'];
const X17_ct=v=>(v-60)/40;
const X17_AVG=X17_M.map((_,j)=>{const r=X17_CO.filter(c=>c[3][j]!==null);return Math.round(r.reduce((a,c)=>a+c[2]*c[3][j],0)/r.reduce((a,c)=>a+c[2],0))});
const X17_ANA=(()=>{const r=X17_CO.filter(c=>c[1]==='데이터 분석가'&&c[3][2]!==null);return Math.round(r.reduce((a,c)=>a+c[2]*c[3][2],0)/r.reduce((a,c)=>a+c[2],0))})();
const X17_kept=(c,j)=>Math.round(c[2]*c[3][j]/100);
function X17_n1(){
  const hd=`<span class="x17-hd l">공고</span><span class="x17-hd">입사</span>${X17_M.map(m=>`<span class="x17-hd">${m}</span>`).join('')}`;
  const rows=X17_CO.map((c,i)=>{const same=c[1]==='데이터 분석가';
    return `<div class="x17-nm hv ${same?'same':''}" data-d="n1:${i}"${T(`<b>${c[2]}명</b>${c[0]} ${c[1]} · 입사`)}><i></i><div><b>${c[0]}</b><small>${c[1]}</small></div></div><span class="x17-nn">${c[2]}명</span>`
     +c[3].map((v,j)=>v===null?`<div class="x17-cc na hv" data-d="n1:${i}-${j}"${T(`<b>아직</b>${c[0]} ${c[1]} · 입사 뒤 ${X17_M[j]}이 안 됐어요`)}><span>아직</span></div>`
       :`<div class="x17-cc hv" style="--h:${X17_col(X17_ct(v))};--fc:${X17_ink(X17_ct(v))};--dl:${(i+j)*70}ms" data-d="n1:${i}-${j}"${T(`<b>${v}%</b>${c[0]} ${c[1]} · ${X17_M[j]} · ${c[2]}명 중 ${X17_kept(c,j)}명`)}><b>${v}%</b></div>`).join('')}).join('');
  const av=`<div class="x17-sep"></div><div class="x17-nm"><i style="box-shadow:none"></i><div><b>전체 평균</b><small>입사 40명 기준</small></div></div><span class="x17-nn">40명</span>`
    +X17_AVG.map((v,j)=>`<div class="x17-cc av hv" style="--dl:${(6+j)*70}ms" data-d="n1:a-${j}"${T(`<b>${v}%</b>전체 평균 · ${X17_M[j]} · 입사 인원으로 가중`)}><b>${v}%</b></div>`).join('');
  return `<section class="pn" data-p="n1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>입사 뒤 유지율</h3><div class="r"><span class="x17-lg"><i style="background:#1f5eff;border-radius:50%;width:.55em;height:.55em"></i>같은 직무</span><span class="x17-lg">60<i class="rp" style="background:linear-gradient(90deg,${X17_col(0)},${X17_col(.5)},${X17_col(1)})"></i>100%</span></div></div>
   <div class="x17-co">${hd}${rows}${av}</div>
  </section>`;
}

/* ── n2 헥스 타일 지도: 시도별 지원자 ── */
// [시도, 칸 x, 칸 y, 지원자]
const X17_HX=[['인천',0,0,3],['서울',1,0,14],['강원',2,0,1],['경기',.5,1,11],['충북',1.5,1,1],['경북',2.5,1,1],['충남',0,2,2],['세종',1,2,2],['대전',2,2,3],['대구',3,2,2],
  ['전북',.5,3,1],['경남',1.5,3,1],['울산',2.5,3,1],['광주',0,4,2],['전남',1,4,0],['부산',2,4,3],['제주',.5,5.3,0]];
const X17_CAP=['서울','경기','인천'];
const X17_CAPN=X17_HX.filter(h=>X17_CAP.includes(h[0])).reduce((a,h)=>a+h[3],0);
const X17_HMAX=Math.max(...X17_HX.map(h=>h[3]));
const X17_ht=n=>n?.12+.88*Math.sqrt(n/X17_HMAX):0;
function X17_hexes(R,ox,oy,big){
  const w=Math.sqrt(3)*R,pts=(cx,cy,r)=>[0,1,2,3,4,5].map(k=>{const a=(60*k-30)*Math.PI/180;return `${(cx+r*Math.cos(a)).toFixed(1)},${(cy+r*Math.sin(a)).toFixed(1)}`}).join(' ');
  return X17_HX.map((h,i)=>{const cx=ox+h[1]*w,cy=oy+h[2]*R*1.5,n=h[3],t=X17_ht(n),cap=X17_CAP.includes(h[0]);
    return `<g class="x17-hx hv" data-x17r="${i}" style="--dl:${i*35}ms" data-d="n2:${i}"${T(`<b>${n}명</b>${h[0]} · 48명 중 ${Math.round(n/48*100)}%`)}>
     <polygon points="${pts(cx,cy,R-1.6)}" fill="${n?X17_col(t):'#fff'}" fill-opacity="${n?1:.5}" stroke="${n?'#fff':'#b8cbff'}" stroke-width="${n?1:.9}" ${n?'':'stroke-dasharray="2.5 2.5"'}/>
     ${cap&&!big?'':''}
     <text x="${cx}" y="${cy-2}" text-anchor="middle" font-size="${big?11:9}" font-weight="600" fill="${n?X17_ink(t):'#858c96'}">${h[0]}</text>
     <text x="${cx}" y="${cy+(big?13:11)}" text-anchor="middle" font-size="${big?13:11}" font-weight="700" fill="${n?X17_ink(t):'#adb4bc'}">${n}</text></g>`}).join('')
   +`<path d="M${ox-w*.5-2} ${oy-R-4} H${ox+1.5*w+w*.5+2}" stroke="none"/>`;
}
function X17_n2(){
  const top=X17_HX.map((h,i)=>({h,i})).sort((a,b)=>b.h[3]-a.h[3]).slice(0,5);
  return `<section class="pn" data-p="n2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지원자 사는 곳</h3><div class="r"><span class="x17-lg">0<i class="rp" style="background:linear-gradient(90deg,${X17_col(.12)},${X17_col(.55)},${X17_col(1)})"></i>${X17_HMAX}명</span><span class="flt">17개 시도</span></div></div>
   <div class="x17-hw">
    <svg class="x17-sv" viewBox="0 0 196 268">${X17_hexes(25,26,28,false)}</svg>
    <div class="x17-hs">
     <div class="big"><div class="hv" data-d="n2:cap"${T(`<b>${X17_CAPN}명</b>서울 · 경기 · 인천`)}><b>${Math.round(X17_CAPN/48*100)}<span class="u">%</span></b><small>수도권 ${X17_CAPN}명 · 48명 중</small></div></div>
     ${top.map(({h,i},n)=>`<div class="x17-rr hv" data-x17r="${i}" data-d="n2:${i}"${T(`<b>${h[3]}명</b>${h[0]} · ${Math.round(h[3]/48*100)}%`)}><span>${h[0]}</span><div><i style="width:${h[3]/X17_HMAX*100}%;--dl:${300+n*80}ms"></i></div><em>${h[3]}</em></div>`).join('')}
    </div>
   </div>
  </section>`;
}

/* ── n3 불릿 KPI: 목표 대비 운영 지표 ── */
// [지표, 현재, 목표, 축 최소, 축 최대, 단위, 낮을수록 좋음, 구간 경계 2개, 주별 기록(1~3주)]
const X17_KP=[['응시 완료율',80,75,0,100,'%',0,[60,75],[62,74,80]],['결과표 확인율',65,80,0,100,'%',0,[50,80],[30,52,65]],['면접 일정 확정',8,9,0,10,'건',0,[6,9],[0,4,8]],
  ['1차 면접까지',9,10,0,20,'일',1,[10,14],[12,10,9]],['지원자 경험',4.1,4,1,5,'점',0,[3.5,4],[3.9,4,4.1]]];
const X17_met=k=>k[6]?k[1]<=k[2]:k[1]>=k[2];
const X17_gap=k=>{const d=+(Math.abs(k[1]-k[2])).toFixed(1);return X17_met(k)?(k[6]?'목표 안쪽':'목표 넘음'):`목표까지 ${d}${k[5]==='%'?'%p':k[5]}`};
const X17_px=(k,v)=>(v-k[3])/(k[4]-k[3])*100;
const X17_BAND=['#f1f4fa','#e6ecf8','#d8e3fa'];
function X17_bullet(k,i,big){
  const b=[k[3],...k[7],k[4]],cols=k[6]?[...X17_BAND].reverse():X17_BAND;
  return `<div class="x17-bt">${[0,1,2].map(j=>`<i class="bd" style="left:${X17_px(k,b[j])}%;width:${X17_px(k,b[j+1])-X17_px(k,b[j])}%;background:${cols[j]}"></i>`).join('')}
   <i class="vb ${X17_met(k)?'':'lo'}" style="width:${X17_px(k,k[1])}%;--dl:${200+i*90}ms"></i><i class="tk" style="left:${X17_px(k,k[2])}%"></i>
   <div class="ax">${[0,25,50,75,100].map(p=>`<i style="left:${p}%"></i>`).join('')}</div></div>`;
}
function X17_n3(){
  const ok=X17_KP.filter(X17_met).length;
  const rows=X17_KP.map((k,i)=>`<div class="x17-br hv" data-d="n3:${i}"${T(`<b>${k[1]}${k[5]}</b>${k[0]} · 목표 ${k[2]}${k[5]} ${k[6]?'이내':'이상'} · ${X17_gap(k)}`)}>
    <div class="x17-bn"><b>${k[0]}</b><small>목표 ${k[2]}${k[5]} ${k[6]?'이내':'이상'}</small></div>${X17_bullet(k,i)}
    <div class="x17-bv"><b>${k[1]}<span>${k[5]}</span></b><small class="${X17_met(k)?'':'lo'}">${X17_gap(k)}</small></div></div>`).join('');
  return `<section class="pn" data-p="n3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>운영 목표</h3><div class="r"><span class="x17-lg"><i style="background:#1f5eff;height:.35em;width:1.1em;border-radius:0"></i>현재</span><span class="x17-lg"><i class="tk"></i>목표</span><span class="flt">${ok} / ${X17_KP.length} 지킴</span></div></div>
   <div class="x17-bw">${rows}</div>
  </section>`;
}

/* ── n4 다이버징 누적 막대: 지원자 경험 설문 ── */
const X17_LK=['매우 아니에요','아니에요','보통','그래요','매우 그래요'];
const X17_LC=['#5b5bd6','#c4c6f3','#e6e9ef','#7ea3f5','#1f5eff'];
const X17_SV=[['안내가 충분했어요',[1,3,6,17,14]],['응시 시간이 알맞았어요',[2,5,9,16,9]],['영상 면접이 편했어요',[4,8,10,12,7]],
  ['결과 안내가 빨랐어요',[3,6,8,14,10]],['문항이 직무와 맞았어요',[1,2,7,18,13]],['다시 지원하고 싶어요',[2,3,8,15,13]]];
const X17_N=41;
const X17_pos=r=>Math.round((r[1][3]+r[1][4])/X17_N*100);
const X17_SVO=X17_SV.map((r,i)=>({r,i})).sort((a,b)=>X17_pos(b.r)-X17_pos(a.r));
const X17_LO=-50,X17_HI=100,X17_C=(0-X17_LO)/(X17_HI-X17_LO)*100,X17_dx=p=>(p-X17_LO)/(X17_HI-X17_LO)*100;
function X17_n4(){
  const low=X17_SVO[X17_SVO.length-1].i;
  const rows=X17_SVO.map(({r,i},n)=>{let x=-(r[1][0]+r[1][1]+r[1][2]/2)/X17_N*100;
    const seg=r[1].map((c,j)=>{const w=c/X17_N*100,s=`<i class="hv" style="left:${X17_dx(x)}%;width:${w/(X17_HI-X17_LO)*100}%;background:${X17_LC[j]}" data-d="n4:${i}-${j}"${T(`<b>${c}명</b>${X17_LK[j]} · ${r[0]}`)}></i>`;x+=w;return s}).join('');
    return `<div class="x17-dr"><span class="x17-dl hv" data-d="n4:${i}"${T(`<b>${X17_pos(r)}%</b>${r[0]} · 그래요 이상`)}>${r[0]}</span>
     <div class="x17-dt"><div class="x17-dg" style="--c:${X17_C}%;--dl:${n*80}ms">${seg}</div><i class="x17-c0" style="left:${X17_C}%"></i></div>
     <span class="x17-dp ${i===low?'lo':''}">${X17_pos(r)}%</span></div>`}).join('');
  return `<section class="pn" data-p="n4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>지원자 경험 설문</h3><div class="r"><span class="flt">응답 ${X17_N}명 · 48명 중</span></div></div>
   <div class="x17-dw">${rows}
    <div class="x17-dx"><span></span><div>${[-50,-25,0,25,50,75,100].map(p=>`<em style="left:${X17_dx(p)}%">${Math.abs(p)}${p?'%':''}</em>`).join('')}</div><span></span></div>
    <div class="x17-dlg">${X17_LK.map((l,j)=>`<span class="x17-lg"><i style="background:${X17_LC[j]}"></i>${l}</span>`).join('')}</div>
   </div>
  </section>`;
}

/* ── n5 파레토: 응시 중 멈춘 이유 ── */
// [사유, 줄바꿈 라벨, 건수, 멈춘 단계]
const X17_PR=[['영상 녹화 기기 문제',['영상 녹화','기기 문제'],13,'영상 면접'],['응시 시간 부족',['응시','시간 부족'],9,'역검'],['문항 길이 부담',['문항','길이 부담'],6,'역검'],
  ['다른 일정 겹침',['다른','일정 겹침'],3,'역검'],['네트워크 끊김',['네트워크','끊김'],2,'영상 면접'],['안내 이해 어려움',['안내','이해 어려움'],1,'시작 전'],['기타',['기타'],1,'여러 단계']];
const X17_PT=X17_PR.reduce((a,p)=>a+p[2],0);
const X17_CUM=X17_PR.reduce((a,p)=>(a.push((a.length?a[a.length-1]:0)+p[2]),a),[]).map(c=>Math.round(c/X17_PT*100));
const X17_VF=X17_CUM.findIndex(c=>c>=80)+1;
function X17_pareto(){
  const L=52,R=820,T0=20,B=208,n=X17_PR.length,sw=(R-L)/n,bw=58,ymx=15,yc=c=>B-c/ymx*(B-T0),yp=p=>B-p/100*(B-T0),cx=i=>L+sw*(i+.5);
  let g='';
  [0,5,10,15].forEach(v=>{g+=`<line x1="${L}" x2="${R}" y1="${yc(v)}" y2="${yc(v)}" stroke="${v?'#eef1f6':'#858c96'}" stroke-width="1"/><text x="${L-9}" y="${yc(v)+3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`});
  [0,50,100].forEach(p=>{g+=`<text x="${R+9}" y="${yp(p)+3.5}" font-size="10" font-weight="600" fill="#adb4bc">${p}%</text>`});
  const vf=`<rect x="${L+1}" y="${T0-8}" width="${sw*X17_VF-2}" height="${B-T0+8}" rx="8" fill="#1f5eff" fill-opacity=".05" stroke="#1f5eff" stroke-opacity=".2" stroke-width="1"/>
   <text x="${L+12}" y="${T0+8}" font-size="11" font-weight="700" fill="#1748c8">${X17_VF}가지 이유가 ${X17_CUM[X17_VF-1]}%</text>`;
  const ref=`<line x1="${L}" x2="${R}" y1="${yp(80)}" y2="${yp(80)}" stroke="#5b5bd6" stroke-width="1" stroke-dasharray="4 4"/><text x="${R+9}" y="${yp(80)+3.5}" font-size="10" font-weight="700" fill="#5b5bd6">80%</text>`;
  const bars=X17_PR.map((p,i)=>{const vit=i<X17_VF,x=cx(i)-bw/2,y=yc(p[2]);
    return `<g class="hv" data-d="n5:${i}"${T(`<b>${p[2]}건 · ${Math.round(p[2]/X17_PT*100)}%</b>${p[0]} · ${p[3]} · 누적 ${X17_CUM[i]}%`)}>
     <rect x="${cx(i)-sw/2+4}" y="${T0}" width="${sw-8}" height="${B-T0+44}" fill="transparent"/>
     <rect class="x17-pb" style="--dl:${i*70}ms" x="${x}" y="${y}" width="${bw}" height="${B-y}" rx="3" fill="${vit?'#1f5eff':'#c9d6f5'}"/>
     <text x="${cx(i)}" y="${y-7}" text-anchor="middle" font-size="12" font-weight="700" fill="${vit?'#16213a':'#858c96'}">${p[2]}</text>
     ${p[1].map((l,j)=>`<text x="${cx(i)}" y="${B+17+j*13}" text-anchor="middle" font-size="10.5" font-weight="${vit?650:550}" fill="${vit?'#16213a':'#50575f'}">${l}</text>`).join('')}</g>`}).join('');
  const pts=X17_CUM.map((c,i)=>[cx(i),yp(c)]),d=pts.map((q,i)=>`${i?'L':'M'}${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join(' ');
  const line=`<path class="x17-pl" pathLength="1" d="${d}" fill="none" stroke="#1748c8" stroke-width="1.4" stroke-linejoin="round"/>`
   +pts.map((q,i)=>`<g class="x17-pp hv" style="--dl:${700+i*80}ms" data-d="n5:${i}"${T(`<b>누적 ${X17_CUM[i]}%</b>${X17_PR.slice(0,i+1).map(p=>p[0]).join(' · ')}`)}><circle cx="${q[0]}" cy="${q[1]}" r="9" fill="transparent"/><circle cx="${q[0]}" cy="${q[1]}" r="3.4" fill="${i===X17_VF-1?'#1748c8':'#fff'}" stroke="#1748c8" stroke-width="1.2"/></g>`).join('')
   +`<text x="${cx(X17_VF-1)+8}" y="${yp(X17_CUM[X17_VF-1])-8}" font-size="11" font-weight="700" fill="#1748c8">${X17_CUM[X17_VF-1]}%</text>`;
  return `<svg class="x17-sv" viewBox="0 0 870 252">${vf}${g}${ref}${bars}${line}</svg>`;
}
function X17_n5(){
  return `<section class="pn wide" data-p="n5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>응시 중 멈춘 이유</h3><div class="r"><span class="x17-lg"><i style="background:#1f5eff"></i>80% 안 이유</span><span class="x17-lg"><i style="background:#c9d6f5"></i>나머지</span><span class="x17-lg"><i class="ln"></i>누적 비율</span><span class="x17-lg"><i class="ds"></i>80%</span><span class="flt">멈춤 ${X17_PT}건 · 48명</span></div></div>
   <div class="x17-pw">${X17_pareto()}</div>
  </section>`;
}

/* ── 머리 아이콘 ── */
Object.assign(PIC,{
 n1:'<path d="M4 4h16v5h-5v5h-5v5H4z"/><path d="M4 9h11M4 14h6M9.5 4v15M15 4v5" stroke-opacity=".5"/><rect x="5" y="5" width="3.4" height="3" rx=".6" fill="currentColor" stroke="none"/>',
 n2:'<path d="M8 3.5l3.4 2v4l-3.4 2-3.4-2v-4z"/><path d="M15.5 3.5l3.4 2v4l-3.4 2-3.4-2v-4z"/><path d="M11.75 10.5l3.4 2v4l-3.4 2-3.4-2v-4z" fill="currentColor"/>',
 n3:'<path d="M4 7h16M4 17h16" stroke-opacity=".5"/><path d="M4 7h10M4 17h7" stroke-width="3"/><path d="M16.5 4.5v5M14 14.5v5"/>',
 n4:'<path d="M12 4v16"/><path d="M7 7.5h9M9 12h10M5 16.5h11" stroke-width="3"/><circle cx="12" cy="4" r="1.3" fill="currentColor"/>',
 n5:'<path d="M4 20h16"/><path d="M6.5 20V9M10.5 20v-6M14.5 20v-3M18.5 20v-1.5" stroke-width="2.6"/><path d="M6.5 8.5l4-3 4-1.2 4-.6"/><circle cx="18.5" cy="3.7" r="1.4" fill="currentColor"/>'
});

/* ── 클릭 상세 ── */
Object.assign(D,{
 n1:k=>{const [a,b]=k.split('-'),avg=a==='a',i=avg?-1:+a,j=b===undefined?2:+b,c=avg?null:X17_CO[i],v=avg?X17_AVG[j]:c[3][j];
  return {t:'입사 뒤 유지율',s:avg?`전체 평균 · ${X17_M[j]} ${v}%`:`${c[0]} ${c[1]} · ${X17_M[j]} ${v===null?'아직':v+'%'}`,
  h:pipe(['지난 공고 6개 · 입사 40명',['입사일','퇴사일']],['공고마다 입사 뒤 1·3·6개월에 남은 사람 세기',['아직 안 온 달은 비워요','평균은 입사 인원으로 가중']],[`분석가 공고 6개월 ${X17_ANA}% · 전체 ${X17_AVG[2]}%`,[`3개월 평균 ${X17_AVG[1]}%`]])
   +tbl(['공고',`${X17_M[j]} 유지율`,'%'],X17_CO.map((x,n)=>[X17_NM(x[0],x[1]+' '+x[2]+'명'),x[3][j]??0,x[3][j]===null?'아직':x[3][j]+'%',n===i]),100)}},
 n2:k=>{const cap=k==='cap',h=cap?null:X17_HX[+k],o=X17_HX.filter(x=>x[3]).sort((a,b)=>b[3]-a[3]);
  return {t:'지원자 사는 곳',s:cap?`수도권 ${X17_CAPN}명 · ${Math.round(X17_CAPN/48*100)}%`:`${h[0]} ${h[3]}명 · 48명 중 ${Math.round(h[3]/48*100)}%`,
  h:pipe(['지원서 48건',['거주 시도']],['시도마다 세기',['17개 시도를 육각 칸으로','진할수록 많아요']],[`수도권 ${X17_CAPN}명 · ${Math.round(X17_CAPN/48*100)}%`,X17_CAP.map(c=>c+' '+X17_HX.find(x=>x[0]===c)[3])])
   +tbl(['시도','지원자','명'],o.map(x=>[x[0],x[3],x[3],cap?X17_CAP.includes(x[0]):x===h]),X17_HMAX)}},
 n3:k=>{const m=X17_KP[+k],pc=x=>Math.round(x[6]?x[2]/x[1]*100:x[1]/x[2]*100);
  return {t:'운영 목표',s:`${m[0]} ${m[1]}${m[5]} · 목표 ${m[2]}${m[5]} ${m[6]?'이내':'이상'}`,
  h:pipe(['운영 기록 · 12월 21일',['지원 · 응시 · 면접 일정 · 설문']],['지표마다 목표와 견주기',['막대 = 지금','세로선 = 목표','낮을수록 좋은 지표는 띠를 뒤집어요']],[`${X17_KP.length}개 중 ${X17_KP.filter(X17_met).length}개 지킴`,X17_KP.filter(x=>!X17_met(x)).map(x=>x[0]+' '+X17_gap(x))])
   +tbl(['지표','목표 대비','현재 / 목표'],X17_KP.map((x,n)=>[x[0],Math.min(pc(x),130),`${x[1]} / ${x[2]}${x[5]}`,n===+k]),130)}},
 n4:k=>{const [a,b]=k.split('-'),r=X17_SV[+a],j=b===undefined?-1:+b;
  return {t:'지원자 경험 설문',s:j<0?`${r[0]} · 그래요 이상 ${X17_pos(r)}%`:`${r[0]} · ${X17_LK[j]} ${r[1][j]}명`,
  h:pipe([`응시 뒤 설문 · ${X17_N}명 응답`,['5점 척도','6문항']],['보통을 가운데 두고 양쪽으로 쌓기',['왼쪽 = 아니에요','오른쪽 = 그래요']],[`가장 낮은 문항 · ${X17_SVO[X17_SVO.length-1].r[0]}`,[`그래요 이상 ${X17_pos(X17_SVO[X17_SVO.length-1].r)}%`]])
   +tbl(['응답',r[0],'명'],X17_LK.map((l,n)=>[l,r[1][n],r[1][n],n===j]),Math.max(...r[1]))}},
 n5:k=>{const i=+k,p=X17_PR[i];
  return {t:'응시 중 멈춘 이유',s:`${p[0]} · ${p[2]}건 · 누적 ${X17_CUM[i]}%`,
  h:pipe([`멈춘 기록 ${X17_PT}건`,['지원자 48명','멈춘 단계와 사유']],['사유마다 세고 많은 순으로 놓기',['선 = 누적 비율','80% 기준선']],[`${X17_VF}가지 이유가 ${X17_CUM[X17_VF-1]}%`,X17_PR.slice(0,X17_VF).map(x=>x[0])])
   +tbl(['사유','건수','건'],X17_PR.map((x,n)=>[X17_NM(x[0],x[3]),x[2],x[2],n===i]),X17_PR[0][2])}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 n1:k=>{const a=k.split('-')[0],sel=a==='a'?-1:+a,mx=[0,1,3,6],X=m=>60+m/6*500,Y=v=>200-(v-50)/50*180;
  const grid=[50,60,70,80,90,100].map(v=>`<line x1="60" x2="560" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef1f6"/><text x="50" y="${Y(v)+4}" text-anchor="end" font-size="11" font-weight="600" fill="#adb4bc">${v}%</text>`).join('')
   +mx.map(m=>`<text x="${X(m)}" y="222" text-anchor="middle" font-size="11" font-weight="600" fill="#adb4bc">${m?m+'개월':'입사'}</text>`).join('');
  const ln=X17_CO.map((c,i)=>({c,i})).sort((p,q)=>(p.i===sel)-(q.i===sel)).map(({c,i})=>{const on=i===sel,pts=[[0,100],...c[3].map((v,j)=>[mx[j+1],v]).filter(p=>p[1]!==null)],d=pts.map((p,n)=>`${n?'L':'M'}${X(p[0])} ${Y(p[1])}`).join(' '),e=pts[pts.length-1];
    return `<path d="${d}" fill="none" stroke="${on?'#1f5eff':c[1]==='데이터 분석가'?'#9db8f7':'#d6dceb'}" stroke-width="${on?2:1.2}"/>${pts.map(p=>`<circle cx="${X(p[0])}" cy="${Y(p[1])}" r="${on?4:2.6}" fill="${on?'#1f5eff':'#fff'}" stroke="${on?'#1f5eff':'#b8cbff'}" stroke-width="1.2"/>`).join('')}
     ${on?`<text x="${X(e[0])+8}" y="${Y(e[1])+4}" font-size="12" font-weight="700" fill="#1748c8">${c[0]} ${e[1]}%</text>`:''}`}).join('');
  return `<div class="vz"><h4>${sel<0?'공고 6개':X17_CO[sel][0]+' '+X17_CO[sel][1]} · 입사 뒤 남은 비율<small>옅은 블루 = 같은 직무</small></h4><svg class="x17-sv" viewBox="0 0 640 232">${grid}${ln}</svg></div>`},
 n2:k=>{const G=[['수도권',['서울','경기','인천'],22],['충청',['충북','충남','세종','대전'],9],['영남',['경북','경남','대구','울산','부산'],8],['호남',['전북','전남','광주'],4],['강원 · 제주',['강원','제주'],1]];
  const cn=g=>X17_HX.filter(h=>g[1].includes(h[0])).reduce((a,h)=>a+h[3],0),mx=30;
  return `<div class="vz"><h4>권역별 · 지난 공고와 나란히<small>막대 = 이번 공고 · 테두리 = 지난 공고 44명</small></h4>
   ${G.map((g,i)=>`<div class="x17-vrow"><span>${g[0]}</span><div class="t"><i style="width:${cn(g)/mx*100}%;background:#1f5eff;animation-delay:${i*70}ms"></i><i class="p" style="width:${g[2]/mx*100}%"></i></div><em>${cn(g)}명 · ${g[2]}명</em></div>`).join('')}</div>`},
 n3:k=>{const m=X17_KP[+k],W=600,L=30,R=570,x=v=>L+(v-m[3])/(m[4]-m[3])*(R-L),b=[m[3],...m[7],m[4]],cols=m[6]?[...X17_BAND].reverse():X17_BAND;
  return `<div class="vz"><h4>${m[0]} · 주마다<small>목표 ${m[2]}${m[5]} ${m[6]?'이내':'이상'}</small></h4><svg class="x17-sv" viewBox="0 0 ${W} 120">
   ${[0,1,2].map(j=>`<rect x="${x(b[j])}" y="30" width="${x(b[j+1])-x(b[j])}" height="34" fill="${cols[j]}"/>`).join('')}
   <rect x="${L}" y="41" width="${x(m[1])-L}" height="12" fill="${X17_met(m)?'#1f5eff':'#5b5bd6'}"/>
   <line x1="${x(m[2])}" x2="${x(m[2])}" y1="22" y2="72" stroke="#16213a" stroke-width="1.5"/><text x="${x(m[2])}" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#16213a">목표 ${m[2]}</text>
   ${m[8].map((v,j)=>`<g><circle cx="${x(v)}" cy="88" r="4" fill="${j===2?'#1f5eff':'#fff'}" stroke="#1f5eff" stroke-width="1.2"/><text x="${x(v)}" y="106" text-anchor="middle" font-size="11" font-weight="600" fill="#50575f">${j+1}주 ${v}</text></g>`).join('')}
   <path d="M${m[8].map(v=>x(v)).join(' 88 L')} 88" fill="none" stroke="#9db8f7" stroke-width="1"/>
   <text x="${L}" y="84" font-size="11" font-weight="600" fill="#adb4bc">${m[3]}</text><text x="${R}" y="84" text-anchor="end" font-size="11" font-weight="600" fill="#adb4bc">${m[4]}${m[5]}</text>
  </svg></div>`},
 n4:k=>{const r=X17_SV[+k.split('-')[0]],j=k.includes('-')?+k.split('-')[1]:-1,cells=r[1].flatMap((c,n)=>Array(c).fill(n));
  return `<div class="vz"><h4>${r[0]} · ${X17_N}명<small>칸 하나 = 한 명</small></h4><div class="x17-wf">${cells.map((n,i)=>`<i style="background:${X17_LC[n]};${j>=0&&n!==j?'opacity:.25;':''}animation-delay:${i*14}ms"></i>`).join('')}</div>
   <div class="x17-vl">${X17_LK.map((l,n)=>`<span><i style="background:${X17_LC[n]}"></i>${l} ${r[1][n]}명</span>`).join('')}</div></div>`},
 n5:k=>{const i=+k,cells=X17_PR.flatMap((p,n)=>Array(p[2]).fill(n)),st={};X17_PR.forEach(p=>st[p[3]]=(st[p[3]]||0)+p[2]);
  return `<div class="vz"><h4>멈춘 기록 ${X17_PT}건 · ${X17_PR[i][0]}<small>칸 하나 = 한 번 멈춤</small></h4><div class="x17-wf">${cells.map((n,c)=>`<i class="${n===i?'on':''}" style="animation-delay:${c*16}ms"></i>`).join('')}</div>
   <div class="x17-vl"><span><i style="background:#1f5eff"></i>${X17_PR[i][0]} ${X17_PR[i][2]}건</span>${Object.entries(st).map(([s,n])=>`<span>${s} ${n}건</span>`).join('')}</div></div>`}
});

addIdea({no:'17',id:'s17',name:'채용 운영 리포트 · 공고 운영 점검',isNew:true,
 desc:'공고를 잘 굴리고 있는지 봐요 · 유지율, 사는 곳, 목표, 설문, 멈춘 이유',
 from:[['코호트 삼각 표','입사 뒤 유지율'],['헥스 타일 지도','지원자 사는 곳'],['불릿 KPI','운영 목표'],['다이버징 누적 막대','지원자 경험 설문'],['파레토 차트','응시 중 멈춘 이유']],
 body:()=>`<div class="stage">${X17_n1()}${X17_n2()}${X17_n3()}${X17_n4()}${X17_n5()}</div>`,
 init:sec=>{
  // 지도 칸과 오른쪽 목록을 함께 켜요
  const p=$('[data-p="n2"]',sec);if(!p)return;
  p.addEventListener('mouseover',e=>{const h=e.target.closest('[data-x17r]');p.classList.toggle('x17-sync',!!h);$$('[data-x17r]',p).forEach(x=>x.classList.toggle('hot',!!h&&x.dataset.x17r===h.dataset.x17r))});
  p.addEventListener('mouseleave',()=>{p.classList.remove('x17-sync');$$('.hot',p).forEach(x=>x.classList.remove('hot'))});
 }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 n1:{t:['입사 뒤 6개월 유지율은 평균 <b>75%</b>, 같은 데이터 분석가 공고만 보면 <b>71%</b>예요.','3개월까지는 평균 <b>86%</b>가 남아요. 3개월에서 6개월 사이에 많이 떠나요.','가장 낮은 곳은 <b>25 상반기 분석가</b>로 6개월에 9명 중 6명(<b>67%</b>)이 남았어요.'],n:'2차에서 실제 업무 범위와 첫 6개월 계획을 미리 알려 줘요.',q:'지난 공고로 입사한 사람이 얼마나 오래 남아 있어요?',r:[['cell','칸 하나: 그 공고로 입사한 사람 중 그 달에 남은 비율. 진할수록 많이 남았어요'],['dash','점선 칸: 아직 그 달이 오지 않았어요'],['dot','블루 점: 이번 공고와 같은 데이터 분석가 직무']],f:'6개월 열의 블루 점 공고',c:'입사 인원이 4~9명이라 한 명만 나가도 10%p 넘게 움직여요.'},
 n2:{t:['지원자 48명 중 <b>28명(58%)</b>이 수도권에 살아요.','<b>서울 14명</b>, <b>경기 11명</b>이 가장 많고, 인천·대전·부산이 3명씩이에요.','전남과 제주에서는 지원자가 없어요.'],n:'수도권 밖 지원자가 오기 쉽게 2차 면접에 화상 선택지를 열어 둬요.',q:'지원자는 어느 지역에 살아요?',r:[['cell','육각 칸 하나: 시도 하나. 진할수록 지원자가 많아요'],['dash','점선 칸: 지원자 0명'],['bar','오른쪽 막대: 지원자가 많은 5개 시도']],f:'수도권 비율 큰 숫자',c:'칸 크기는 실제 면적이 아니에요. 위치도 대략이에요.'},
 n3:{t:['운영 목표 5개 중 <b>3개</b>를 지키고 있어요.','<b>결과표 확인율</b>이 65%로 목표 80%보다 <b>15%p</b> 모자라요. 면접 일정 확정도 8건으로 목표 9건에 1건 모자라요.','응시 완료율은 80%로 목표 75%를 넘었어요.'],n:'결과표를 아직 안 연 면접관에게 마감 전에 알림을 보내요.',q:'운영 목표를 지키고 있어요?',r:[['bar','가는 막대: 지금 값. 목표에 못 미치면 인디고'],['line','세로선: 목표'],['band','옅은 띠: 낮음 · 보통 · 좋음 구간']],f:'막대 끝이 세로선을 넘었는지',c:'"1차 면접까지"는 낮을수록 좋아서 띠 순서가 반대예요.'},
 n4:{t:['가장 낮은 문항은 <b>영상 면접이 편했어요</b>로, 그래요 이상이 <b>46%</b>(41명 중 19명)예요.','같은 문항에서 아니에요 쪽이 12명으로 가장 많아요.','안내가 충분했어요, 문항이 직무와 맞았어요는 둘 다 <b>76%</b>로 가장 높아요.'],n:'영상 면접 전에 기기 점검 안내를 하루 앞당겨 보내요.',q:'지원자는 응시 경험을 어떻게 느꼈어요?',r:[['bar','막대: 응답 41명을 5단계로 나눈 몫'],['line','가운데 세로선: 보통의 가운데. 오른쪽이 그래요, 왼쪽이 아니에요'],['cell','오른쪽 숫자: 그래요 이상 비율']],f:'왼쪽으로 가장 길게 뻗은 문항',c:'응답한 41명의 생각이에요. 응답하지 않은 7명은 빠져 있어요.'},
 n5:{t:['멈춘 기록 35건 중 <b>3가지 이유가 80%</b>(28건)예요.','가장 많은 건 <b>영상 녹화 기기 문제 13건</b>(37%)이고, 응시 시간 부족 9건, 문항 길이 부담 6건이 뒤따라요.','나머지 4가지는 다 합쳐 7건이에요.'],n:'영상 녹화 전에 기기 점검 단계를 넣고, 응시 시간 안내를 첫 화면에 둬요.',q:'지원자가 응시 중에 왜 멈췄어요?',r:[['bar','막대: 사유별 멈춘 건수, 많은 순'],['line','꺾은선: 앞에서부터 더한 누적 비율'],['dash','점선: 누적 80%']],f:'옅은 블루 영역 안의 사유 3가지',c:'한 사람이 여러 번 멈출 수 있어요. 건수는 사람 수가 아니에요.'}
});
