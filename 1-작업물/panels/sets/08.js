/* ══ 08 응시 과정 들여다보기 (윤태오) ══
   b1 트리맵 · b2 유닛 차트 · b3 응시 여정 타임라인 · b4 스텝 차트 · b5 마리메코
   색: 로열 #1f5eff · 네이비 #0f2a66 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) · 페리윙클 #7ea3f5 · 연한 블루 #dbe6ff */
addCSS(`
/* 08 공통 */
.x08-lg{display:flex;flex-wrap:wrap;align-items:center;gap:.3em 0;margin:.55em 0 0 -.6em}
.lgd .x08-k0{background:#1f5eff}.lgd .x08-k1{background:#0f2a66}.lgd .x08-k2{background:#7ea3f5}.lgd .x08-kl{background:#dbe6ff}
.lgd .x08-ki{background:#5b5bd6}.lgd .x08-ko{background:#fff;box-shadow:inset 0 0 0 1px #5b5bd6}
.lgd .x08-ks{width:1.4em;height:0;border-radius:0;border-top:1.5px solid #1f5eff}
.lgd .x08-kd{width:1.4em;height:0;border-radius:0;border-top:1px dashed #858c96}
.lgd .x08-kh{width:3em;height:.7em;border-radius:.2em;background:linear-gradient(90deg,#e4e4f8 0 25%,#dbe6ff 25% 50%,#7ea3f5 50% 75%,#1f5eff 75%)}
.x08-sv{flex:1;display:flex;align-items:center;margin-top:.5em;min-height:0}
.x08-sv svg{width:100%;height:auto;display:block;overflow:visible;font-family:Pretendard,sans-serif}

/* b1 트리맵 */
.x08-tm{flex:1;display:flex;gap:.22em;min-height:14em;margin-top:.7em}
.x08-tc{display:flex;flex-direction:column;gap:.22em;min-width:0}
.x08-tl{position:relative;min-height:0;border-radius:.45em;padding:.55em .65em;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden;color:#16213a;
 transform-origin:left top;transition:transform .8s var(--sp) var(--dl),opacity .5s var(--dl)}
.pn:not(.in) .x08-tl{transform:scale(.6);opacity:0}
.x08-tl.dk{color:#fff}
.x08-tl span{font-size:.6em;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.x08-tl b{font-size:1.05em;font-weight:650;letter-spacing:-.03em;line-height:1;font-variant-numeric:tabular-nums}
.x08-tl b small{font-size:.55em;font-weight:600;margin-left:.1em}
.x08-tl em{position:absolute;right:.55em;top:.5em;font-style:normal;height:1.8em;padding:0 .65em;border-radius:99px;display:inline-flex;align-items:center;background:#fff;color:#1f5eff;font-size:.54em;font-weight:700;white-space:nowrap}
.x08-tl.sm{padding:.4em .45em;justify-content:flex-end}
.x08-tl.sm b{font-size:.78em}

/* b2 유닛 차트 */
.x08-ub{display:flex;align-items:flex-end;justify-content:space-between;margin-top:.8em}
.x08-ub>div:first-child>b{display:block;font-size:2.35em;font-weight:600;letter-spacing:-.04em;line-height:1}
.x08-ub>div:first-child>b .u{font-size:.45em;font-weight:600;margin-left:.15em}
.x08-ub>div:first-child>small{display:block;font-size:.62em;color:var(--g2);font-weight:500;margin-top:.5em}
.x08-ug{flex:1;display:grid;grid-template-columns:repeat(12,1fr);gap:.5em .35em;align-content:center;justify-items:center;margin-top:1em}
.x08-ud{display:block;width:1.5em;height:1.5em;border-radius:50%;background:#dbe6ff;transition:transform .45s var(--sp) var(--dl),opacity .35s var(--dl),background .3s}
.x08-ud.up{background:#7ea3f5}
.x08-ud.me{overflow:hidden;box-shadow:0 0 0 1px #16213a}
.x08-ud.me img{width:100%;height:100%;object-fit:cover;display:block}
.pn:not(.in) .x08-ud{transform:scale(0);opacity:0}
.x08-ua{display:flex;justify-content:space-between;margin-top:.7em;font-size:.56em;color:var(--g3);font-weight:600}

/* b3 응시 여정 */
.x08-tk{clip-path:inset(0 0 0 0);transition:clip-path 1.5s var(--e)}
.pn:not(.in) .x08-tk{clip-path:inset(0 100% 0 0)}
.x08-ev{transition:opacity .45s var(--dl),transform .5s var(--sp) var(--dl)}
.pn:not(.in) .x08-ev{opacity:0;transform:translateY(8px)}

/* b4 스텝 */
.x08-sp{stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.6s var(--e)}
.pn:not(.in) .x08-sp{stroke-dashoffset:1}
.x08-sa{transition:opacity .6s 1s}
.pn:not(.in) .x08-sa{opacity:0}
.x08-sd{transition:opacity .3s var(--dl)}
.pn:not(.in) .x08-sd{opacity:0}

/* b5 마리메코 */
.x08-mw{flex:1;display:flex;flex-direction:column;margin-top:.7em;min-height:14em}
.x08-mm{flex:1;display:flex;gap:.22em}
.x08-mc{display:flex;flex-direction:column;gap:.22em;min-width:0}
.x08-mx{position:relative;min-height:0;border-radius:.4em;padding:.45em .5em;display:flex;flex-direction:column;justify-content:flex-end;overflow:hidden;color:#16213a;
 transform-origin:bottom;transition:transform .8s var(--sp) var(--dl),opacity .5s var(--dl)}
.pn:not(.in) .x08-mx{transform:scaleY(0);opacity:0}
.x08-mx.dk{color:#fff}
.x08-mx.lo{color:#5b5bd6}
.x08-mx span{font-size:.54em;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.x08-mx b{font-size:.74em;font-weight:700;font-variant-numeric:tabular-nums}
.x08-mf{display:flex;gap:.22em;margin-top:.5em}
.x08-mf div{min-width:0;display:flex;flex-direction:column;align-items:flex-start}
.x08-mf b{font-size:.62em;font-weight:600;white-space:nowrap}
.x08-mf small{font-size:.54em;color:var(--g2);font-weight:500;margin-top:.1em}

/* ── 상세 창 (rem) ── */
.x08-vsv svg{display:block;width:100%;max-height:22rem;font-family:Pretendard,sans-serif}
.x08-vrs{display:flex;flex-direction:column;gap:.5rem}
.x08-vr{display:grid;grid-template-columns:6.5rem 1fr 5.5rem;align-items:center;gap:1rem;padding:.35rem .6rem;border-radius:.7rem}
.x08-vr.on{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.2)}
.x08-vr>b{font-size:.85rem;font-weight:700}
.x08-vr>span{font-size:.85rem;font-weight:750;text-align:right;font-variant-numeric:tabular-nums}
.x08-vr>span small{color:var(--g2);font-weight:600;margin-left:.3rem}
.x08-vt{display:flex;flex-direction:column;gap:.3rem}
.x08-vt i{display:block;height:.55rem;border-radius:99px;animation:grow .6s var(--e) both;transform-origin:left}
.x08-vl{position:relative;display:flex;flex-direction:column;gap:.15rem;padding-left:1.4rem}
.x08-vl::before{content:'';position:absolute;left:.4rem;top:.6rem;bottom:.6rem;border-left:1px solid #dbe6ff}
.x08-ve{position:relative;display:grid;grid-template-columns:4rem 1fr;gap:.8rem;align-items:baseline;padding:.5rem .7rem;border-radius:.7rem;animation:pop .45s var(--sp) both}
.x08-ve::before{content:'';position:absolute;left:-1.25rem;top:.85rem;width:.6rem;height:.6rem;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 1.5px #1f5eff}
.x08-ve.ck::before{background:#5b5bd6;box-shadow:none}
.x08-ve.on{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.2)}
.x08-ve time{font-size:.85rem;font-weight:800;font-variant-numeric:tabular-nums}
.x08-ve b{font-size:.85rem;font-weight:700}
.x08-ve.ck b{color:#5b5bd6}
.x08-ve small{display:block;font-size:.75rem;color:var(--g2);font-weight:600;margin-top:.15rem}
`);

/* ── 데이터 ── */
const X08_IMG=c=>`../sheet2/img/${c}.jpg`;
const X08_sg=d=>(d>0?'+':d<0?'−':'')+Math.abs(d);
// 응시 시간(분): 묶음, 색, [이름, 윤태오, 48명 평균]
const X08_TM=[
 ['역검','#1f5eff',[['인지 게임',26,21],['성향 검사',18,17],['상황 판단',14,15]]],
 ['영상 면접','#0f2a66',[['답변',18,18],['준비',6,8]]],
 ['시작 전','#7ea3f5',[['안내 · 연습',7,9],['기기 점검',3,4]]]];
const X08_TOT=X08_TM.reduce((a,g)=>a+g[2].reduce((s,c)=>s+c[1],0),0);
const X08_TA=X08_TM.reduce((a,g)=>a+g[2].reduce((s,c)=>s+c[2],0),0);

// 48칸: 보기, 윤태오 값, 다른 사람 분포
const X08_UM=[['종합',82,[71,65,77]],['분석력',FLW[0][1],RNG[0].slice(2)],['협업',FLW[3][1],RNG[3].slice(2)]];
const X08_ul=m=>{const [n,me,s]=X08_UM[m],v=spread(s[0],s[1],s[2]).sort((a,b)=>b-a);
  let j=0,b=1e9;v.forEach((x,i)=>{const d=Math.abs(x-me);if(d<b){b=d;j=i}});v.splice(j,1);
  const hi=v.filter(x=>x>=me).length;const o=v.map(x=>({v:x,me:false}));o.splice(hi,0,{v:me,me:true});
  return {n,me,o,rank:hi+1,up:o.filter(x=>x.v>=REQ).length}};
let X08_MODE=0;

// 응시 여정: 19:00 기준 분
const X08_SEG=[['안내 · 연습',2,9,'#7ea3f5'],['기기 점검',9,12,'#7ea3f5'],['성향 검사',12,30,'#1f5eff'],['인지 게임',30,56,'#1f5eff'],['상황 판단',56,70,'#1f5eff'],['휴식',70,74,'#e3e8f2'],['영상 준비',74,80,'#0f2a66'],['영상 답변',80,98,'#0f2a66']];
const X08_EV=[[2,'접속','PC · 크롬',0],[12,'검사 시작','성향 검사 1번',0],[41,'5단계 도달','인지 게임 · 5단계 구간',0],[70,'휴식','4분 쉬었어요',0],[87,'화면 이탈 8초','영상 Q4 답변 중',1],[98,'제출','모든 단계 끝',0]];
const X08_tm=m=>{const h=19+Math.floor(m/60),mm=m%60;return `${h}:${String(mm).padStart(2,'0')}`};

// 인지 게임 30문항: 정답 여부 → 다음 문항 단계(1~5)
const X08_OK=[1,1,0,1,1,1,0,0,1,1,1,1,0,1,1,0,1,1,1,0,1,0,0,1,1,1,0,1,1,0];
const X08_LV=(()=>{const l=[3];X08_OK.forEach((o,i)=>{if(i<29)l.push(Math.max(1,Math.min(5,l[i]+(o?1:-1))))});return l})();
const X08_AV=X08_LV.map((_,i)=>Math.round((3+.45*Math.sin(i/3.2)+i*.012)*2)/2);
const X08_ACC=[94,86,72,55,38]; // 48명 단계별 정답률
const X08_myAcc=[1,2,3,4,5].map(l=>{const ix=X08_LV.map((v,i)=>v===l?i:-1).filter(i=>i>=0);return ix.length?Math.round(ix.filter(i=>X08_OK[i]).length/ix.length*100):null});

// 마리메코: 역량 비중(%) × 하위 요소 비중
const X08_W=[24,20,16,14,14,12];
const X08_SUB=[
 [['데이터 해석',86,.4],['가설 세우기',81,.35],['숫자 감각',79,.25]],
 [['원인 찾기',80,.4],['대안 만들기',75,.35],['우선순위',73,.25]],
 [['설명력',77,.4],['경청',72,.3],['글쓰기',70,.3]],
 [['역할 나누기',70,.35],['갈등 조율',58,.4],['정보 공유',64,.25]],
 [['마감 지키기',75,.4],['추진',70,.35],['꼼꼼함',68,.25]],
 [['변화 수용',76,.35],['학습 속도',74,.35],['압박 견디기',66,.3]]];
const X08_mc=v=>v>=80?'#1f5eff':v>=75?'#7ea3f5':v>=REQ?'#dbe6ff':'#e4e4f8';

/* ── b1 트리맵: 응시 시간을 어디에 가장 많이 썼어? ── */
function X08_b1(){
  let n=0;
  const cols=X08_TM.map(g=>{const gs=g[2].reduce((a,c)=>a+c[1],0);
    return `<div class="x08-tc" style="flex:${gs} 1 0">${g[2].map((c,ci)=>{const d=c[1]-c[2],dk=g[1]!=='#7ea3f5',sm=c[1]<5,i=n++;
      return `<div class="x08-tl hv ${dk?'dk':''} ${sm?'sm':''}" style="flex:${c[1]} 1 0;background:${g[1]};--dl:${i*80}ms" data-d="b1:${i}"${T(`<b>${c[1]}분</b>${g[0]} · ${c[0]} · 48명 평균 ${c[2]}분`)}>
       ${sm?'':`<span>${c[0]}</span>`}<b>${c[1]}<small>분</small></b>${d>=4?`<em>평균보다 ${X08_sg(d)}분</em>`:''}</div>`}).join('')}</div>`}).join('');
  return `<section class="pn" data-p="b1">
   <div class="ph">${si(IC.flt,'i ic')}<h3>응시 시간 쓰임</h3><div class="r"><span class="flt">총 ${X08_TOT}분 · 평균 ${X08_TA}분</span></div></div>
   <div class="x08-lg">${X08_TM.map((g,i)=>`<span class="lgd"><i class="x08-k${i}"></i>${g[0]}</span>`).join('')}</div>
   <div class="x08-tm">${cols}</div>
  </section>`;
}

/* ── b2 유닛 차트: 48명 중 윤태오는 몇 번째 자리야? ── */
function X08_ug(m){const U=X08_ul(m);
  return U.o.map((x,i)=>x.me
   ?`<i class="x08-ud me hv" style="--dl:${i*14}ms" data-d="b2:${m}-${i}"${T(`<b>${i+1}위</b>윤태오 · ${U.n} ${x.v}`)}><img src="${X08_IMG('c1')}" alt=""></i>`
   :`<i class="x08-ud hv ${x.v>=REQ?'up':''}" style="--dl:${i*14}ms" data-d="b2:${m}-${i}"${T(`<b>${i+1}위</b>지원자 · ${U.n} ${x.v}`)}></i>`).join('')}
function X08_b2(){const U=X08_ul(X08_MODE);
  return `<section class="pn" data-p="b2">
   <div class="ph">${si(IC.flt,'i ic')}<h3>48명 중 몇 번째</h3><div class="r"><div class="tg x08-tg">${X08_UM.map((u,i)=>`<button class="${i===X08_MODE?'on':''}" data-m="${i}">${u[0]}</button>`).join('')}</div></div></div>
   <div class="x08-ub"><div><b class="x08-rk">${U.rank}<span class="u">번째</span></b><small class="x08-rs">${U.n} ${U.me}점 · 높은 순</small></div>
    <div class="x08-lg" style="margin:0"><span class="lgd"><i class="x08-k2"></i>요구 ${REQ} 넘음</span><span class="lgd"><i class="x08-kl"></i>요구 아래</span></div></div>
   <div class="x08-ug">${X08_ug(X08_MODE)}</div>
   <div class="x08-ua"><span>1위</span><span>48위</span></div>
  </section>`;
}
function X08_setU(sec,m){X08_MODE=m;const pn=$('[data-p="b2"]',sec),U=X08_ul(m);
  $$('.x08-tg button',pn).forEach(b=>b.classList.toggle('on',+b.dataset.m===m));
  $('.x08-rk',pn).innerHTML=`${U.rank}<span class="u">번째</span>`;$('.x08-rs',pn).textContent=`${U.n} ${U.me}점 · 높은 순`;
  const g=$('.x08-ug',pn);pn.classList.remove('in');g.innerHTML=X08_ug(m);void g.offsetWidth;requestAnimationFrame(()=>pn.classList.add('in'))}

/* ── b3 응시 여정: 응시 중에 멈추거나 벗어난 순간이 있어? ── */
function X08_b3(){
  const X=m=>50+m/105*920,TY=122;
  let ax='';for(let m=0;m<=105;m+=15)ax+=`<line x1="${X(m)}" y1="${TY+22}" x2="${X(m)}" y2="${TY+27}" stroke="#c3cad2"/><text x="${X(m)}" y="${TY+42}" text-anchor="middle" font-size="11" font-weight="600" fill="#adb4bc">${X08_tm(m)}</text>`;
  const seg=X08_SEG.map((s,i)=>{const w=X(s[2])-X(s[1]),dk=s[3]!=='#e3e8f2'&&s[3]!=='#7ea3f5';
    return `<g class="hv" data-d="b3:s${i}"${T(`<b>${s[2]-s[1]}분</b>${s[0]} · ${X08_tm(s[1])} ~ ${X08_tm(s[2])}`)}>
     <rect x="${X(s[1])+1}" y="${TY}" width="${w-2}" height="18" rx="4" fill="${s[3]}"/>
     ${w>=52?`<text x="${X(s[1])+w/2}" y="${TY+12.6}" text-anchor="middle" font-size="10.5" font-weight="650" fill="${dk?'#fff':'#16213a'}">${s[0]}</text>`:''}</g>`}).join('');
  const ev=X08_EV.map((e,i)=>{const x=X(e[0]),ly=i%2?56:84,ck=e[3];
    return `<g class="hv x08-ev" style="--dl:${600+i*130}ms" data-d="b3:e${i}"${T(`<b>${X08_tm(e[0])}</b>${e[1]} · ${e[2]}`)}>
     <line x1="${x}" y1="${ly+6}" x2="${x}" y2="${TY-3}" stroke="${ck?'#5b5bd6':'#c3cad2'}" stroke-width="1"/>
     <circle cx="${x}" cy="${TY-3}" r="4" fill="${ck?'#5b5bd6':'#fff'}" stroke="${ck?'#5b5bd6':'#1f5eff'}" stroke-width="1.2"/>
     <text x="${x}" y="${ly-8}" text-anchor="middle" font-size="11.5" font-weight="700" fill="${ck?'#5b5bd6':'#16213a'}">${e[1]}</text>
     <text x="${x}" y="${ly+4}" text-anchor="middle" font-size="10" font-weight="550" fill="#858c96">${X08_tm(e[0])}</text>
     <rect x="${x-50}" y="${ly-22}" width="100" height="${TY-ly+22}" fill="transparent"/></g>`}).join('');
  return `<section class="pn wide" data-p="b3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>응시 여정</h3>
    <div class="r"><span class="lgd"><i class="x08-k2"></i>시작 전</span><span class="lgd"><i class="x08-k0"></i>역검</span><span class="lgd"><i class="x08-k1"></i>영상 면접</span><span class="lgd"><i class="x08-ki"></i>확인할 순간</span><span class="flt">12월 14일 · 96분</span></div></div>
   <div class="x08-sv"><svg viewBox="20 22 980 152">${ax}<g class="x08-tk">${seg}</g>${ev}</svg></div>
  </section>`;
}

/* ── b4 스텝 차트: 어려운 문항에서 얼마나 버텼어? ── */
function X08_b4(){
  const L=52,R=396,x=i=>L+i*(R-L)/29,y=l=>206-(l-1)*40,n5=X08_LV.filter(l=>l===5).length;
  const step=a=>a.map((l,i)=>i?`H${x(i).toFixed(1)}V${y(l)}`:`M${x(0)} ${y(l)}`).join('')+`H${R+8}`;
  let g=`<rect x="${L-8}" y="${y(5)-20}" width="${R-L+16}" height="40" rx="6" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.2)" stroke-width=".8"/>`;
  [1,2,3,4,5].forEach(l=>{g+=`<line x1="${L-8}" y1="${y(l)}" x2="${R+8}" y2="${y(l)}" stroke="#eef1f5" stroke-width=".8"/><text x="${L-14}" y="${y(l)+3.5}" text-anchor="end" font-size="9.5" font-weight="600" fill="#858c96">${l}단계</text>
   <text x="${R+16}" y="${y(l)+3.5}" font-size="9" font-weight="600" fill="#adb4bc">정답률 <tspan fill="#16213a" font-weight="700">${X08_ACC[l-1]}%</tspan></text>`});
  [1,10,20,30].forEach(i=>g+=`<text x="${x(i-1)}" y="234" text-anchor="middle" font-size="9" font-weight="600" fill="#adb4bc">${i}번</text>`);
  const dots=X08_LV.map((l,i)=>{const ok=X08_OK[i];
    return `<g class="hv x08-sd" style="--dl:${400+i*35}ms" data-d="b4:${i}"${T(`<b>${i+1}번 문항</b>${l}단계 · ${ok?'정답':'오답'} · 48명 정답률 ${X08_ACC[l-1]}%`)}>
     <rect x="${x(i)-5.5}" y="${y(l)-12}" width="11" height="24" fill="transparent"/>
     <circle cx="${x(i)}" cy="${y(l)}" r="3.3" fill="${ok?'#1f5eff':'#fff'}" stroke="${ok?'#fff':'#5b5bd6'}" stroke-width="${ok?.8:1.2}"/></g>`}).join('');
  return `<section class="pn" data-p="b4">
   <div class="ph">${si(IC.flt,'i ic')}<h3>문항 난이도 흐름</h3><div class="r"><span class="flt">인지 게임 30문항</span></div></div>
   <div class="x08-lg"><span class="lgd"><i class="x08-ks"></i>윤태오 단계</span><span class="lgd"><i class="x08-kd"></i>48명 평균</span><span class="lgd"><i class="x08-k0"></i>정답</span><span class="lgd"><i class="x08-ko"></i>오답</span><span class="lgd" style="color:#1f5eff;font-weight:650">5단계 ${n5}문항</span></div>
   <div class="x08-sv"><svg viewBox="0 18 470 224">${g}
     <path class="x08-sa" d="${step(X08_AV)}" fill="none" stroke="#858c96" stroke-width=".9" stroke-dasharray="3 2.5" opacity=".8"/>
     <path class="x08-sp" d="${step(X08_LV)}" fill="none" stroke="#1f5eff" stroke-width="1.5" stroke-linejoin="round" pathLength="1"/>${dots}</svg></div>
  </section>`;
}

/* ── b5 마리메코: 점수에 크게 반영되는 하위 요소는 뭐야? ── */
function X08_b5(){
  let n=0;
  const cols=X08_W.map((w,ci)=>`<div class="x08-mc" style="flex:${w} 1 0">${X08_SUB[ci].map((s,si2)=>{const a=w*s[2],v=s[1],i=n++;
    return `<div class="x08-mx hv ${v>=80?'dk':v<REQ?'lo':''}" style="flex:${s[2]} 1 0;background:${X08_mc(v)};--dl:${i*45}ms" data-d="b5:${ci}-${si2}"${T(`<b>${(a).toFixed(1)}%</b>${CN[ci]} · ${s[0]} · ${v}점`)}>
     ${a>=5?`<span>${s[0]}</span>`:''}<b>${v}</b></div>`}).join('')}</div>`).join('');
  return `<section class="pn" data-p="b5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>반영 비중 × 점수</h3><div class="r"><span class="flt">넓이 = 반영 비중</span></div></div>
   <div class="x08-lg"><span class="lgd"><i class="x08-kh"></i>점수 낮음 → 높음</span><span class="lgd"><i class="x08-ki"></i>요구 아래 글자</span></div>
   <div class="x08-mw"><div class="x08-mm">${cols}</div>
    <div class="x08-mf">${X08_W.map((w,ci)=>`<div style="flex:${w} 1 0"><b>${CN[ci]}</b><small>${w}%</small></div>`).join('')}</div></div>
  </section>`;
}

/* ── 클릭 상세 ── */
const X08_CELLS=X08_TM.flatMap(g=>g[2].map(c=>({g:g[0],col:g[1],n:c[0],v:c[1],a:c[2]})));
Object.assign(D,{
 b1:k=>{const c=X08_CELLS[+k];
  return {t:'응시 시간 쓰임',s:`${c.g} · ${c.n} ${c.v}분 · 평균 ${c.a}분`,
  h:pipe(['응시 기록 · 12월 14일',['화면 이동 시각','휴식 빼고']],['단계마다 머문 시간 더하기',['넓이 = 시간','묶음 = 역검 · 영상 · 시작 전']],[`인지 게임 26분 · 가장 길어요`,['48명 평균보다 +5분']])
   +tbl(['구간','윤태오 시간','분'],X08_CELLS.map(x=>[x.n+` <small style="color:var(--g3);font-weight:600">· 평균 ${x.a}분</small>`,x.v,x.v,x===c]),30)}},
 b2:k=>{const [m,i]=k.split('-').map(Number),U=X08_ul(m),x=U.o[i];
  const bs=[[85,999,'85 이상'],[80,85,'80 ~ 84'],[75,80,'75 ~ 79'],[70,75,'70 ~ 74'],[0,70,'70 미만']],cn=bs.map(b=>U.o.filter(o=>o.v>=b[0]&&o.v<b[1]).length);
  return {t:'48명 중 몇 번째',s:`${U.n} · ${x.me?'윤태오':'지원자'} ${x.v}점 · ${i+1}위`,
  h:pipe(['48명 결과표',['역검','영상 면접']],[`${U.n} 높은 순으로 48칸`,['칸 하나 = 한 사람','파랑 = 요구 '+REQ+' 넘음']],[`윤태오 ${U.rank}번째`,[`요구 넘은 사람 ${U.up}명`]])
   +tbl(['점수 구간','인원','명'],bs.map((b,j)=>[b[2],cn[j],cn[j],x.v>=b[0]&&x.v<b[1]]),Math.max(...cn))}},
 b3:k=>{const ev=k[0]==='e',i=+k.slice(1),s=ev?null:X08_SEG[i],e=ev?X08_EV[i]:null;
  return {t:'응시 여정',s:ev?`${X08_tm(e[0])} · ${e[1]}`:`${s[0]} · ${X08_tm(s[1])} ~ ${X08_tm(s[2])}`,
  h:pipe(['응시 기록 · 12월 14일',['접속 · 화면 이동 · 제출 시각']],['시간 줄 위에 단계와 사건 놓기',['막대 = 단계','점 = 사건']],['화면 이탈 1회 · 8초',['영상 Q4 답변 중','영상으로 확인해요']])
   +tbl(['단계','머문 시간','분'],X08_SEG.map((x,j)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· ${X08_tm(x[1])}</small>`,x[2]-x[1],x[2]-x[1],!ev&&j===i]),30)}},
 b4:k=>{const i=+k,l=X08_LV[i];
  return {t:'문항 난이도 흐름',s:`${i+1}번 문항 · ${l}단계 · ${X08_OK[i]?'정답':'오답'}`,
  h:pipe(['인지 게임 30문항',['맞히면 한 단계 위','틀리면 한 단계 아래']],['문항마다 단계 잇기',['점선 = 48명 평균 단계','오른쪽 = 48명 정답률']],[`5단계에서 ${X08_LV.filter(v=>v===5).length}문항 풀었어요`,[`정답 ${X08_OK.filter(Boolean).length}개 / 30`]])
   +tbl(['단계','머문 문항','개'],[5,4,3,2,1].map(v=>[`${v}단계 <small style="color:var(--g3);font-weight:600">· 48명 정답률 ${X08_ACC[v-1]}%</small>`,X08_LV.filter(x=>x===v).length,X08_LV.filter(x=>x===v).length,v===l]),12)}},
 b5:k=>{const [a,b]=k.split('-').map(Number),s=X08_SUB[a][b];
  return {t:'반영 비중 × 점수',s:`${CN[a]} · ${s[0]} · 비중 ${(X08_W[a]*s[2]).toFixed(1)}% · ${s[1]}점`,
  h:pipe(['공고 역량 비중',X08_W.map((w,j)=>CN[j]+' '+w+'%')],['역량 비중 × 하위 요소 비중',['넓이 = 종합 점수에 반영되는 몫','색 = 윤태오 점수']],['데이터 해석 9.6% · 86점',['갈등 조율 5.6% · 58점']])
   +tbl(['하위 요소',CN[a]+' 안 비중','%'],X08_SUB[a].map((x,j)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· ${x[1]}점</small>`,x[2]*100,Math.round(x[2]*100),j===b]),50)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 b1:k=>{const sel=+k;
  return `<div class="vz"><h4>구간마다 윤태오와 48명 평균<small>위 = 윤태오 · 아래 = 평균</small></h4><div class="x08-vrs">${X08_CELLS.map((c,j)=>`<div class="x08-vr ${j===sel?'on':''}"><b>${c.n}</b>
   <div class="x08-vt"><i style="width:${c.v/30*100}%;background:${c.col};animation-delay:${j*50}ms"></i><i style="width:${c.a/30*100}%;background:#dbe6ff;animation-delay:${j*50+80}ms"></i></div>
   <span>${c.v}분<small>${X08_sg(c.v-c.a)}</small></span></div>`).join('')}</div></div>`},
 b2:k=>{const m=+k.split('-')[0],U=X08_ul(m),X=x=>(x-40)/60*100,st={};
  const dots=U.o.filter(o=>!o.me).map((o,i)=>{const b=Math.round(o.v/2);st[b]=(st[b]||0)+1;return `<i class="d ${o.v>=REQ?'up':''}" style="left:${X(o.v)}%;bottom:calc(1.6rem + ${(st[b]-1)*.72}rem);animation-delay:${i*12}ms"></i>`}).join('');
  const h=st[Math.round(U.me/2)]||0;
  return `<div class="vz"><h4>${U.n} · 48명 분포<small>요구를 넘은 사람 ${U.up}명</small></h4><div class="bee2"><span class="rqx" style="left:${X(REQ)}%"><em>요구 ${REQ}</em></span>${dots}
   <i class="d me" style="left:${X(U.me)}%;bottom:calc(1.6rem + ${h*.72}rem)"></i><span class="tg2" style="left:${X(U.me)}%;bottom:calc(3rem + ${h*.72}rem)">윤태오 ${U.me} · ${U.rank}번째</span>
   <div class="ax">${[40,50,60,70,80,90,100].map(x=>`<em style="left:${X(x)}%">${x}</em>`).join('')}</div></div></div>`},
 b3:k=>{const ev=k[0]==='e',i=+k.slice(1);
  const rows=[...X08_SEG.map((s,j)=>({m:s[1],t:s[0]+' 시작',d:`${s[2]-s[1]}분`,ck:0,on:!ev&&j===i})),...X08_EV.map((e,j)=>({m:e[0],t:e[1],d:e[2],ck:e[3],on:ev&&j===i}))].sort((a,b)=>a.m-b.m);
  return `<div class="vz"><h4>12월 14일 응시 기록<small>19:02 ~ 20:38</small></h4><div class="x08-vl">${rows.map((r,j)=>`<div class="x08-ve ${r.ck?'ck':''} ${r.on?'on':''}" style="animation-delay:${j*35}ms"><time>${X08_tm(r.m)}</time><div><b>${r.t}</b><small>${r.d}</small></div></div>`).join('')}</div></div>`},
 b4:k=>{const l=X08_LV[+k],w=96,y=v=>190-v*1.6;
  const cols=[1,2,3,4,5].map((v,j)=>{const x=40+j*112,my=X08_myAcc[j],on=v===l;
   return `${on?`<rect x="${x-10}" y="14" width="${w+20}" height="214" rx="12" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.2)"/>`:''}
    <rect x="${x}" y="${y(X08_ACC[j])}" width="${w/2-4}" height="${190-y(X08_ACC[j])}" rx="4" fill="#dbe6ff"/>
    <text x="${x+w/4-2}" y="${y(X08_ACC[j])-6}" text-anchor="middle" font-size="12" font-weight="700" fill="#858c96">${X08_ACC[j]}</text>
    ${my===null?`<text x="${x+w*.75}" y="184" text-anchor="middle" font-size="11" font-weight="650" fill="#adb4bc">없음</text>`:`<rect x="${x+w/2+4}" y="${y(my)}" width="${w/2-4}" height="${190-y(my)}" rx="4" fill="#1f5eff"/><text x="${x+w*.75+2}" y="${y(my)-6}" text-anchor="middle" font-size="12" font-weight="800" fill="#1f5eff">${my}</text>`}
    <text x="${x+w/2}" y="210" text-anchor="middle" font-size="12" font-weight="700" fill="#16213a">${v}단계</text>`}).join('');
  return `<div class="vz"><h4>단계마다 정답률 (%)<small>연한 막대 = 48명 · 진한 막대 = 윤태오</small></h4><div class="x08-vsv"><svg viewBox="0 0 600 230"><line x1="20" y1="190" x2="590" y2="190" stroke="#c3cad2"/>${cols}</svg></div></div>`},
 b5:k=>{const [a,b]=k.split('-').map(Number);
  return `<div class="vz"><h4>${CN[a]} · 종합 점수 ${X08_W[a]}% 반영<small>막대 길이 = 반영 몫</small></h4><div class="x08-vrs">${X08_SUB[a].map((s,j)=>`<div class="x08-vr ${j===b?'on':''}"><b>${s[0]}</b>
   <div class="x08-vt"><i style="width:${s[2]*100/.45}%;max-width:100%;background:${X08_mc(s[1])};animation-delay:${j*60}ms"></i></div>
   <span style="color:${s[1]<REQ?'#5b5bd6':'inherit'}">${s[1]}점<small>${(X08_W[a]*s[2]).toFixed(1)}%</small></span></div>`).join('')}</div></div>`}
});

Object.assign(PIC,{
 b1:'<rect x="3.5" y="4" width="17" height="16" rx="1.5"/><path d="M12.5 4v16M3.5 13h9M12.5 11.5h8M16.5 11.5V20"/><circle cx="7" cy="8" r="1.3" fill="currentColor"/>',
 b2:'<circle cx="6" cy="7" r="1.6"/><circle cx="12" cy="7" r="1.6"/><circle cx="18" cy="7" r="1.6"/><circle cx="6" cy="12.5" r="1.6"/><circle cx="12" cy="12.5" r="1.6" fill="currentColor"/><circle cx="18" cy="12.5" r="1.6"/><circle cx="6" cy="18" r="1.6"/><circle cx="12" cy="18" r="1.6"/><circle cx="18" cy="18" r="1.6"/>',
 b3:'<path d="M3.5 16h17"/><path d="M6 16v-4.5M12 16V8M18 16v-4.5"/><circle cx="6" cy="10" r="1.4"/><circle cx="12" cy="6.5" r="1.4" fill="currentColor"/><circle cx="18" cy="10" r="1.4"/><path d="M3.5 19.5h8" stroke-opacity=".35"/>',
 b4:'<path d="M4 18h4v-4h4V8h4v4h4"/><path d="M4 20.5h16" stroke-opacity=".35"/><circle cx="12" cy="8" r="1.5" fill="currentColor"/>',
 b5:'<rect x="3.5" y="4" width="17" height="16" rx="1.5"/><path d="M10 4v16M15.5 4v16M3.5 11h6.5M10 14.5h5.5M15.5 9h5"/><circle cx="6.7" cy="7.5" r="1.3" fill="currentColor"/>'
});

addIdea({no:'08',id:'s08',name:'응시 과정 들여다보기',isNew:true,
 desc:'점수가 나오기까지의 과정을 봐요 · 시간 쓰임, 48명 중 자리, 응시 여정, 문항 난이도, 반영 비중',
 from:[['트리맵','응시 시간 쓰임'],['유닛 차트','48명 중 몇 번째'],['응시 여정 타임라인','응시 여정'],['스텝 차트','문항 난이도 흐름'],['마리메코','반영 비중 × 점수']],
 body:()=>`<div class="stage">${X08_b1()}${X08_b2()}${X08_b3()}${X08_b4()}${X08_b5()}</div>`,
 init:sec=>{sec.addEventListener('click',e=>{const b=e.target.closest('.x08-tg button');if(!b)return;X08_setU(sec,+b.dataset.m)})}});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 b1:{t:['응시 시간은 모두 <b>92분</b>이고, 가장 오래 쓴 곳은 <b>인지 게임 26분</b>이에요.','인지 게임은 48명 평균 21분보다 <b>5분</b> 길어요.','시작 전 준비와 영상 준비는 평균보다 2~3분 짧았어요.'],n:'인지 게임에서 시간이 길어진 이유를 b4 문항 흐름에서 함께 봐요.',q:'윤태오는 응시 시간을 어디에 가장 많이 썼어요?',r:[['area','칸 넓이: 그 구간에 쓴 시간'],['cell','칸 색: 묶음(역검 · 영상 면접 · 시작 전). 점수 뜻은 없어요'],['cell','흰 배지: 48명 평균보다 4분 이상 긴 구간']],f:'가장 큰 칸과 흰 배지',c:'오래 걸렸다고 못한 게 아니에요. 문항을 더 많이 풀었을 수도 있어요.'},
 b2:{t:['종합 점수로 줄 세우면 윤태오는 48명 중 <b>6번째</b>예요.','분석력으로는 13번째, <b>협업으로는 22번째</b>예요.','요구 70점을 넘은 사람은 종합 27명, 협업 13명이에요.'],n:'역량을 바꿔 보며 순서가 크게 떨어지는 역량을 2차 질문에 넣어요.',q:'48명 중 윤태오는 몇 번째예요?',r:[['dot','점 하나: 지원자 1명. 왼쪽 위가 1위'],['pic','사진 점: 윤태오'],['dot','진한 점: 요구 70점 넘음 · 옅은 점: 요구 아래']],f:'큰 숫자와 사진 점의 자리. 토글로 역량을 바꿔 봐요',c:'몇 번째인지는 순서일 뿐이에요. 합격 여부가 아니에요.'},
 b3:{t:['12월 14일 <b>19:02</b>에 접속해 <b>20:38</b>에 제출했어요.','중간에 <b>20:10</b>부터 4분 쉬었어요.','영상 Q4 답변 중 <b>20:27</b>에 화면을 8초 벗어났어요.'],n:'영상 Q4 장면을 열어 화면을 벗어난 이유를 확인해요.',q:'응시 중에 멈추거나 화면을 벗어난 순간이 있어요?',r:[['bar','막대: 단계별로 머문 시간. 왼쪽부터 시간순'],['dot','흰 점: 접속 · 시작 · 제출 같은 사건'],['dot','보라 점: 확인할 순간(화면 이탈)']],f:'보라 점과 그 아래 단계',c:'화면 이탈은 부정 판정이 아니에요. 영상으로 상황을 확인해요.'},
 b4:{t:['30문항 중 <b>17문항</b>을 가장 어려운 5단계에서 풀었어요.','5단계 정답률은 <b>53%</b>로 48명 정답률 38%보다 높아요.','전체로는 30문항 중 20문항을 맞혔어요.'],n:'어려운 문제에서 버틴 힘이 보이니 2차에서 복잡한 데이터 문제를 풀어 본 경험을 물어봐요.',q:'인지 게임에서 어려운 문항까지 얼마나 버텼어요?',r:[['line','계단선: 문항마다 윤태오가 푼 난이도 단계'],['dash','점선: 48명 평균 단계'],['dot','파란 점: 정답 · 흰 점: 오답'],['band','위쪽 띠: 가장 어려운 5단계']],f:'5단계 띠 안에 머문 문항 수',c:'맞히면 다음 문항이 어려워지는 방식이라 오답이 많아도 높은 단계일 수 있어요.'},
 b5:{t:['종합 점수에 가장 크게 반영되는 요소는 <b>데이터 해석(9.6%)</b>이고, 윤태오는 <b>86점</b>이에요.','분석력과 문제해결 두 역량이 반영 비중의 44%를 차지해요.','<b>갈등 조율</b>은 비중 5.6%인데 점수가 <b>58점</b>으로 가장 낮아요.'],n:'비중이 큰 분석력은 강점으로 두고, 갈등 조율은 2차에서 따로 확인해요.',q:'종합 점수에 크게 반영되는 하위 요소는 뭐예요?',r:[['area','기둥 너비: 역량이 종합 점수에 반영되는 비중'],['cell','칸 높이: 역량 안에서 하위 요소 비중'],['cell','칸 색: 윤태오 점수. 진할수록 높고, 보라 글자는 요구 아래']],f:'넓은 칸 중 색이 옅은 칸(비중은 큰데 점수가 낮은 곳)',c:'비중은 공고 설정값이에요. 사람마다 달라지지 않아요.'}
});
