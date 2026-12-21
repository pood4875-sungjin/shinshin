/* ══ 15 들어갈 팀과 맞춰 보기 ══
   윤태오가 데이터분석팀(6명)에 들어가면 어떻게 맞물리는지 5장 (k1~k5)
   색: 로열 #1f5eff 주인공 · 네이비 #16213a · 페리윙클 #7ea3f5 · 스카이 #22a7f0 · 인디고 #5b5bd6(확인할 것) */
addCSS(`
/* 15 공통 */
.x15-dk{position:absolute;width:0;height:0;overflow:hidden}
.x15-sv{width:100%;height:auto;display:block;overflow:visible}
.x15-sv text{font-family:Pretendard,sans-serif}
.x15-lg{display:flex;flex-wrap:wrap;align-items:center;gap:.3em 1.1em;margin-top:.6em}
.x15-lg span{display:inline-flex;align-items:center;gap:.4em;font-size:.72em;color:var(--g2);font-weight:500;white-space:nowrap}
.x15-lg i{display:inline-block;width:.8em;height:.8em;border-radius:50%}
.x15-lg i.ln{width:1.5em;height:0;border-radius:0;border-top:1px solid #7ea3f5}
.x15-lg i.ds{width:1.5em;height:0;border-radius:0;border-top:1px dashed #1f5eff}
.x15-lg i.sq{border-radius:.2em}
.x15-lg i.gd{width:6em;height:.4em;border-radius:99px;background:linear-gradient(90deg,#5b5bd6,#f4f6fc 50%,#1f5eff)}
@keyframes x15in{from{opacity:0}}
@keyframes x15pop{from{opacity:0;transform:scale(.3)}}
@keyframes x15x{from{transform:scaleX(0)}}
@keyframes x15draw{from{stroke-dashoffset:1}}

/* k1 협업 네트워크 */
.x15-nw{flex:1;display:grid;place-items:center;margin-top:.4em}
.x15-gh img{display:block;width:1.7em;height:1.7em;border-radius:50%;object-fit:cover;outline:1px solid var(--c);outline-offset:1px}
.x15-ye{transition:opacity .4s}
.x15-now .x15-ye,.x15-now .x15-me{opacity:0!important;pointer-events:none}
.x15-nd,.x15-me{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x15-nd,.pn:not(.in) .x15-me,.pn:not(.in) .x15-ye,.pn:not(.in) .x15-te{opacity:0}
.pn.in .x15-nd{animation:x15pop .7s var(--sp) var(--d) backwards}
.pn.in .x15-te{animation:x15in .6s var(--e) .5s backwards}
.pn.in .x15-me{animation:x15pop .8s var(--sp) .8s backwards}
.pn.in .x15-ye{animation:x15in .6s var(--e) calc(1s + var(--d)) backwards}
.x15-nt button{white-space:nowrap}

/* k2 덴드로그램 */
.x15-dw{flex:1;display:grid;place-items:center;margin-top:.4em}
.x15-br{stroke-dasharray:1}
.pn.in .x15-br{animation:x15draw .8s var(--e) var(--d) backwards}
.pn:not(.in) .x15-br{stroke-dashoffset:1}
.pn:not(.in) .x15-lf{opacity:0}
.pn.in .x15-lf{animation:x15in .5s var(--e) var(--d) backwards}

/* k3 상관 행렬 */
.x15-hw{flex:1;display:grid;place-items:center;margin-top:.4em}
.x15-cl{transform-box:fill-box;transform-origin:center}
.pn:not(.in) .x15-cl{opacity:0}
.pn.in .x15-cl{animation:x15pop .5s var(--sp) var(--d) backwards}

/* k4 빈자리 그리드 */
.x15-gw{flex:1;display:flex;flex-direction:column;justify-content:center;gap:.3em;margin-top:.7em}
.x15-gr{display:grid;grid-template-columns:4.4em repeat(6,1fr) .1em 1fr 5em;gap:.3em;align-items:center;padding:.2em .35em;border-radius:.6em}
.x15-gr.gap{background:rgba(91,91,214,.05);box-shadow:inset 0 0 0 1px rgba(91,91,214,.18)}
.x15-gr.gap.fl{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x15-gr>b{font-size:.72em;font-weight:600;white-space:nowrap}
.x15-gh{padding-bottom:.1em}
.x15-gh img{justify-self:center}
.x15-gh small{font-size:.72em;color:var(--g2);font-weight:500;text-align:right;white-space:nowrap}
.x15-c{display:grid;place-items:center;height:2.05em;border-radius:.4em;background:#f1f4fa;font-style:normal}
.x15-c span{font-size:.72em;font-weight:600;color:var(--g3)}
.x15-c.on span{color:#16213a}.x15-c.dk span{color:#fff}
.x15-c.me{box-shadow:inset 0 0 0 1px rgba(31,94,255,.3)}
.x15-c.me.fill{box-shadow:inset 0 0 0 1px #1f5eff}
.pn:not(.in) .x15-c{opacity:0}
.pn.in .x15-c{animation:x15pop .5s var(--sp) var(--d) backwards}
.x15-ct{display:flex;align-items:center;justify-content:flex-end;gap:.3em}
.x15-ct span{font-size:.72em;font-weight:600;color:var(--g1);white-space:nowrap}
.x15-ct em{font-style:normal;display:inline-flex;align-items:center;height:1.8em;padding:0 .6em;border-radius:99px;font-size:.72em;font-weight:600;white-space:nowrap;background:#eef3ff;color:#1f5eff}
.x15-ct em.o{background:#efeffd;color:#5b5bd6}

/* k5 100% 누적 막대 */
.x15-bw{flex:1;display:grid;place-items:center;margin-top:.5em}
.x15-sg{transform-box:fill-box;transform-origin:left center}
.pn:not(.in) .x15-sg,.pn:not(.in) .x15-rb{opacity:0}
.pn.in .x15-sg{animation:x15x .8s var(--e) var(--d) backwards}
.pn.in .x15-rb{animation:x15in .7s var(--e) calc(.6s + var(--d)) backwards}

/* 상세 창 (rem) */
.x15-vz svg{display:block;width:100%;max-width:40rem;height:auto;margin:0 auto;overflow:visible}
.x15-vz svg text{font-family:Pretendard,sans-serif}
.x15-vz svg .x15-nd,.x15-vz svg .x15-me{animation:x15pop .6s var(--sp) backwards}
.x15-vt{display:flex;flex-direction:column;gap:.55rem;margin-top:1rem}
.x15-vr{display:grid;grid-template-columns:7rem 1fr 6rem;align-items:center;gap:1rem;padding:.4rem .7rem;border-radius:.7rem;font-size:.82rem;font-weight:650}
.x15-vr.on{background:rgba(31,94,255,.06);box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)}
.x15-vr .t{position:relative;height:1.2rem}
.x15-vr .t::before{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#e3e9f5}
.x15-vr .t i{position:absolute;top:50%;height:1px;background:#7ea3f5}
.x15-vr .t b{position:absolute;top:50%;width:.7rem;height:.7rem;margin:-.35rem 0 0 -.35rem;border-radius:50%;animation:pop .5s var(--sp) both}
.x15-vr .t b.a{background:#fff;box-shadow:inset 0 0 0 1.5px #7ea3f5}
.x15-vr .t b.z{background:#1f5eff}
.x15-vr small{font-size:.75rem;color:var(--g2);font-weight:650;text-align:right}
`);

/* ── 데이터 (가상) ── */
// [이름, 사진, 성향, 성향색, 자리, 역량 6개(FLW 순서), 성향 비율 5개(합 100)]
const X15_TM=[
 ['이정민','c6','차분 · 조율','#eab308','팀 리더',[78,70,84,82,74,70],[10,20,15,10,45]],
 ['오세훈','c7','정직 · 꼼꼼','#22c55e','분석가 5년',[86,66,66,70,78,64],[12,50,13,10,15]],
 ['류민재','c9','정직 · 꼼꼼','#22c55e','분석가 3년',[84,64,64,68,80,62],[8,48,14,12,18]],
 ['문하은','c11','정직 · 꼼꼼','#22c55e','분석가 2년',[88,62,62,72,76,60],[15,46,12,7,20]],
 ['서지안','c10','강렬 · 주도','#f97316','데이터 PM',[76,72,74,66,86,70],[12,13,20,45,10]],
 ['강다은','c8','긍정 · 추진','#3b82f6','분석 엔지니어',[72,68,82,80,84,74],[10,15,45,15,15]]];
const X15_ME=['윤태오','c1','창의 · 탐색','#8b5cf6','지원자',FLW.map(f=>f[1]),[38,22,16,12,12]];
const X15_ALL=[...X15_TM,X15_ME];
const X15_CN=FLW.map(f=>f[0]);
const X15_TR=['창의 · 탐색','정직 · 꼼꼼','긍정 · 추진','강렬 · 주도','차분 · 조율'];
const X15_TC=['#8b5cf6','#22c55e','#3b82f6','#f97316','#eab308']; // 사람 성향 표시에만
const X15_I=c=>`../sheet2/img/${c}.jpg`;
const X15_ph=(x,y,r,p)=>`<circle cx="${x}" cy="${y}" r="${r+1.6}" fill="#fff" stroke="${p[3]}" stroke-width="1"/><image href="${X15_I(p[1])}" x="${x-r}" y="${y-r}" width="${r*2}" height="${r*2}" clip-path="url(#X15ck)" preserveAspectRatio="xMidYMid slice"/>`;
const X15_f2=v=>(v<0?'−':'')+Math.abs(v).toFixed(2).replace(/^0/,'');
const X15_sm=t=>` <small style="color:var(--g3);font-weight:600">· ${t}</small>`;

/* k1: 함께한 프로젝트 [a, b, 세기, 건수] · 윤태오 예상 연결 [세기, 이유] */
const X15_ED=[[0,1,.8,6],[0,5,.9,7],[1,2,.9,8],[2,3,.8,5],[3,4,.5,3],[4,5,.8,6],[1,3,.7,4],[0,4,.6,4],[5,3,.4,2],[0,2,.5,3]];
const X15_YL=[[.35,'분기 보고 자리에서 만나요'],[.85,'같은 분석 과제를 나눠 맡아요'],[.6,'실험 설계를 함께 봐요'],[.7,'지표 정의를 같이 다듬어요'],[.55,'문제를 같이 쪼개요'],[.3,'파이프라인을 넘겨받아요']];
const X15_YS=X15_YL.map((l,i)=>[i,l[0]]).sort((a,b)=>b[1]-a[1]);

/* k2: 잎 순서(X15_ALL 번호)와 묶음 [이름, 왼쪽, 오른쪽, 거리] · 숫자는 잎 자리, 글자는 묶음 */
const X15_LF=[1,3,2,6,0,5,4];
const X15_MG=[['a',0,1,.16],['b','a',2,.27],['c','b',3,.46],['e',5,6,.31],['f',4,'e',.42],['g','c','f',.74]];
const X15_CUT=.55;
const X15_GN=['깊게 파는 묶음','앞에서 끄는 묶음'];
const X15_grp=li=>li<=3?0:1; // 잎 자리 → 묶음
const X15_cl=(a,b)=>Math.round(100-Math.hypot(...a[6].map((v,i)=>v-b[6][i])));

/* k3: 역량 모양 상관 */
const X15_r=(a,b)=>{const ma=a.reduce((x,y)=>x+y)/a.length,mb=b.reduce((x,y)=>x+y)/b.length;let n=0,da=0,db=0;a.forEach((v,i)=>{n+=(v-ma)*(b[i]-mb);da+=(v-ma)**2;db+=(b[i]-mb)**2});return n/Math.sqrt(da*db)};
const X15_RM=X15_ALL.map(a=>X15_ALL.map(b=>X15_r(a[5],b[5])));
const X15_MR=X15_TM.map((p,i)=>[i,X15_RM[6][i]]).sort((a,b)=>b[1]-a[1]);
const X15_rc=r=>{const t=Math.min(1,Math.abs(r)),a=[244,246,252],b=r>=0?[31,94,255]:[91,91,214];return `rgb(${a.map((x,i)=>Math.round(x+(b[i]-x)*t)).join(',')})`};

/* k4: 75 이상이면 맡을 수 있는 칸 */
const X15_ST=75;
const X15_CV=X15_CN.map((c,ci)=>X15_TM.filter(p=>p[5][ci]>=X15_ST).length);
const X15_GAP=X15_CN.map((c,ci)=>ci).filter(ci=>!X15_CV[ci]);

/* k5: 성향 비율 평균 */
const X15_avg=l=>X15_TR.map((t,ti)=>l.reduce((a,p)=>a+p[6][ti],0)/l.length);
const X15_NOW=X15_avg(X15_TM),X15_AFT=X15_avg(X15_ALL);
const X15_DL=X15_TR.map((t,ti)=>X15_AFT[ti]-X15_NOW[ti]);
const X15_SC=['#1f5eff','#0f2a66','#22a7f0','#5b5bd6','#7ea3f5']; // 범주 색 순서
const X15_p1=v=>v.toFixed(1).replace(/\.0$/,'');

/* ── k1 협업 네트워크 ── */
function X15_net(sel,big){
  const cx=150,cy=124,R=84;
  const P=X15_TM.map((p,i)=>{const a=(-90+i*60)*Math.PI/180;return [cx+Math.cos(a)*R,cy+Math.sin(a)*R,Math.cos(a),Math.sin(a)]});
  const cls=(c,t,d)=>big?`class="${c}"`:`class="hv ${c}"${T(t)} data-d="${d}"`;
  const ring=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#dfe6f5" stroke-width=".8" stroke-dasharray="1.5 3"/>`;
  const te=X15_ED.map(([a,b,w,n])=>{const [x1,y1]=P[a],[x2,y2]=P[b],on=sel===a||sel===b;
    return `<g ${cls('x15-te',`<b>${n}건</b>${X15_TM[a][0]} ↔ ${X15_TM[b][0]} · 함께한 프로젝트`,`k1:${a}`)}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="8"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${on?'#7ea3f5':'#b9cbf3'}" stroke-width="${(.5+w*.8).toFixed(2)}"/></g>`}).join('');
  const ye=X15_YL.map((l,i)=>{const [x,y]=P[i],on=sel===i;
    return `<g ${cls('x15-ye',`<b>${Math.round(l[0]*100)}</b>윤태오 ↔ ${X15_TM[i][0]} · ${l[1]}`,`k1:${i}`)} style="--d:${i*90}ms"><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="transparent" stroke-width="8"/><line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#1f5eff" stroke-opacity="${(.3+l[0]*.7).toFixed(2)}" stroke-width="${(on?1.6:.6+l[0]*.9).toFixed(2)}" stroke-dasharray="3 2.4"/></g>`}).join('');
  const nd=P.map(([x,y,c,s],i)=>{const p=X15_TM[i],r=14,on=sel===i,anc=c>.3?'start':c<-.3?'end':'middle';
    const lx=anc==='start'?x+r+6:anc==='end'?x-r-6:x,ly=anc!=='middle'?y-1:s<0?y-r-16:y+r+12;
    return `<g ${cls('x15-nd',`<b>${p[0]}</b>${p[4]} · ${p[2]} · 윤태오와 ${Math.round(X15_YL[i][0]*100)}`,`k1:${i}`)} style="--d:${i*70}ms">${X15_ph(x,y,r,p)}
     <text x="${lx}" y="${ly}" text-anchor="${anc}" font-size="10.5" font-weight="${on?700:600}" fill="${on?'#1f5eff':'#16213a'}">${p[0]}</text>
     <text x="${lx}" y="${ly+11.5}" text-anchor="${anc}" font-size="9" font-weight="600" fill="#1f5eff">윤태오와 ${Math.round(X15_YL[i][0]*100)}</text></g>`}).join('');
  const me=`<g ${cls('x15-me','<b>윤태오</b>창의 · 탐색 · 예상 연결 6개','k1:me')}>${X15_ph(cx,cy,17,X15_ME)}<rect x="${cx-20}" y="${cy+21}" width="40" height="14" rx="7" fill="#16213a"/><text x="${cx}" y="${cy+31}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">윤태오</text></g>`;
  return `<svg class="x15-sv" viewBox="0 0 300 250">${ring}${te}${ye}${nd}${me}</svg>`;
}
function X15_k1(){
  return `<section class="pn" data-p="k1">
   <svg class="x15-dk" aria-hidden="true"><defs><clipPath id="X15ck" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath></defs></svg>
   <div class="ph">${si(IC.ppl,'i ic')}<h3>합류 뒤 협업 연결</h3><div class="r"><div class="tg x15-nt"><button data-v="now">지금</button><button class="on" data-v="after">합류 뒤</button></div></div></div>
   <div class="x15-nw">${X15_net(-1,false)}</div>
   <div class="x15-lg"><span><i class="ln"></i>함께한 프로젝트</span><span><i class="ds"></i>윤태오 예상 연결</span></div>
  </section>`;
}

/* ── k2 덴드로그램 ── */
function X15_den(sel,big){
  const y0=22,dy=29,X=h=>78+h/.8*200,pos={};
  X15_LF.forEach((pi,k)=>pos[k]={x:X(0),y:y0+k*dy});
  const ar=X15_MG.map(m=>{const a=pos[m[1]],b=pos[m[2]];pos[m[0]]={x:X(m[3]),y:(a.y+b.y)/2};return m});
  const meK=X15_LF.indexOf(6),bandY=[y0-dy/2,y0+3.5*dy,y0+6.5*dy];
  const bands=[0,1].map(g=>`<rect x="2" y="${bandY[g]+1}" width="356" height="${bandY[g+1]-bandY[g]-2}" rx="7" fill="${g?'rgba(126,163,245,.07)':'rgba(31,94,255,.06)'}" stroke="${g?'rgba(126,163,245,.2)':'rgba(31,94,255,.18)'}" stroke-width=".8"/>
    <text x="354" y="${(bandY[g]+bandY[g+1])/2-2}" text-anchor="end" font-size="10" font-weight="650" fill="${g?'#50575f':'#1f5eff'}">${X15_GN[g].replace(' 묶음','')}</text>
    <text x="354" y="${(bandY[g]+bandY[g+1])/2+11}" text-anchor="end" font-size="8.5" font-weight="500" fill="#858c96">묶음 · ${g?3:4}명</text>`).join('');
  const col=n=>n==='g'?'#b7c0d0':['a','b','c'].includes(n)?'#7ea3f5':'#a9b8d6';
  const br=ar.map((m,mi)=>{const [n,l,r,h]=m,P=pos[n];
    return [l,r].map(c=>{const C=pos[c],isMe=c===meK,hot=isMe||(sel!=null&&sel===c);
      return `<path class="x15-br" pathLength="1" style="--d:${(h*1.4).toFixed(2)}s" d="M${C.x} ${C.y}H${P.x}V${P.y}" fill="none" stroke="${isMe?'#1f5eff':col(n)}" stroke-width="${isMe?1.6:1}"/>`}).join('')}).join('');
  const nodes=ar.map((m,mi)=>{const [n,l,r,h]=m,P=pos[n];const lv=[];const walk=c=>typeof c==='number'?lv.push(X15_ALL[X15_LF[c]][0]):(()=>{const q=X15_MG.find(z=>z[0]===c);walk(q[1]);walk(q[2])})();walk(l);walk(r);
    const g=`<circle cx="${P.x}" cy="${P.y}" r="8" fill="transparent"/><circle cx="${P.x}" cy="${P.y}" r="${sel==='m'+mi?3.6:2.6}" fill="#fff" stroke="${col(n)==='#b7c0d0'?'#858c96':'#1f5eff'}" stroke-width="1"/>`;
    return big?`<g>${g}</g>`:`<g class="hv x15-lf" style="--d:${(h*1.4+.3).toFixed(2)}s" data-d="k2:m${mi}"${T(`<b>${X15_f2(h)}</b>${lv.join(' · ')}이 묶여요`)}>${g}</g>`}).join('');
  const leaves=X15_LF.map((pi,k)=>{const p=X15_ALL[pi],{y}=pos[k],me=pi===6,on=sel===k;
    const inner=`<rect x="6" y="${y-dy/2+2}" width="72" height="${dy-4}" fill="transparent"/>${X15_ph(20,y,9.5,p)}<text x="36" y="${y+3.5}" font-size="10.5" font-weight="${me||on?700:600}" fill="${me?'#1f5eff':'#16213a'}">${p[0]}</text>`;
    return big?`<g>${inner}</g>`:`<g class="hv x15-lf" style="--d:${k*60}ms" data-d="k2:${k}"${T(`<b>${p[0]}</b>${p[2]} · ${X15_GN[X15_grp(k)]}${me?'':` · 윤태오와 가까운 정도 ${X15_cl(p,X15_ME)}`}`)}>${inner}</g>`}).join('');
  const ax=`<line x1="${X(0)}" x2="${X(.8)}" y1="216" y2="216" stroke="#c3cad2" stroke-width=".8"/>`+[0,.2,.4,.6,.8].map(v=>`<line x1="${X(v)}" x2="${X(v)}" y1="216" y2="219.5" stroke="#c3cad2" stroke-width=".8"/>${v&&v<.8?`<text x="${X(v)}" y="231" text-anchor="middle" font-size="9" font-weight="600" fill="#adb4bc">${X15_f2(v)}</text>`:''}`).join('')
    +`<text x="${X(0)}" y="231" text-anchor="middle" font-size="9" font-weight="600" fill="#858c96">가까워요</text><text x="${X(.8)}" y="231" text-anchor="middle" font-size="9" font-weight="600" fill="#858c96">멀어요</text>`;
  const cut=`<line x1="${X(X15_CUT)}" x2="${X(X15_CUT)}" y1="6" y2="214" stroke="#5b5bd6" stroke-opacity=".6" stroke-width=".9" stroke-dasharray="2.5 2.5"/>`;
  return `<svg class="x15-sv" viewBox="0 0 360 238">${bands}${ax}${cut}${br}${nodes}${leaves}</svg>`;
}
function X15_k2(){
  return `<section class="pn" data-p="k2">
   <div class="ph">${si(IC.puz,'i ic')}<h3>성향으로 묶은 팀</h3><div class="r"><span class="lgd"><i style="width:0;height:1em;border-radius:0;border-left:1px dashed #5b5bd6"></i>여기서 두 묶음</span></div></div>
   <div class="x15-dw">${X15_den(null,false)}</div>
  </section>`;
}

/* ── k3 상관 행렬 히트맵 ── */
function X15_mat(selI,selJ,big){
  const x0=66,st=36,cs=34,y0=4;
  const cells=[];
  for(let i=1;i<7;i++)for(let j=0;j<i;j++){const r=X15_RM[i][j],x=x0+j*st,y=y0+(i-1)*st,on=selI===i&&selJ===j;
    const g=`<rect x="${x}" y="${y}" width="${cs}" height="${cs}" rx="5" fill="${X15_rc(r)}" ${on?'stroke="#16213a" stroke-width="1.2"':''}/><text x="${x+cs/2}" y="${y+cs/2+3.5}" text-anchor="middle" font-size="9.5" font-weight="650" fill="${Math.abs(r)>.45?'#fff':'#50575f'}">${X15_f2(r)}</text>`;
    cells.push(big?`<g>${g}</g>`:`<g class="hv x15-cl" style="--d:${(i+j)*45}ms" data-d="k3:${i}-${j}"${T(`<b>${X15_f2(r)}</b>${X15_ALL[i][0]} ↔ ${X15_ALL[j][0]} · ${r>=.3?'역량 모양이 닮았어요':r<=-.3?'역량 모양이 반대로 가요':'뚜렷한 관계가 없어요'}`)}>${g}</g>`)}
  const meY=y0+5*st;
  const band=`<rect x="2" y="${meY-2}" width="${x0+6*st}" height="${cs+4}" rx="7" fill="rgba(31,94,255,.06)" stroke="rgba(31,94,255,.24)" stroke-width=".8"/>`;
  const rl=X15_ALL.slice(1).map((p,k)=>`<text x="${x0-8}" y="${y0+k*st+cs/2+3.5}" text-anchor="end" font-size="10" font-weight="${k===5?700:600}" fill="${k===5?'#1f5eff':'#16213a'}">${p[0]}</text>`).join('');
  const cl=X15_ALL.slice(0,6).map((p,j)=>`<g>${X15_ph(x0+j*st+cs/2,y0+6*st+10,9,p)}</g>`).join('');
  return `<svg class="x15-sv" viewBox="0 0 290 236">${band}${rl}${cells.join('')}${cl}</svg>`;
}
function X15_k3(){
  return `<section class="pn" data-p="k3">
   <div class="ph">${si(IC.srch,'i ic')}<h3>팀원끼리 역량 닮음</h3><div class="r"><span class="flt">역량 6개 모양</span></div></div>
   <div class="x15-hw">${X15_mat(-1,-1,false)}</div>
   <div class="x15-lg"><span>반대 모양</span><span><i class="gd"></i></span><span>닮은 모양</span></div>
  </section>`;
}

/* ── k4 팀 빈자리 그리드 ── */
function X15_k4(){
  const head=`<div class="x15-gr x15-gh"><span></span>${X15_TM.map((p,i)=>`<img class="hv" src="${X15_I(p[1])}" alt="" style="--c:${p[3]}" data-d="k4:m${i}"${T(`<b>${p[0]}</b>${p[4]} · 75 이상 ${p[5].filter(v=>v>=X15_ST).length}칸`)}>`).join('')}<span></span><img class="hv" src="${X15_I('c1')}" alt="" style="--c:${X15_ME[3]}" data-d="k4:m6"${T(`<b>윤태오</b>지원자 · 75 이상 ${X15_ME[5].filter(v=>v>=X15_ST).length}칸`)}><small>${X15_ST} 이상</small></div>`;
  const rows=X15_CN.map((c,ci)=>{const n=X15_CV[ci],mv=X15_ME[5][ci],fill=mv>=X15_ST,gap=!n;
    const cell=(v,k,me)=>`<i class="x15-c hv ${v>=X15_ST?'on':''} ${v>=82?'dk':''} ${me?'me':''} ${me&&gap&&fill?'fill':''}" style="--d:${(ci*7+k)*22}ms;${v>=X15_ST?`background:${heat(v)}`:''}" data-d="k4:${ci}"${T(`<b>${v}</b>${X15_ALL[k][0]} · ${c}${v>=X15_ST?' · 맡을 수 있는 칸':''}`)}><span>${v}</span></i>`;
    const ct=gap?(fill?`<em>채워요</em>`:`<em class="o">비어요</em>`):`<span>${n} → ${n+(fill?1:0)}명</span>`;
    return `<div class="x15-gr ${gap?'gap':''} ${gap&&fill?'fl':''}"><b class="hv" data-d="k4:${ci}"${T(`<b>${n}명</b>${c} · 팀에서 ${X15_ST} 이상`)}>${c}</b>${X15_TM.map((p,k)=>cell(p[5][ci],k,false)).join('')}<span></span>${cell(mv,6,true)}<div class="x15-ct">${ct}</div></div>`}).join('');
  return `<section class="pn" data-p="k4">
   <div class="ph">${si(IC.puz,'i ic')}<h3>팀 빈자리 채우기</h3><div class="r"><span class="lgd"><i style="background:${heat(80)};border-radius:.2em"></i>${X15_ST} 이상 · 맡을 수 있어요</span></div></div>
   <div class="x15-gw">${head}${rows}</div>
  </section>`;
}

/* ── k5 100% 누적 막대 ── */
function X15_k5(){
  const x0=118,W=516,rows=[[X15_NOW,34,'지금',X15_TM],[X15_AFT,128,'합류 뒤',X15_ALL]],H=46;
  const seg=(vals)=>{let c=0;return vals.map(v=>{const s=[x0+c/100*W,v/100*W];c+=v;return s})};
  const S=rows.map(r=>seg(r[0]));
  const rib=X15_TR.map((t,ti)=>{const [a,aw]=S[0][ti],[b,bw]=S[1][ti];return `<path class="x15-rb" style="--d:${ti*80}ms" d="M${a+.8} ${34+H} L${a+aw-.8} ${34+H} L${b+bw-.8} 128 L${b+.8} 128Z" fill="${X15_SC[ti]}" fill-opacity="${ti===0?.18:.08}"/>`}).join('');
  const bars=rows.map((r,ri)=>S[ri].map(([x,w],ti)=>{const v=r[0][ti],y=r[1],lt=ti===4;
    return `<g class="hv" data-d="k5:${ti}"${T(`<b>${X15_p1(v)}%</b>${X15_TR[ti]} · ${r[2]} 팀${ri?` · ${X15_DL[ti]>=0?'+':'−'}${X15_p1(Math.abs(X15_DL[ti]))}%p`:''}`)}>
     <rect class="x15-sg" style="--d:${ri*300+ti*70}ms" x="${x+.8}" y="${y}" width="${w-1.6}" height="${H}" rx="4" fill="${X15_SC[ti]}"/>
     <circle cx="${x+10}" cy="${y+15}" r="3" fill="${X15_TC[ti]}" stroke="#fff" stroke-width=".8"/>
     <text x="${x+17}" y="${y+18.5}" font-size="10.5" font-weight="600" fill="${lt?'#16213a':'#fff'}">${w>100?X15_TR[ti]:X15_TR[ti].split(' · ')[0]}</text>
     <text x="${x+8}" y="${y+37}" font-size="13" font-weight="700" fill="${lt?'#16213a':'#fff'}">${X15_p1(v)}<tspan font-size="9" font-weight="600">%</tspan></text></g>`}).join('')).join('');
  const dl=S[1].map(([x,w],ti)=>{const d=X15_DL[ti],up=d>=0,top=ti===X15_DL.indexOf(Math.max(...X15_DL));
    return top?`<rect x="${x+w/2-30}" y="${128+H+6}" width="60" height="17" rx="8.5" fill="#eef3ff"/><text x="${x+w/2}" y="${128+H+18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1f5eff">+${X15_p1(d)}%p</text>`
      :`<text x="${x+w/2}" y="${128+H+18}" text-anchor="middle" font-size="10" font-weight="600" fill="${up?'#1f5eff':'#5b5bd6'}">${up?'+':'−'}${X15_p1(Math.abs(d))}%p</text>`}).join('');
  const lab=rows.map((r,ri)=>`<text x="0" y="${r[1]+16}" font-size="12.5" font-weight="700" fill="#16213a">${r[2]}</text><text x="0" y="${r[1]+29}" font-size="9" font-weight="500" fill="#858c96">${r[3].length}명 평균</text>
    ${r[3].map((p,k)=>`<g>${X15_ph(8+k*13,r[1]+40,6,p)}</g>`).join('')}`).join('');
  return `<section class="pn wide" data-p="k5">
   <div class="ph">${si(IC.flt,'i ic')}<h3>팀 성향 구성 · 지금과 합류 뒤</h3><div class="r"><span class="flt">사람마다 성향 비율 합 100</span></div></div>
   <div class="x15-bw"><svg class="x15-sv" viewBox="0 0 640 204">${rib}${lab}${bars}${dl}</svg></div>
  </section>`;
}

/* ── 상세 ── */
Object.assign(D,{
 k1:k=>{const me=k==='me',i=me?-1:+k,p=me?X15_ME:X15_TM[i],top=X15_TM[X15_YS[0][0]][0];
  return {t:'합류 뒤 협업 연결',s:me?'윤태오 · 예상 연결 6개':`${p[0]} · ${p[4]} · 윤태오와 예상 연결 ${Math.round(X15_YL[i][0]*100)}`,
  h:pipe(['지난 1년 공동 프로젝트 · 리뷰 기록',['팀원 6명','윤태오가 맡을 과제']],['함께한 횟수를 선 두께로',['윤태오 선은 맡을 과제로 예상']],[`가장 센 예상 연결 ${top}`,X15_YS.slice(1,3).map(([j,v])=>`${X15_TM[j][0]} ${Math.round(v*100)}`)])
   +tbl(['팀원','윤태오와 예상 연결','세기'],X15_YS.map(([j,v])=>[X15_TM[j][0]+X15_sm(X15_YL[j][1]),v*100,Math.round(v*100),j===i]),100)}},
 k2:k=>{const m=k[0]==='m',li=m?-1:+k,p=m?null:X15_ALL[X15_LF[li]],mg=m?X15_MG[+k.slice(1)]:null;
  return {t:'성향으로 묶은 팀',s:m?`${mg[0]==='g'?'두 묶음이 만나요':'묶음'} · 거리 ${X15_f2(mg[3])}`:`${p[0]} · ${p[2]} · ${X15_GN[X15_grp(li)]}`,
  h:pipe(['성향 문항 · 영상 말투',['7명 × 성향 5개 비율']],['가까운 둘부터 차례로 묶어요',['가로 = 성향 거리',`점선 ${X15_f2(X15_CUT)}에서 두 묶음`]],['윤태오는 깊게 파는 묶음',[`오세훈 · 문하은 · 류민재와 ${X15_f2(.46)}`]])
   +tbl(['팀원','윤태오와 가까운 정도','점'],X15_TM.map(q=>[q,X15_cl(q,X15_ME)]).sort((a,b)=>b[1]-a[1]).map(([q,v])=>[q[0]+X15_sm(q[2]),v,v,p===q]),100)}},
 k3:k=>{const [i,j]=k.split('-').map(Number),r=X15_RM[i][j];
  return {t:'팀원끼리 역량 닮음',s:`${X15_ALL[i][0]} ↔ ${X15_ALL[j][0]} · 상관 ${X15_f2(r)}`,
  h:pipe(['팀원 6명 + 윤태오 · 역량 6개',['7명 × 6점수']],['두 사람 점수가 같이 오르내리는 정도',['+1 닮은 모양','−1 반대 모양']],[`윤태오와 가장 닮은 사람 ${X15_TM[X15_MR[0][0]][0]}`,[`가장 다른 사람 ${X15_TM[X15_MR[5][0]][0]}`]])
   +tbl(['팀원','윤태오와 닮은 정도','상관'],X15_MR.map(([q,v])=>[X15_TM[q][0],Math.max(0,v)*100,X15_f2(v),i===6&&q===j]),100)}},
 k4:k=>{if(k[0]==='m'){const p=X15_ALL[+k.slice(1)];return {t:'팀 빈자리 채우기',s:`${p[0]} · ${p[4]} · ${X15_ST} 이상 ${p[5].filter(v=>v>=X15_ST).length}칸`,
   h:pipe(['역검 역량 점수',['역량 6개']],[`${X15_ST} 이상이면 맡을 수 있는 칸`,['칸 색 = 점수']],[`${p[0]}이 맡을 수 있는 칸`,X15_CN.filter((c,ci)=>p[5][ci]>=X15_ST)])
    +tbl(['역량',p[0],'점'],X15_CN.map((c,ci)=>[c,p[5][ci],p[5][ci],X15_GAP.includes(ci)]),100)}}
  const ci=+k,c=X15_CN[ci],n=X15_CV[ci],mv=X15_ME[5][ci];
  return {t:'팀 빈자리 채우기',s:`${c} · ${X15_ST} 이상 ${n}명 → ${n+(mv>=X15_ST?1:0)}명`,
  h:pipe(['팀원 6명 · 윤태오 역량 점수',['역량 6개']],[`${X15_ST} 이상이면 맡을 수 있는 칸`,[`${X15_ST} 이상 0명 = 빈자리`]],[`빈자리 ${X15_GAP.map(g=>X15_CN[g]).join(' · ')}`,X15_GAP.map(g=>X15_CN[g]+(X15_ME[5][g]>=X15_ST?' · 윤태오가 채워요':' · 그대로 비어요'))])
   +tbl(['사람',c,'점'],X15_ALL.map((p,q)=>[p[0]+X15_sm(p[4]),p[5][ci],p[5][ci],q===6]),100)}},
 k5:k=>{const ti=+k,mx=X15_DL.indexOf(Math.max(...X15_DL)),mn=X15_DL.indexOf(Math.min(...X15_DL));
  return {t:'팀 성향 구성',s:`${X15_TR[ti]} · 지금 ${X15_p1(X15_NOW[ti])}% → 합류 뒤 ${X15_p1(X15_AFT[ti])}%`,
  h:pipe(['팀원 6명 + 윤태오 성향 비율',['한 사람 = 성향 5개 합 100']],['사람마다 비율을 평균 내 100%로 쌓기',['합류 뒤는 7명 평균']],[`가장 늘어요 ${X15_TR[mx]} +${X15_p1(X15_DL[mx])}%p`,[`가장 줄어요 ${X15_TR[mn]} −${X15_p1(Math.abs(X15_DL[mn]))}%p`]])
   +tbl(['사람',X15_TR[ti],'%'],X15_ALL.map((p,q)=>[p[0]+X15_sm(p[2]),p[6][ti],p[6][ti]+'%',q===6]),50)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 k1:k=>`<div class="vz x15-vz"><h4>데이터분석팀 · 윤태오가 들어가면<small>점선 = 예상 연결</small></h4>${X15_net(k==='me'?-1:+k,true)}</div>`,
 k2:k=>{const li=k[0]==='m'?null:+k,p=li==null?null:X15_ALL[X15_LF[li]];
  const tr=p&&p!==X15_ME?`<div class="x15-vt">${X15_TR.map((t,ti)=>{const a=p[6][ti],b=X15_ME[6][ti],X=v=>v/60*100;return `<div class="x15-vr"><span>${t}</span><div class="t"><i style="left:${X(Math.min(a,b))}%;width:${X(Math.abs(a-b))}%"></i><b class="a" style="left:${X(a)}%"></b><b class="z" style="left:${X(b)}%"></b></div><small>${p[0]} ${a} · 윤태오 ${b}</small></div>`}).join('')}</div>`:'';
  return `<div class="vz x15-vz"><h4>성향 묶음 트리<small>${p&&p!==X15_ME?`흰 점 ${p[0]} · 파란 점 윤태오`:'점선에서 두 묶음'}</small></h4>${X15_den(li==null?k:li,true)}${tr}</div>`},
 k3:k=>{const [i,j]=k.split('-').map(Number),A=X15_ALL[i],B=X15_ALL[j],X=c=>60+c*96,Y=v=>190-(v-55)/40*170;
  const grid=[60,70,80,90].map(v=>`<line x1="40" x2="${X(5)+30}" y1="${Y(v)}" y2="${Y(v)}" stroke="#eef1f6"/><text x="32" y="${Y(v)+3.5}" text-anchor="end" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const ln=(p,c,dash)=>`<polyline points="${p[5].map((v,ci)=>`${X(ci)},${Y(v)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="1.5" ${dash?'stroke-dasharray="4 3"':''}/>`+p[5].map((v,ci)=>`<circle cx="${X(ci)}" cy="${Y(v)}" r="3.4" fill="${dash?'#fff':c}" stroke="${c}" stroke-width="1.2"/><text x="${X(ci)+7}" y="${Y(v)+(dash?12:-6)}" font-size="10" font-weight="650" fill="${c}">${v}</text>`).join('');
  return `<div class="vz x15-vz"><h4>두 사람 역량 모양<small>${A[0]} 실선 · ${B[0]} 점선 · 상관 ${X15_f2(X15_RM[i][j])}</small></h4><svg viewBox="0 0 600 222">${grid}${ln(B,'#5b5bd6',true)}${ln(A,'#1f5eff',false)}${X15_CN.map((c,ci)=>`<text x="${X(ci)}" y="214" text-anchor="middle" font-size="11" font-weight="650" fill="#50575f">${c}</text>`).join('')}</svg></div>`},
 k4:k=>{const ci=k[0]==='m'?(X15_GAP[0]??0):+k,c=X15_CN[ci],X=v=>40+(v-55)/40*520,av=X15_TM.reduce((a,p)=>a+p[5][ci],0)/6;
  const st={},ord=X15_ALL.map((p,q)=>q).sort((a,b)=>X15_ALL[a][5][ci]-X15_ALL[b][5][ci]);
  const dots=ord.map((q,n)=>{const p=X15_ALL[q],v=p[5][ci],o=(st[v]=(st[v]||0)+1)-1,y=104-o*26,up=n%2;return `<g class="x15-nd">${X15_ph(X(v),y,q===6?12:10,p)}<text x="${X(v)}" y="${up?y-17:y+24}" text-anchor="middle" font-size="10" font-weight="${q===6?750:600}" fill="${q===6?'#1f5eff':'#50575f'}">${p[0]}${q===6?' '+v:''}</text></g>`}).join('');
  return `<div class="vz x15-vz"><h4>${c} · 7명 점수<small>${X15_ST} 이상 = 맡을 수 있는 칸 · 팀 평균 ${X15_p1(av)}</small></h4><svg viewBox="0 0 600 170">
   <rect x="${X(X15_ST)}" y="40" width="${X(95)-X(X15_ST)}" height="104" rx="8" fill="rgba(31,94,255,.05)"/>
   <line x1="${X(X15_ST)}" x2="${X(X15_ST)}" y1="36" y2="146" stroke="#1f5eff" stroke-width="1" stroke-dasharray="3 3"/><text x="${X(X15_ST)+6}" y="50" font-size="10" font-weight="650" fill="#1f5eff">${X15_ST} 이상</text>
   <line x1="${X(av)}" x2="${X(av)}" y1="60" y2="146" stroke="#858c96" stroke-width="1"/><text x="${X(av)}" y="56" text-anchor="middle" font-size="10" font-weight="600" fill="#858c96">팀 평균</text>
   <line x1="40" x2="560" y1="146" y2="146" stroke="#c3cad2"/>${[55,65,75,85,95].map(v=>`<text x="${X(v)}" y="162" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${v}</text>`).join('')}${dots}</svg></div>`},
 k5:k=>{const ti=+k;return `<div class="vz x15-vz"><h4>성향마다 지금 → 합류 뒤<small>흰 점 지금 · 파란 점 합류 뒤</small></h4><div class="x15-vt">${X15_TR.map((t,q)=>{const a=X15_NOW[q],b=X15_AFT[q],X=v=>v/40*100;
   return `<div class="x15-vr ${q===ti?'on':''}"><span>${t}</span><div class="t"><i style="left:${X(Math.min(a,b))}%;width:${X(Math.abs(a-b))}%"></i><b class="a" style="left:${X(a)}%"></b><b class="z" style="left:${X(b)}%"></b></div><small>${X15_p1(a)} → ${X15_p1(b)}%</small></div>`}).join('')}</div></div>`}
});

/* ── 머리 아이콘 글리프 ── */
Object.assign(PIC,{
 k1:'<circle cx="12" cy="12" r="2.6" fill="currentColor"/><circle cx="12" cy="4.5" r="1.8"/><circle cx="18.5" cy="16.5" r="1.8"/><circle cx="5.5" cy="16.5" r="1.8"/><path d="M12 6.3v3.1M16.9 15.6l-2.6-1.9M7.1 15.6l2.6-1.9"/><path d="M13.5 5.5l4.3 9.4M7.3 16.5h9.4" stroke-opacity=".5"/>',
 k2:'<path d="M5 5h4v4H5M5 15h5v4H5M9 7h7v10h-6M16 12h4"/><circle cx="5" cy="9" r="1.5" fill="currentColor"/>',
 k3:'<rect x="4" y="4" width="4.5" height="4.5" rx="1"/><rect x="4" y="10" width="4.5" height="4.5" rx="1"/><rect x="10" y="10" width="4.5" height="4.5" rx="1"/><rect x="4" y="16" width="4.5" height="4.5" rx="1"/><rect x="10" y="16" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="16" y="16" width="4.5" height="4.5" rx="1"/>',
 k4:'<rect x="4" y="4" width="4.5" height="4.5" rx="1"/><rect x="10" y="4" width="4.5" height="4.5" rx="1"/><rect x="16" y="4" width="4.5" height="4.5" rx="1"/><rect x="4" y="10" width="4.5" height="4.5" rx="1"/><rect x="10" y="10" width="4.5" height="4.5" rx="1" stroke-dasharray="1.5 1.5"/><rect x="16" y="10" width="4.5" height="4.5" rx="1" fill="currentColor"/><rect x="4" y="16" width="4.5" height="4.5" rx="1"/><rect x="10" y="16" width="4.5" height="4.5" rx="1"/><rect x="16" y="16" width="4.5" height="4.5" rx="1"/>',
 k5:'<rect x="4" y="5" width="16" height="5" rx="1"/><rect x="4" y="14" width="16" height="5" rx="1"/><path d="M10 5v5M15 5v5M12 14v5M16.5 14v5"/><path d="M10 10l2 4M15 10l1.5 4" stroke-opacity=".5"/><rect x="4" y="14" width="8" height="5" rx="1" fill="currentColor"/>'
});

addIdea({no:'15',id:'s15',name:'들어갈 팀과 맞춰 보기',isNew:true,
  desc:'윤태오가 데이터분석팀 6명에 들어가면 연결 · 묶음 · 닮음 · 빈자리 · 성향 구성이 어떻게 바뀌는지 봐요',
  from:[['협업 네트워크','합류 뒤 협업 연결'],['덴드로그램','성향으로 묶은 팀'],['상관 행렬 히트맵','팀원끼리 역량 닮음'],['빈자리 그리드','팀 빈자리 채우기'],['100% 누적 막대','팀 성향 구성']],
  body:()=>`<div class="stage">${X15_k1()}${X15_k2()}${X15_k3()}${X15_k4()}${X15_k5()}</div>`,
  init:sec=>{
    sec.addEventListener('click',e=>{const b=e.target.closest('.x15-nt button');if(!b)return;
      const pn=b.closest('.pn');$$('button',b.parentElement).forEach(x=>x.classList.toggle('on',x===b));pn.classList.toggle('x15-now',b.dataset.v==='now')});
  }});

/* ── 읽는 법 ── */
Object.assign(window.GUIDE=window.GUIDE||{},{
 k1:{q:'윤태오가 들어가면 팀에서 누구와 이어져요?',r:[['pic','둘레 사진: 데이터분석팀 6명, 가운데: 윤태오'],['line','실선: 지난 1년 함께한 프로젝트. 굵을수록 많아요'],['dash','점선: 윤태오가 맡을 과제로 본 예상 연결. 진할수록 세요']],f:'가장 진한 점선과 이름 아래 숫자',c:'점선은 맡을 과제로 짐작한 연결이에요. 실제 관계를 재지 않았어요.'},
 k2:{q:'성향으로 묶으면 윤태오는 팀의 어느 묶음에 가까워요?',r:[['pic','왼쪽 사진: 팀원 6명과 윤태오'],['line','가지: 오른쪽에서 만날수록 성향이 멀어요'],['dash','세로 점선: 여기서 자르면 두 묶음'],['area','옅은 면: 묶음 하나']],f:'파란 가지가 다른 가지와 만나는 자리',c:'묶음 이름은 자리를 부르는 말이에요. 좋고 나쁨을 뜻하지 않아요.'},
 k3:{q:'팀원끼리, 그리고 윤태오와 역량 모양이 얼마나 닮았어요?',r:[['cell','칸 하나: 두 사람의 역량 6개가 같이 오르내리는 정도'],['area','파란 칸은 닮은 모양, 보라 칸은 반대 모양. 진할수록 뚜렷해요'],['band','테두리 줄: 윤태오 줄']],f:'윤태오 줄에서 가장 진한 파란 칸',c:'점수 높낮이가 아니라 모양을 봐요. 닮았다고 더 잘 맞는다는 뜻은 아니에요.'},
 k4:{q:'팀에 비어 있는 역량을 윤태오가 채워요?',r:[['cell','칸 하나: 한 사람의 역량 점수. 색 칸은 75 이상'],['pic','맨 위 사진: 팀원 6명, 오른쪽 끝: 윤태오'],['area','보라 줄: 75 넘는 팀원이 없는 빈자리, 파란 줄: 윤태오가 채우는 빈자리']],f:'"채워요" "비어요"가 붙은 줄',c:'75는 이 그림의 기준선이에요. 공고 요구 70과 달라요.'},
 k5:{q:'윤태오가 들어가면 팀 성향 구성이 어떻게 바뀌어요?',r:[['bar','막대 한 줄: 팀 성향 비율 평균, 합 100%'],['area','사이 면: 같은 성향이 지금에서 합류 뒤로 옮겨 가는 자리'],['dot','작은 색 점: 성향 이름표(사람 성향 색)']],f:'아래 막대 밑 파란 칩(가장 늘어나는 성향)',c:'한 사람 몫은 7분의 1이라 변화가 작게 보여요. 색 진하기에 점수 뜻은 없어요.'}
});

/* ── 데이터 해석 (GUIDE.t / GUIDE.n) ── */
Object.entries({
 k1:{t:['윤태오는 <b>오세훈</b>과 가장 세게 이어질 것으로 봐요(<b>85</b>).','같은 분석 과제를 나눠 맡기 때문이에요. 다음은 문하은 70, 류민재 60이에요.','이정민 35, 강다은 30과는 일로 만날 자리가 적어요.'],n:'2차에서 오세훈이 함께 일할 장면을 짚어 물어봐요.'},
 k2:{t:['성향으로 묶으면 윤태오는 <b>깊게 파는 묶음</b>(오세훈·문하은·류민재)에 붙어요.','다만 이 셋끼리보다 늦은 거리 <b>.46</b>에서 만나요. 셋과 닮았지만 결이 조금 달라요.','성향이 가장 가까운 팀원은 문하은(65)이에요.'],n:'깊게 파는 세 사람과 다른 점(창의·탐색 성향)을 리더와 함께 짚어 봐요.'},
 k3:{t:['역량 모양이 윤태오와 가장 닮은 팀원은 <b>오세훈(.48)</b>이에요.','류민재 .41, 문하은 .37도 비슷한 모양이에요. 분석력이 높고 소통이 낮은 쪽이에요.','강다은(<b>−.59</b>)은 반대 모양이에요. 윤태오가 낮은 협업이 강다은은 높아요.'],n:'협업이 필요한 일은 강다은과 짝을 지으면 어떨지 리더와 이야기해 봐요.'},
 k4:{t:['팀에서 75를 넘는 사람이 없는 역량은 <b>문제해결</b>과 <b>적응</b>이에요.','윤태오는 문제해결 <b>76</b>으로 이 빈자리 하나를 채워요.','적응은 72라 여전히 비어요. 분석력은 이미 5명이 75를 넘어요.'],n:'2차에서 바뀐 환경에 맞춰 일한 경험을 물어봐요.'},
 k5:{t:['윤태오가 들어가면 팀의 창의·탐색 비율이 <b>11.2% → 15.0%</b>로 가장 많이 늘어요(+3.8%p).','팀에서 가장 큰 정직·꼼꼼은 32.0%에서 30.6%로 조금 줄어요.','나머지 성향은 1%p 안팎으로만 움직여요.'],n:'새 문제를 먼저 붙잡는 역할을 팀에서 원하는지 리더에게 물어봐요.'}
}).forEach(([k,v])=>Object.assign(GUIDE[k],v));
