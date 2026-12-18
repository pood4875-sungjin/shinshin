// ───── 깊이 보기: 원자료 → 가공 → 결과, 그리고 직접 만져 보는 상세 ─────
const COMPD={
 분석력:{subs:[['정보처리',86,72],['계획능력',80,70],['메타인지',79,71]],src:[84,79],w:62,plus:3,minus:1,ev:[['04:12','수치가 튀면 수집부터 다시 봐요','가점'],['12:30','원인을 세 갈래로 나눠 봤어요','가점'],['15:05','가설 없이 데이터부터 봤어요','감점']]},
 문제해결:{subs:[['원인 찾기',82,70],['대안 만들기',66,69],['실행 검증',79,71]],src:[78,73],w:60,plus:2,minus:1,ev:[['12:30','원인을 세 갈래로 나눠 봤어요','가점'],['13:40','대안은 하나만 냈어요','감점']]},
 소통:{subs:[['쉽게 말하기',81,68],['듣기',70,70],['설득',68,66]],src:[70,75],w:45,plus:2,minus:0,ev:[['09:20','숫자를 비유로 바꿔 설명해요','가점']]},
 협업:{subs:[['공유',61,70],['조율',59,69],['도움 요청',72,70]],src:[68,59],w:55,plus:1,minus:2,ev:[['07:42','쿼리는 분석팀에 요청했어요','감점'],['10:55','결론은 제가 냈어요','감점']]},
 실행력:{subs:[['계획 지키기',76,69],['마무리',73,68],['속도',64,67]],src:[73,67],w:65,plus:2,minus:1,ev:[['06:10','매주 지표를 다시 확인했어요','가점']]},
};
const PASTAVG=[80,77,74,72,73];
let DS={};
const st2=(n,lab,b,cs)=>`<div class="st2"><small><i>${n}</i>${lab}</small><b>${b}</b><div class="cs">${cs.map(c=>`<span>${c}</span>`).join('')}</div></div>`;
const pipe=(a,b,c)=>`<div class="pipe">${st2(1,'원자료',a[0],a[1])}<i class="ar"></i>${st2(2,'가공',b[0],b[1])}<i class="ar"></i>${st2(3,'결과',c[0],c[1])}</div>`;
const gbar=(n,v,avg,c='#2468F2')=>`<div class="gb hv" style="--c:${c}"${T(`<b>${v}</b>${n} · 평균 ${avg}`)}><div class="gb-top"><b>${n}</b><span class="gb-n" style="font-size:1.5rem">${v}</span></div><div class="gb-tk"><i class="gb-fill grow-x" style="width:${v}%"></i><i class="gb-rq" style="left:${avg}%"></i></div><div class="gb-bt" style="margin-top:.6rem"><span>평균보다 ${v-avg>=0?'+':''}${v-avg}</span></div></div>`;
function beeHTML(set,req){ const X=v=>((v-35)/60*100).toFixed(1); const cnt={};
 const dots=set.p.map(v=>{ const b=Math.round(v/2.2); cnt[b]=(cnt[b]||0)+1; return `<i class="d ${v>=req?'up':''}" data-v="${v}" style="left:${X(v)}%;bottom:calc(1.25rem + ${(cnt[b]-1)*.7}rem)"${T(`<b>${v}</b><i>${set.who}</i>`)}></i>`; }).join('');
 return `<div class="bee big" id="bee"><div class="ax">${[40,55,70,85].map(v=>`<em style="left:${X(v)}%">${v}</em>`).join('')}</div><div class="rqv drag" id="rqv" style="left:${X(req)}%"><em>요구 ${req} ⇆</em></div>${dots}<i class="me" style="left:${X(82)}%;bottom:1.25rem"></i><span class="tag" style="left:${X(82)}%;bottom:4rem">윤태오 · ${set.pos}</span></div>`; }
const mmss=m=>{ const s=Math.round(m*60); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); };
const ANS=['데이터 분석 6년 차예요. 지금은 모빌리티 수요를 봐요.','도메인을 넓히고 싶어서 지원했어요.','수치가 이상하면 <mark>수집 과정부터 거꾸로 따라가요.</mark> 대시보드 숫자는 마지막에 봐요.','실험은 제가 설계했고, <mark class="x">쿼리는 분석팀에 요청해서 받았어요.</mark>','원인을 <mark>세 갈래로 나눠서</mark> 하나씩 지워 갔어요. 결론은 제가 냈어요.','궁금한 건 팀의 데이터 구조예요.'];

const D={
 comp(){ const k=DS.k||0, x=COMP[k], d=COMPD[x[0]]; if(DS.w==null) DS.w=d.w; const base=DS.base||0, bv=[REQ,x[2],PASTAVG[k]][base], bl=['요구 수준','지원자 평균','지난 합격자 평균'][base];
  return pipe(['역검 문항 214개 · 영상 답변 6개',['인지 게임 3종','성향 문항','면접 18분']],['규준 대비 점수로 바꾸고 기준과 비교',['역검 · 영상 반영 비율','같은 공고 평균']],['역량 5개 · 우수 1 보통 3 미흡 1',['요구 수준 70']])
  +`<div class="ctabs">${COMP.map((c,i)=>`<button data-dk="${i}" class="${i===k?'on':''}" style="--c:${CC[c[3]]}"><span>${c[0]}</span><em>${c[1]}</em><i class="mb"><i style="width:${c[1]}%"></i></i></button>`).join('')}</div>
  <div class="dg"><div class="dc2 s5"><h5>${x[0]} <span class="st ${ST(x[3])}">${x[3]}</span></h5><div class="bring"><div class="srw" id="cRing">${sring(x[1],{c1:CL[x[3]],c2:CC[x[3]],rq:bv,sw:11})}<div class="c"><b id="cNum">${x[1]}</b><small>/ 100</small></div></div>
   <div class="kv"><div class="gseg2" style="flex-direction:column;border-radius:1rem">${['요구 수준','지원자 평균','지난 합격자'].map((b,i)=>`<button data-base="${i}" class="${i===base?'on':''}">${b}</button>`).join('')}</div><div class="df"><b id="cDf">${x[1]-bv>=0?'+':''}${x[1]-bv}</b><span>${bl}(${bv})과 차이</span></div></div></div></div>
  <div class="dc2 s7"><h5>반영 비율 가정해 보기 <span class="ref">저장 안 돼요 · 실제 점수는 그대로</span></h5><div class="wbar"><div class="wa" id="wA" style="flex:${DS.w}">역검 ${d.src[0]} · ${DS.w}%</div><div class="wb" id="wB" style="flex:${100-DS.w}">영상 ${d.src[1]} · ${100-DS.w}%</div></div><input type="range" class="rng" id="wR" min="10" max="90" value="${DS.w}"><div class="wres"><div>가정한 점수<b id="wS">${x[1]}</b></div><div>실제 점수<b>${x[1]}</b></div><div>차이<b id="wD">0</b></div></div></div>
  <div class="dc2 s6"><h5>하위 요소 <span>▲ 평균</span></h5><div class="gbs" style="grid-template-columns:1fr;gap:.9rem">${d.subs.map(s=>gbar(s[0],s[1],s[2],CC[x[3]])).join('')}</div></div>
  <div class="dc2 s6"><h5>근거 장면 <span>가점 ${d.plus} · 감점 ${d.minus}</span></h5><div class="mp" id="mp"><img src="img/c1.jpg" alt=""><div class="sub" id="mpS">장면을 골라 보세요</div><i class="pb"></i></div><div class="evl">${d.ev.map((e,i)=>`<div class="hv" data-ev="${i}"><time>${e[0]}</time><span>${e[1]}</span><em class="${e[2]==='감점'?'m':''}">${e[2]}</em></div>`).join('')}</div></div></div>`; },
 dist(){ const g=GRPS[DS.g||0], req=DS.req||REQ, up=g.p.filter(v=>v>=req).length;
  return pipe(['비교 집단별 종합 점수',['이번 공고 48명','같은 직군 120명','지난 합격자 21명']],['한 집단 안에서 위치를 다시 계산',['요구 수준 선','평균']],[`${g.n} 안에서 ${g.pos}`,['종합 82점']])
  +`<div class="dc2"><h5><span class="gseg2">${GRPS.map((x,i)=>`<button data-dg="${i}" class="${x===g?'on':''}">${x.n} ${x.c}명</button>`).join('')}</span><span>요구 수준 선을 끌어 보세요</span></h5><div id="beeBox">${beeHTML(g,req)}</div></div>
  <div class="stat3"><div>집단 평균<b>${g.avg}</b></div><div>요구 수준을 넘은 사람<b id="upN">${up}<small> / ${g.c}</small></b></div><div>윤태오와 요구 수준 차이<b id="myD">${82-req>=0?'+':''}${82-req}</b></div></div>`; },
 sure(){ const rows=[['확실한 것','수치가 튀면 수집 과정부터 따라가요',['y','y','y','n']],['확실한 것','원인을 여러 갈래로 나눠 봐요',['y','n','y','n']],['확인할 것','실험 분석을 직접 주도했다',['n','n','x','y']],['확인할 것','팀 의견을 받아 결론을 바꾼다',['n','y','n','n']]];
  return pipe(['역검 응답 · 영상 답변 2회 · 이력서',['문장 64개']],['같은 행동이 몇 곳에서 나왔는지 세기',['서로 어긋나면 표시']],['확실한 것 2 · 확인할 것 2',['여러 곳 = 확실']])
  +`<div class="dc2"><h5>행동이 나온 곳 <span>칸을 누르면 원문이 나와요</span></h5><div class="mx"><div></div>${SRC.map(h=>`<div class="hd2">${h}</div>`).join('')}${rows.map((r,ri)=>`<div class="lab"><small>${r[0]}</small>${r[1]}</div>${r[2].map((c,i)=>`<div class="cell hv" data-c="${ri}-${i}"${T(c==='y'?`<b>나옴</b><i>${SRC[i]}</i>`:c==='x'?`<b>어긋남</b><i>${SRC[i]}</i>`:`<i>${SRC[i]}에선 안 나왔어요</i>`)}><i class="cup ${c}"></i></div>`).join('')}`).join('')}</div><div id="qt"></div></div>`; },
 say(){ const P=[['실험 분석을 주도했어요','쿼리는 분석팀에 요청했어요',28,'이력서','면접 07:42'],['지표를 직접 설계해요','전환율 정의를 직접 바꿨어요',91,'자기소개','면접 04:12'],['팀 리드 2년','회의를 이끈 장면이 있어요',76,'이력서','면접 13:10'],['협업을 즐겨요','결론은 제가 냈어요',41,'자기소개','면접 10:55']];
  return pipe(['이력서 · 자기소개 문장 12개',['면접 답변 18분']],['같은 주제끼리 짝짓고 일치도 재기',['60% 아래 = 어긋남']],['4쌍 중 2쌍 어긋남',[]])
  +`<div class="dc2"><h5>말과 행동 일치도</h5><div class="say2">${P.map(p=>`<div class="sp2 hv ${p[2]<60?'x':''}"${T(`일치도 <b>${p[2]}%</b>`)}><div class="bb"><small>${p[3]}</small>${p[0]}</div><div class="lk"><i></i><b>${p[2]}%</b><i></i></div><div class="bb r"><small>${p[4]}</small>${p[1]}</div></div>`).join('')}</div></div>`; },
 pred(){ const G=[['성과',84,68,[['적극성',88,70],['전략성',86,68],['긍정성',79,69],['성실성',82,71]]],['관계',62,66,[['사회성',58,66],['정체성',70,67],['관계성',59,65]]],['적응',77,71,[['객관성',83,70],['과활성 낮음',72,69],['비활성 낮음',76,72]]]]; const k=DS.k||0, g=G[k];
  return pipe(['역량 점수 24개',['성향 문항 96개']],['예측 모델 3개로 묶기',['성과 · 관계 · 적응','전형 평균 비교']],['성과 84 · 관계 62 · 적응 77',['예측 · 확정 아님']])
  +`<div class="dg"><div class="dc2"><h5>예측 지수 <span>게이지를 누르면 무엇으로 계산했는지 보여요</span></h5><div class="ggs">${G.map((x,i)=>`<div class="ggi hv ${i===k?'on':''}" data-pk="${i}">${gauge(x[1],x[0],x[2])}</div>`).join('')}</div></div>
  <div class="dc2"><h5>${g[0]} 예측을 만든 요소 <b>${g[1]}</b></h5><div class="gbs">${g[3].map(s=>gbar(s[0],s[1],s[2])).join('')}</div></div></div>`; },
 trait(){ const S=[['창의 · 탐색','#8b5cf6',78],['긍정 · 추진','#3b82f6',54],['정직 · 꼼꼼','#22c55e',61],['차분 · 조율','#eab308',37],['강렬 · 주도','#f97316',42]];
  return pipe(['성향 문항 96개',['응답 시간','일관성']],['다섯 성향 색과 가까운 정도 계산',['가장 가까운 색 = 내 색']],['창의 · 탐색',['낯선 문제를 즐기는 탐색가']])
  +`<div class="dg"><div class="dc2 s7"><h5>성향 색과 가까운 정도</h5><div class="spec">${S.map((x,i)=>`<div class="hv ${i?'':'me'}" style="color:${x[1]}"${T(`<b>${x[2]}</b>${x[0]}`)}><span style="color:var(--ink)">${x[0]}</span><div class="tk"><i class="grow-x" style="width:${x[2]}%;background:${x[1]}"></i></div><b style="color:var(--ink)">${x[2]}</b></div>`).join('')}</div></div>
  <div class="dc2 s5"><h5>자주 나온 말</h5>${R.trait().split('<div class="kws">')[1].split('</div></div>')[0].replace(/^/,'<div class="kws">')}</div></div></div>`; },
 clips(){ const X=m=>m/18*100;
  return pipe(['면접 영상 18분',['질문 6개','음성']],['받아쓰기 → 판단 근거 문장 찾기',['확실한 것 · 확인할 것과 연결']],['근거 장면 3곳',['그 위치로 바로 가기']])
  +`<div class="dc2 navy player"><h5>면접 18분 <span>끌거나 눌러서 넘겨 보세요</span></h5><div class="stage" id="stg">${[1,2,3].map(l=>`<i class="gl" style="bottom:${l*24+6}%"></i>`).join('')}${QS.map((q,i)=>`<div class="seg" data-q="${i}" style="left:${X(q[1])}%;width:calc(${X(q[2]-q[1])}% - 3px);bottom:${q[3]*24+4}%"></div>`).join('')}${EVS.map((e,k)=>`<div class="spk hv ${e[3]?'b':'a'}" data-e="${k}" style="left:${X(e[1])}%"${T(`<b>${e[0]}</b><i>${e[2]}</i>`)}><i></i></div>`).join('')}<div class="ph" id="ph"><em>00:00</em></div></div><div class="nax"><span>00:00</span><span>06:00</span><span>12:00</span><span>18:00</span></div>
  <div class="pctl"><button id="play" aria-label="재생"><svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg></button><span class="nq" id="nq"></span></div></div>
  <div class="dc2" style="margin-top:.875rem"><h5>답변 원문</h5><div class="tr">${QS.map((q,i)=>`<div class="hv" data-tq="${i}"><time>${mmss(q[1])}</time><div><small>Q${i+1} · ${q[0]}</small><p>${ANS[i]}</p></div></div>`).join('')}</div></div>`; },
 qs(){ const Q=[['약점 보완','#e5484d','혼자 결론을 냈다가 팀과 부딪힌 적이 있나요?','그때 의견을 바꾼 적이 있나요?',['상대 의견을 받아 바꾼 경험','남 탓']],['이력서 검증','#f59e0b','실험 분석에서 직접 맡은 범위는 어디까지였나요?','쿼리를 직접 짠 적은요?',['범위를 구체적으로','말이 흐려짐']],['강점 검증','#2468F2','가장 오래 붙잡은 데이터 문제는 무엇이었나요?','원인을 어떻게 좁혔나요?',['단계가 분명','결과만 말함']],['추가 확인','#6b727b','분석팀과 일을 나누는 기준이 있나요?','',['기준이 있음','상황마다 다름']],['강점 검증','#2468F2','숫자를 모르는 사람에게 설명한 경험은?','',['비유를 씀','용어 나열']],['약점 보완','#e5484d','대안을 여러 개 비교한 경험이 있나요?','',['비교 기준 제시','하나만 고집']],['이력서 검증','#f59e0b','팀 리드 2년 동안 몇 명과 일했나요?','',['구체적 숫자','모호함']]];
  return pipe(['확인할 것 · 약점 · 이력서 어긋남',['역량 미흡 1','어긋남 2']],['질문 유형 4가지로 만들기',['강점 검증','약점 보완','이력서 검증','추가 확인']],['추천 질문 7개',['담으면 면접 화면으로']])
  +`<div class="q7">${Q.map((q,i)=>`<div class="qc"><div class="ty"><i style="background:${q[1]}"></i>Q${i+1} · ${q[0]}</div><p>${q[2]}</p>${q[3]?`<div class="fu">${q[3]}</div>`:''}<div class="sig"><span class="g">${q[4][0]}</span><span class="b">${q[4][1]}</span></div><button data-q>담기</button></div>`).join('')}</div>`; },
 res(){ const L=[['통계 자격증','자격증 사본','자격 번호 조회와 일치',1,'서류 확인'],['가상모빌리티 6년 2개월','경력 증명서','입사 · 퇴사일 일치',1,'경력 확인'],['실험 분석 주도','이력서: A/B 실험 분석 주도','면접 07:42: 쿼리는 분석팀에 요청',0,'면접에서 확인']];
  return pipe(['이력서 항목 3개',['자격','경력','역할']],['증빙 · 면접 답과 대조',['맞음 · 어긋남']],['확인 2 · 확인 필요 1',[]])
  +`<div class="dc2"><h5>항목별 대조 <span>눌러서 펼쳐요</span></h5>${L.map((l,i)=>`<div class="rx ${l[3]?'':'n'} ${i===2?'open':''}"><div class="hd3"><i>${l[3]?'✓':'!'}</i><b>${l[0]}</b><span>${l[4]}</span>${si('<path d="M9 6l6 6-6 6"/>')}</div><div class="bd2"><div><div class="cmp"><div><small>적힌 것</small>${l[1]}</div><div><small>대조한 것</small>${l[2]}</div></div></div></div></div>`).join('')}</div>`; },
 out(){ const O=[['시선 안정',81,70],['표정 변화',66,64],['말 속도',72,68],['목소리 크기',75,70],['머뭇거림 적음',69,66],['자세',84,72]];
  return pipe(['면접 영상 프레임 · 음성',['18분']],['표정 · 시선 · 말 지표 6개',['평균과 비교']],['참고 점수 3개',['점수에 넣지 않아요']])
  +`<div class="dc2"><h5>세부 지표 <span>▲ 평균</span></h5><div class="gbs">${O.map(o=>gbar(o[0],o[1],o[2],'#7b8aa3')).join('')}</div></div>`; },
 team(){ const mode2=DS.tm||'닮음'; const M=[...TEAM].map((m,i)=>[...m,i]).sort((a,b)=>mode2==='닮음'?b[2]-a[2]:a[2]-b[2]);
  return pipe(['팀원 6명 성향 · 역량',['데이터팀']],['지원자와 거리 계산',['가까우면 닮음','빈 곳을 채우면 보완']],['닮음 58% · 보완 81%',['예측']])
  +`<div class="dg"><div class="dc2 s5"><h5>팀 안에서 자리</h5>${R.team().split(cap('우리 팀과 궁합','비어 있던 분석 자리를 채워요 · 예측'))[0]}</div>
  <div class="dc2 s7"><h5><span class="gseg2">${['닮음','보완'].map(b=>`<button data-tm="${b}" class="${b===mode2?'on':''}">${b} 순</button>`).join('')}</span><span>줄에 올리면 판에서 찾아줘요</span></h5><div class="tm2" id="tm2">${M.map(m=>`<div class="hv" data-m="${m[6]}" data-id="${m[0]}"><i class="av2" style="background:radial-gradient(circle at 35% 30%,#fff,${m[1]} 70%)"></i><span>${m[0]}</span><div class="tk"><i style="width:${mode2==='닮음'?m[2]:100-m[2]}%"></i></div><b style="text-align:right">${mode2==='닮음'?m[2]:100-m[2]}%</b><em>${m[3]}</em></div>`).join('')}</div></div></div>`; },
 val(){ const V=[['일을 고를 때 가장 중요한 것',[['성장 기회',31,1],['좋은 동료',24],['워라밸',22],['보상',23]]],['동료에게 바라는 것',[['솔직한 피드백',38,1],['배려',27],['빠른 응답',35]]],['일로 얻고 싶은 것',[['전문성',44,1],['인정',21],['안정',35]]]];
  return pipe(['가치관 문항 3개',['선택형']],['이 공고 지원자 선택과 비교',['같은 답 비율']],['1순위 성장 기회',['지원자 31%와 같아요']])
  +`<div class="dc2"><div class="vq">${V.map(v=>`<div><h6>${v[0]}</h6>${v[1].map(o=>`<div class="vo ${o[2]?'me hv':''}"${o[2]?T('<b>윤태오의 선택</b>'):''}><span>${o[0]}</span><div class="tk"><i class="grow-x" style="width:${o[1]*2}%"></i></div><b>${o[1]}%</b></div>`).join('')}</div>`).join('')}</div></div>`; },
};

// 상세별 연결
const DB={
 comp(b){ const k=DS.k||0, x=COMP[k], d=COMPD[x[0]];
  const rng=b.querySelector('#wR'); rng.oninput=()=>{ DS.w=+rng.value; const s=Math.round(d.src[0]*DS.w/100+d.src[1]*(1-DS.w/100)), df=s-x[1];
   b.querySelector('#wA').style.flex=DS.w; b.querySelector('#wB').style.flex=100-DS.w; b.querySelector('#wA').textContent=`역검 ${d.src[0]} · ${DS.w}%`; b.querySelector('#wB').textContent=`영상 ${d.src[1]} · ${100-DS.w}%`;
   b.querySelector('#wS').textContent=s; b.querySelector('#wD').textContent=(df>0?'+':'')+df; b.querySelector('#cNum').textContent=s;
   b.querySelectorAll('#cRing .arc,#cRing .arc-b').forEach(c=>{ c.style.animation='none'; c.setAttribute('stroke-dasharray',`${s} 100`); }); };
  b.querySelectorAll('[data-ev]').forEach(e=>e.onclick=()=>{ const v=d.ev[+e.dataset.ev], mp=b.querySelector('#mp'); b.querySelectorAll('[data-ev]').forEach(z=>z.classList.toggle('on',z===e));
   b.querySelector('#mpS').innerHTML=`<time>${v[0]}</time>${v[1]}`; mp.classList.remove('play'); void mp.offsetWidth; mp.classList.add('play'); }); },
 dist(b){ const g=GRPS[DS.g||0], rq=b.querySelector('#rqv'), bee=b.querySelector('#bee');
  rq.onpointerdown=e=>{ e.preventDefault(); const mv=ev=>{ const r=bee.getBoundingClientRect(); let v=Math.round(35+(ev.clientX-r.left)/r.width*60); v=Math.max(45,Math.min(90,v)); DS.req=v;
    rq.style.left=((v-35)/60*100)+'%'; rq.querySelector('em').textContent=`요구 ${v} ⇆`; let up=0; bee.querySelectorAll('.d').forEach(d=>{ const o=+d.dataset.v>=v; d.classList.toggle('up',o); if(o) up++; });
    b.querySelector('#upN').innerHTML=`${up}<small> / ${g.c}</small>`; const md=82-v; const m=b.querySelector('#myD'); m.textContent=(md>=0?'+':'')+md; m.style.color=md<0?'#e5484d':''; };
   addEventListener('pointermove',mv); addEventListener('pointerup',()=>removeEventListener('pointermove',mv),{once:true}); }; },
 sure(b){ const Q={'0-0':['역검 · 행동 문항','“숫자가 맞지 않으면 원자료부터 확인한다”에 매우 그렇다'],'0-1':['1차 영상 02:10','“지표가 튀면 로그 수집부터 봐요.”'],'0-2':['2차 영상 04:12','“수치가 이상하면 수집 과정부터 거꾸로 따라가요.”'],'1-0':['역검 · 문제해결 과제','원인 후보를 3개 이상 적어 냈어요'],'1-2':['2차 영상 12:30','“원인을 세 갈래로 나눠서 하나씩 지워 갔어요.”'],'2-2':['2차 영상 07:42 · 어긋남','“쿼리는 분석팀에 요청해서 받았어요.”'],'2-3':['이력서','“A/B 실험 분석 주도”'],'3-1':['1차 영상 08:30','“동료 피드백을 듣고 지표를 바꾼 적 있어요.”']};
  b.querySelectorAll('.cell').forEach(c=>c.onclick=()=>{ b.querySelectorAll('.cell').forEach(z=>z.classList.toggle('on',z===c)); const q=Q[c.dataset.c]; const [ri,ci]=c.dataset.c.split('-');
   b.querySelector('#qt').innerHTML=q?`<div class="quote"><time>${SRC[ci]}</time><div><small>${q[0]}</small><p>${q[1]}</p></div></div>`:`<div class="quote"><time>${SRC[ci]}</time><div><small>안 나왔어요</small><p>${SRC[ci]}에서는 이 행동이 보이지 않았어요.</p></div></div>`; }); },
 pred(b){ b.querySelectorAll('[data-pk]').forEach(e=>e.onclick=()=>{ DS.k=+e.dataset.pk; redraw(); }); },
 clips(b){ const stg=b.querySelector('#stg'), ph=b.querySelector('#ph'); let t=DS.t||0, timer=null;
  const set=v=>{ t=Math.max(0,Math.min(18,v)); DS.t=t; ph.style.left=(t/18*100)+'%'; ph.querySelector('em').textContent=mmss(t); const qi=QS.findIndex(q=>t>=q[1]&&t<q[2]); const i=qi<0?5:qi;
   b.querySelectorAll('.seg').forEach(s=>s.classList.toggle('on',+s.dataset.q===i)); b.querySelectorAll('[data-tq]').forEach(r=>{ const on=+r.dataset.tq===i; if(on&&!r.classList.contains('on')&&timer) r.scrollIntoView({block:'nearest',behavior:'smooth'}); r.classList.toggle('on',on); });
   const ev=EVS.find(e=>Math.abs(e[1]-t)<.35); b.querySelectorAll('.spk').forEach(s=>s.classList.toggle('lit',ev&&+s.dataset.e===EVS.indexOf(ev)));
   b.querySelector('#nq').innerHTML=`<b>Q${i+1} · ${QS[i][0]}</b>${ev?ev[2]:''}`; };
  const stop=()=>{ clearInterval(timer); timer=null; b.querySelector('#play').innerHTML='<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'; };
  b.querySelector('#play').onclick=()=>{ if(timer){ stop(); return; } if(t>=18) t=0; b.querySelector('#play').innerHTML='<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>'; timer=setInterval(()=>{ set(t+.06); if(t>=18) stop(); },30); };
  stg.onpointerdown=e=>{ stop(); const sp=e.target.closest('.spk'); if(sp){ set(EVS[+sp.dataset.e][1]); return; } const r=stg.getBoundingClientRect(); const mv=ev=>set((ev.clientX-r.left)/r.width*18); mv(e); addEventListener('pointermove',mv); addEventListener('pointerup',()=>removeEventListener('pointermove',mv),{once:true}); };
  b.querySelectorAll('[data-tq]').forEach(r=>r.onclick=()=>{ stop(); set(QS[+r.dataset.tq][1]+.05); });
  DS.stop=stop; set(t); },
 res(b){ b.querySelectorAll('.rx .hd3').forEach(h=>h.onclick=()=>h.parentElement.classList.toggle('open')); },
 team(b){ b.querySelectorAll('[data-tm]').forEach(t=>t.onclick=()=>{ const m={}; b.querySelectorAll('#tm2 .hv').forEach(r=>m[r.dataset.id]=r.getBoundingClientRect().top); DS.tm=t.dataset.tm; redraw();
   deep.querySelectorAll('#tm2 .hv').forEach(r=>{ const d=m[r.dataset.id]-r.getBoundingClientRect().top; if(!d) return; r.style.transition='none'; r.style.transform=`translateY(${d}px)`; r.offsetWidth; r.style.transition='transform .5s cubic-bezier(.2,.8,.2,1)'; r.style.transform=''; }); });
  b.querySelectorAll('#tm2 .hv').forEach(r=>{ r.onpointerenter=()=>b.querySelectorAll('.iso .dt').forEach(d=>d.classList.toggle('lit',d.dataset.m===r.dataset.m)); r.onpointerleave=()=>b.querySelectorAll('.iso .dt').forEach(d=>d.classList.remove('lit')); }); },
};

const deep=document.getElementById('deep'); let dcur=null, bagN=0;
function deepHTML(id){ const ids=lay.map(x=>x.id), i=ids.indexOf(id), pv2=ids[i-1], nx=ids[i+1];
 return `<div class="dp-top"><button class="bk" id="dBack">${si('<path d="M15 6l-6 6 6 6"/>')}결과표</button><div><small>윤태오 · 깊이 보기</small><h3>${W[id].n}</h3></div><div class="nv">${pv2?`<button data-dn="${pv2}">‹ ${W[pv2].n}</button>`:''}${nx?`<button data-dn="${nx}">${W[nx].n} ›</button>`:''}<span class="bag" id="bag">담은 질문 <b>${bagN}</b></span></div></div><div class="dp-body">${D[id]()}</div>`; }
function bindDeep(){ const b=deep.querySelector('.dp-body'); if(DB[dcur]) DB[dcur](b); }
function goDeep(id,f){ if(DS.stop) DS.stop(); DS={}; if(f!=null){ if(id==='clips') DS.t=EVS[f][1]; else DS.k=f; } dcur=id; deep.innerHTML=deepHTML(id); bindDeep(); }
function openDeep(id,el,f){ showTip(null); goDeep(id,f);
 const sr=document.getElementById('sheet').getBoundingClientRect(), r=el.getBoundingClientRect();
 deep.classList.remove('full'); deep.style.transition='none';
 deep.style.setProperty('--ct',Math.max(0,r.top-sr.top)+'px'); deep.style.setProperty('--cl',(r.left-sr.left)+'px'); deep.style.setProperty('--cr',(sr.right-r.right)+'px'); deep.style.setProperty('--cb',Math.max(0,sr.bottom-r.bottom)+'px');
 deep.classList.add('on'); deep.offsetWidth; deep.style.transition=''; deep.classList.add('full'); }
function closeDeep(){ if(DS.stop) DS.stop(); const el=wl.querySelector(`[data-w="${dcur}"]`); showTip(null);
 if(el){ const sr=document.getElementById('sheet').getBoundingClientRect(), r=el.getBoundingClientRect();
  deep.style.setProperty('--ct',Math.max(0,r.top-sr.top)+'px'); deep.style.setProperty('--cl',(r.left-sr.left)+'px'); deep.style.setProperty('--cr',(sr.right-r.right)+'px'); deep.style.setProperty('--cb',Math.max(0,sr.bottom-r.bottom)+'px'); }
 deep.classList.remove('full'); setTimeout(()=>{ deep.classList.remove('on'); dcur=null; },600); }
function redraw(){ const b=deep.querySelector('.dp-body'), y=b.scrollTop; b.innerHTML=D[dcur](); b.scrollTop=y; bindDeep(); }
deep.addEventListener('click',e=>{ if(e.target.closest('#dBack')){ closeDeep(); return; }
 const n=e.target.closest('[data-dn]'); if(n){ goDeep(n.dataset.dn); return; }
 const t=e.target.closest('[data-dk]'); if(t){ DS.k=+t.dataset.dk; DS.w=null; redraw(); return; }
 const bs=e.target.closest('[data-base]'); if(bs){ DS.base=+bs.dataset.base; const k=DS.k||0, x=COMP[k], bv=[REQ,x[2],PASTAVG[k]][DS.base];
  deep.querySelectorAll('[data-base]').forEach(z=>z.classList.toggle('on',z===bs)); const m=deep.querySelector('#cRing .rqm'); if(m) m.setAttribute('stroke-dashoffset',-bv);
  deep.querySelector('#cDf').textContent=(x[1]-bv>=0?'+':'')+(x[1]-bv); deep.querySelector('.df span').textContent=`${['요구 수준','지원자 평균','지난 합격자 평균'][DS.base]}(${bv})과 차이`; return; }
 const g=e.target.closest('[data-dg]'); if(g){ const old=[...deep.querySelectorAll('#bee .d')].map(d=>[d.style.left,d.style.bottom]); DS.g=+g.dataset.dg; redraw();
  const nd=[...deep.querySelectorAll('#bee .d')]; nd.forEach((d,i)=>{ const o=old[i]; const L=d.style.left, B=d.style.bottom; d.style.transition='none'; if(o){ d.style.left=o[0]; d.style.bottom=o[1]; } else d.style.opacity=0; d.offsetWidth; d.style.transition=''; d.style.left=L; d.style.bottom=B; d.style.opacity=''; }); return; }
 const q=e.target.closest('[data-q]'); if(q){ const on=!q.classList.contains('on'); q.classList.toggle('on',on); q.textContent=on?'담았어요':'담기'; bagN+=on?1:-1; const bag=deep.querySelector('#bag');
  if(on){ const a=q.getBoundingClientRect(), z=bag.getBoundingClientRect(), f=document.createElement('i'); f.className='fly'; f.style.left=a.left+a.width/2+'px'; f.style.top=a.top+'px'; document.body.appendChild(f);
   requestAnimationFrame(()=>requestAnimationFrame(()=>{ f.style.left=z.left+z.width-16+'px'; f.style.top=z.top+10+'px'; f.style.transform='scale(.5)'; }));
   setTimeout(()=>{ f.remove(); bag.querySelector('b').textContent=bagN; bag.classList.add('bump'); setTimeout(()=>bag.classList.remove('bump'),250); },600); }
  else bag.querySelector('b').textContent=bagN; return; }
 lit(e); });
deep.addEventListener('pointerover',e=>{ const h=e.target.closest('[data-t]'); if(h!==cur) showTip(h); });
deep.addEventListener('pointerleave',()=>showTip(null));
deep.addEventListener('scroll',()=>showTip(null),true);
addEventListener('keydown',e=>{ if(e.key==='Escape'&&dcur){ e.stopImmediatePropagation(); closeDeep(); } },true);
