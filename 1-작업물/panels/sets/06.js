/* ══ 06 함께 결정하고 보고 · 팀과 경영진 ══
   면접관 · 리더 · 경영진이 함께 정하고 보고하는 장면 5장 (w1~w5) */
addCSS(`
/* 06 공통 */
.d6-av{display:block;border-radius:50%;object-fit:cover;box-shadow:0 0 0 .12em #fff,0 .3em .6em -.25em rgba(21,24,28,.45)}
.d6-dk{position:absolute;width:0;height:0;overflow:hidden}
.d6-lg{display:inline-flex;align-items:center;gap:.4em;font-size:.58em;color:var(--g2);font-weight:500;white-space:nowrap}
.d6-lg i{display:inline-block;width:.8em;height:.8em;border-radius:50%}
.d6-lg i.ln{width:1.4em;height:.22em;border-radius:99px}
.d6-lg i.ds{width:1.4em;height:0;border-radius:0;border-top:.14em dashed var(--g3)}
.d6-lg i.no{background:none;border:.12em dashed #b9c0c8}

/* w1 팀 궁합 궤도 */
.d6-orw{flex:1;display:grid;grid-template-columns:1fr 7.4em;gap:.6em;align-items:center;margin-top:.4em}
.d6-orw>svg{width:100%;height:auto;display:block;overflow:visible}
.d6-orw text{font-family:Pretendard,sans-serif}
.d6-orb{transform-origin:200px 140px;animation:d6spin 90s linear infinite}
.d6-sl{transform-box:fill-box;transform-origin:center;animation:d6spin 14s linear infinite}
@keyframes d6spin{to{transform:rotate(360deg)}}
.d6-mb .d6-in{transform-box:fill-box;transform-origin:center;transition:transform 1.1s var(--sp),opacity .5s}
.pn:not(.in) .d6-mb .d6-in{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}
.d6-me .d6-in{transform-box:fill-box;transform-origin:center;transition:transform 1s var(--sp) .9s,opacity .5s .9s}
.pn:not(.in) .d6-me .d6-in{transform:scale(.4);opacity:0}
.d6-ln,.d6-lt{pointer-events:none;opacity:0;transition:opacity .25s}
.d6-ln{stroke-dasharray:3 3;animation:d6dash 1.2s linear infinite}
@keyframes d6dash{to{stroke-dashoffset:-12}}
.d6-mb:hover .d6-ln,.d6-mb:hover .d6-lt{opacity:1}
.pn[data-p="w1"]:has(.d6-mb:hover) .d6-me{opacity:1!important}
.d6-mix{display:flex;flex-direction:column;gap:.55em;padding:.9em .85em;border-radius:.8em;background:linear-gradient(180deg,#f6f8fb,#eef1f5);box-shadow:inset 0 0 0 1px #e8ecf1}
.d6-mix h6{font-size:.7em;font-weight:600}
.d6-stk{display:flex;gap:.14em;height:.75em}
.d6-stk i{border-radius:99px;box-shadow:inset 0 -.2em .3em rgba(0,0,0,.08)}
.d6-stk i.gap{flex:1;background:repeating-linear-gradient(135deg,rgba(139,92,246,.28) 0 .2em,transparent .2em .4em);box-shadow:inset 0 0 0 .1em #8b5cf6}
.d6-tl{display:flex;flex-direction:column;gap:.32em}
.d6-tl div{display:grid;grid-template-columns:.6em 1fr auto;align-items:center;gap:.5em}
.d6-tl i{width:.6em;height:.6em;border-radius:50%}
.d6-tl span{font-size:.58em;font-weight:500;color:var(--g1)}
.d6-tl b{font-size:.6em;font-weight:650}
.d6-tl div.gp span{color:var(--ink);font-weight:650}
.d6-tl div.gp b{padding:.15em .6em;border-radius:99px;background:var(--ink);color:#fff;font-size:.52em}
.d6-key{display:flex;align-items:center;gap:.5em;padding-top:.5em;border-top:1px solid #e3e7ec}
.d6-key svg{width:1.5em;height:1.5em;flex:none}
.d6-key span{font-size:.54em;color:var(--g2);font-weight:500;line-height:1.35}

/* w2 결정 깔때기 */
.d6-fn{flex:1;display:grid;grid-template-columns:repeat(4,1fr);margin-top:.9em;align-items:stretch}
.d6-st{position:relative;display:flex;flex-direction:column;align-items:stretch;min-width:0}
.d6-sh{position:relative;padding:0 .55em .5em;display:flex;flex-direction:column}
.d6-sh b{font-size:1.9em;font-weight:600;letter-spacing:-.04em;line-height:1;font-variant-numeric:tabular-nums}
.d6-sh span{font-size:.62em;font-weight:600;margin-top:.45em}
.d6-sh .rt{font-size:.54em;font-weight:500;color:var(--g2);margin-top:.2em}
.d6-dp{position:absolute;right:0;bottom:-1.5em;transform:translateX(50%);z-index:2;font-style:normal;height:1.95em;padding:0 .75em;border-radius:99px;display:inline-flex;align-items:center;background:#fff;box-shadow:inset 0 0 0 1px #dfe4ea,0 .4em .8em -.5em rgba(21,24,28,.35);font-size:.56em;font-weight:700;color:var(--g1);white-space:nowrap;transition:background .2s,color .2s,transform .3s var(--sp)}
.d6-st:hover .d6-dp{background:var(--ink);color:#fff;box-shadow:none;transform:translateX(50%) scale(1.1)}
.d6-fs{display:block;width:100%;height:auto;overflow:visible}
.d6-sg{transition:clip-path .75s cubic-bezier(.45,0,.2,1)}
.pn:not(.in) .d6-sg{clip-path:inset(0 100% 0 0)}
.d6-pt{animation:d6flow 2.6s linear infinite;opacity:0}
@keyframes d6flow{0%{transform:translateX(0);opacity:0}25%{opacity:.95}85%{opacity:.95}100%{transform:translateX(100px);opacity:0}}
.d6-fc{display:flex;align-items:center;padding:.55em .55em 0}
.d6-fc img{width:1.3em;height:1.3em;transition:transform .45s var(--sp)}
.d6-fc img+img,.d6-fc em{margin-left:-.38em}
.d6-fc img.me{box-shadow:0 0 0 .12em #fff,0 0 0 .24em var(--ink)}
.d6-fc em{position:relative;font-style:normal;height:1.3em;min-width:1.3em;padding:0 .35em;border-radius:99px;background:#eef1f5;box-shadow:0 0 0 .12em #fff;display:grid;place-items:center}
.d6-fc em span{font-size:.5em;font-weight:700;color:var(--g1)}
.pn:not(.in) .d6-fc img{transform:scale(0)}
.d6-ss{display:block;padding:.6em .55em 0;font-size:.54em;color:var(--g2);font-weight:500}

/* w3 면접관 판정 모으기 */
.d6-vw{flex:1;display:flex;flex-direction:column;justify-content:space-between;gap:.35em;margin-top:.8em}
.d6-vr{position:relative;display:grid;grid-template-columns:6.2em 1fr 4.6em;align-items:center;gap:.7em;padding:.5em .3em}
.d6-vr.me{background:#fff;border-radius:.6em;margin:0 -.9em 0 -1.4em;padding:.6em 1.1em .6em 1.7em;transform:rotate(-.7deg);box-shadow:0 .2em .5em rgba(21,24,28,.06),0 1.4em 2.6em -.6em rgba(21,24,28,.22);z-index:2}
.d6-vr.me::before{content:'';position:absolute;left:-.2em;top:50%;width:.25em;height:55%;transform:translateY(-50%);border-radius:1em;background:var(--ink)}
.d6-vn{display:flex;align-items:center;gap:.55em;min-width:0}
.d6-vn img{width:1.9em;height:1.9em;border-radius:.4em;object-fit:cover;flex:none}
.d6-vn b{display:block;font-size:.68em;font-weight:600}
.d6-vn small{display:flex;align-items:center;gap:.35em;font-size:.54em;color:var(--g2);font-weight:500;margin-top:.2em;white-space:nowrap}
.d6-vn small i{width:.6em;height:.6em;border-radius:50%}
.d6-bar{display:flex;gap:.22em;height:2.5em;padding:.2em;border-radius:.7em;background:var(--soft);box-shadow:inset 0 .1em .25em rgba(21,24,28,.06);transition:clip-path 1s var(--e)}
.pn:not(.in) .d6-bar{clip-path:inset(0 100% 0 0)}
.d6-vr:nth-child(2) .d6-bar{transition-delay:.12s}.d6-vr:nth-child(3) .d6-bar{transition-delay:.24s}
.d6-sv{flex:1;display:flex;align-items:center;gap:.4em;padding:0 .35em;border-radius:.5em;min-width:0;background:linear-gradient(180deg,rgba(255,255,255,.45),rgba(255,255,255,0) 60%),var(--c);box-shadow:inset 0 0 0 1px rgba(255,255,255,.5),0 .5em .9em -.6em var(--c)}
.d6-sv img{width:1.55em;height:1.55em;flex:none}
.d6-sv span{font-size:.58em;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.d6-sv.no{background:transparent;box-shadow:none;outline:.1em dashed #b9c0c8;outline-offset:-.1em}
.d6-sv.no span{color:var(--g2);font-weight:550;overflow:visible;letter-spacing:-.03em}
.d6-sv.no{gap:.25em;padding:0 .25em}
.d6-sv.no img{width:1.3em;height:1.3em;opacity:.75}
.d6-ag{display:flex;flex-direction:column;align-items:center;gap:.25em;min-width:0}
.d6-ag>div{position:relative;width:2.5em;height:2.5em}
.d6-ag svg{width:100%;height:100%;display:block;transform:rotate(-90deg)}
.d6-ag b{position:absolute;inset:0;display:grid;place-items:center}
.d6-ag .a{transition:stroke-dasharray 1.3s var(--e)}
.pn:not(.in) .d6-ag .a{stroke-dasharray:0 999!important}
.d6-ag b span{font-size:.62em;font-weight:700;font-variant-numeric:tabular-nums;letter-spacing:-.03em}
.d6-ag small{display:block;font-size:.52em;color:var(--g2);font-weight:550;white-space:nowrap}
.d6-ag.sp small{color:var(--ink);font-weight:700}
.d6-vs{display:flex;align-items:center;gap:.7em;margin-top:.3em;padding:.65em .85em;border-radius:.7em;background:var(--soft)}
.d6-vs>span{font-size:.6em;font-weight:600;white-space:nowrap}
.d6-vs>span em{font-style:normal;color:var(--g2);font-weight:500;margin-left:.35em}
.d6-cl{flex:1;display:grid;grid-template-columns:repeat(9,1fr);gap:.18em}
.d6-cl i{height:.6em;border-radius:.2em;background:var(--c);box-shadow:inset 0 -.12em .2em rgba(0,0,0,.08);transition:transform .45s var(--sp)}
.d6-cl i.no{background:none;box-shadow:inset 0 0 0 .1em #b9c0c8}
.pn:not(.in) .d6-cl i{transform:scaleY(0)}

/* w4 리캡 스파크라인 카드 */
.d6-kg{flex:1;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:.55em;margin-top:.8em}
.d6-kc{position:relative;min-height:8.6em;border-radius:.8em;overflow:hidden;background:linear-gradient(165deg,#fff 0%,#f4f6f9 100%);box-shadow:inset 0 0 0 1px #e8ecf1,0 .6em 1.2em -1em rgba(21,24,28,.35)}
.d6-kc:hover{transform:translateY(-.15em);box-shadow:inset 0 0 0 1.5px var(--ink),0 1.2em 2em -1.2em rgba(21,24,28,.45)}
.d6-kt{position:absolute;left:.85em;top:.8em;display:flex;align-items:center;gap:.45em}
.d6-kt i{width:1.5em;height:1.5em;border-radius:.4em;display:grid;place-items:center;background:#fff;box-shadow:0 .2em .5em -.2em rgba(21,24,28,.25);color:var(--g1)}
.d6-kt i svg{width:.85em;height:.85em}
.d6-kt span{font-size:.6em;font-weight:600;color:var(--g1)}
.d6-kb{position:absolute;left:.85em;top:2.35em;margin:0;transform-origin:0 0;transition:transform .35s var(--sp)}
.d6-kb b{font-size:2.1em}
.d6-kc:hover .d6-kb{transform:scale(.62)}
.d6-bd{position:absolute;right:.85em;top:.8em;display:inline-flex;align-items:center;gap:.3em;height:1.9em;padding:0 .7em 0 .5em;border-radius:99px;background:var(--ink);color:#fff;font-size:.54em;font-weight:650;white-space:nowrap;box-shadow:0 .4em .8em -.4em rgba(21,24,28,.5)}
.d6-bd svg{width:1.1em;height:1.1em;stroke-width:2.6}
.d6-bd.lt{background:#fff;color:var(--ink);box-shadow:inset 0 0 0 1px #dfe4ea}
.d6-sp{position:absolute;left:.85em;right:.85em;bottom:1.55em;height:2.4em;transition:height .45s var(--sp)}
.d6-kc:hover .d6-sp{height:4.7em}
.d6-sp svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;transition:clip-path 1.2s var(--e)}
.pn:not(.in) .d6-sp svg{clip-path:inset(0 100% 0 0)}
.d6-sp .dt{position:absolute;width:.55em;height:.55em;margin:-.275em 0 0 -.275em;border-radius:50%;background:#fff;box-shadow:0 0 0 .16em var(--p1),0 .25em .5em -.1em rgba(36,104,242,.6);transition:opacity .3s 1.1s}
.d6-sp .dt::after{content:'';position:absolute;inset:-.45em;border-radius:50%;box-shadow:0 0 0 .1em rgba(36,104,242,.35);animation:d6pl 2s ease-out infinite}
@keyframes d6pl{from{transform:scale(.4);opacity:1}to{transform:scale(1.4);opacity:0}}
.pn:not(.in) .d6-sp .dt{opacity:0;transition-delay:0s}
.d6-sx{position:absolute;left:.85em;right:.85em;bottom:.5em;display:flex;justify-content:space-between}
.d6-sx em{font-style:normal;font-size:.5em;color:var(--g3);font-weight:600}

/* w5 입사 뒤 90일 기울기 */
.d6-slw{position:relative;flex:1;margin-top:.6em}
.d6-slw>svg{display:block;width:100%;height:auto;overflow:visible}
.d6-slw text{font-family:Pretendard,sans-serif}
.d6-hl .ln{transition:stroke-dashoffset 1.2s var(--e)}
.pn:not(.in) .d6-hl .ln{stroke-dashoffset:1}
.d6-hl .ep{transition:opacity .4s}
.pn:not(.in) .d6-hl .ep{opacity:0}
.d6-hl .lb{transition:opacity .5s,transform .6s var(--sp);transform-box:fill-box}
.pn:not(.in) .d6-hl .lb{opacity:0;transform:translateY(6px)}
.d6-cc{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:11.4em;padding:1em 1.1em .95em;border-radius:1em;text-align:center;background:rgba(255,255,255,.84);backdrop-filter:blur(.5em);-webkit-backdrop-filter:blur(.5em);box-shadow:inset 0 0 0 1px rgba(255,255,255,.9),0 1.4em 2.6em -1.2em rgba(21,24,28,.4)}
.d6-cc small{display:block;font-size:.6em;color:var(--g1);font-weight:600}
.d6-cc b{display:block;margin-top:.12em;font-size:3.1em;font-weight:700;letter-spacing:-.05em;line-height:1.05;font-variant-numeric:tabular-nums;background:linear-gradient(180deg,#15181c,#4a525c);-webkit-background-clip:text;background-clip:text;color:transparent}
.d6-cs{position:relative;height:.5em;margin:.7em .2em 0;border-radius:99px;background:linear-gradient(90deg,#ffd9b8,#ffe7a8 45%,#bfe9c4)}
.d6-cs i{position:absolute;top:50%;width:.95em;height:.95em;border-radius:50%;background:var(--ink);box-shadow:0 0 0 .18em #fff,0 .3em .6em -.2em rgba(21,24,28,.6);transform:translate(-50%,-50%);transition:left 1.2s var(--e)}
.pn:not(.in) .d6-cs i{left:0!important}
.d6-cx{display:flex;justify-content:space-between;margin:.45em .1em 0}
.d6-cx em{font-style:normal;font-size:.5em;color:var(--g3);font-weight:600}
.d6-cc p{font-size:.54em;color:var(--g2);font-weight:500;margin-top:.55em}

/* 상세 창 큰 시각화 (rem) */
.d6-bf{display:flex;flex-direction:column;gap:.5rem}
.d6-bfh,.d6-bfr{display:grid;grid-template-columns:1fr 6rem 1fr;align-items:center;gap:.75rem}
.d6-bfh span{font-size:.72rem;font-weight:700;color:var(--g2)}
.d6-bfh span:first-child{text-align:right}.d6-bfh span:nth-child(2){text-align:center}
.d6-bfr>span{text-align:center;font-size:.8rem;font-weight:700}
.d6-bfr div{position:relative;height:1.6rem;border-radius:.5rem;background:#f2f4f7}
.d6-bfr i{position:absolute;top:0;bottom:0;border-radius:.5rem;animation:d6gx .7s var(--e) both}
.d6-bfr .l i{right:0;background:linear-gradient(270deg,#c9d3df,#8e9bab);transform-origin:right}
.d6-bfr .r i{left:0;background:linear-gradient(90deg,#c4b5fd,#8b5cf6);transform-origin:left}
.d6-bfr em{position:absolute;top:50%;transform:translateY(-50%);font-style:normal;font-size:.72rem;font-weight:750;color:#fff}
.d6-bfr .l em{left:.6rem;color:var(--g1)}.d6-bfr .r em{right:.6rem;color:var(--ink)}
@keyframes d6gx{from{transform:scaleX(0)}}
.d6-dg{display:grid;grid-template-columns:repeat(24,1fr);gap:.4rem}
.d6-dg i{aspect-ratio:1;border-radius:50%;background:var(--c);animation:pop .5s var(--sp) both;box-shadow:inset 0 -.15rem .3rem rgba(0,0,0,.08)}
.d6-dg i.hit{box-shadow:0 0 0 .14rem #fff,0 0 0 .28rem var(--ink)}
.d6-dg img{width:100%;aspect-ratio:1;border-radius:50%;object-fit:cover;animation:pop .5s var(--sp) both;box-shadow:0 0 0 .14rem #fff,0 0 0 .28rem var(--c)}
.d6-dl{display:flex;gap:1.25rem;margin-top:1rem;font-size:.75rem;font-weight:650;color:var(--g1)}
.d6-dl span{display:inline-flex;align-items:center;gap:.4rem}
.d6-dl i{width:.7rem;height:.7rem;border-radius:50%}
.d6-jc{display:grid;grid-template-columns:repeat(3,1fr);gap:.75rem}
.d6-jc>div{position:relative;padding:1rem 1.1rem;border-radius:1rem;background:#f5f7fa;animation:pop .5s var(--sp) both;overflow:hidden}
.d6-jc>div::before{content:'';position:absolute;left:0;top:0;bottom:0;width:.35rem;background:var(--c)}
.d6-jc>div.no{background:none;outline:1.5px dashed #c3cad2;outline-offset:-1.5px}
.d6-jc>div.no::before{display:none}
.d6-jh{display:flex;align-items:center;gap:.6rem}
.d6-jh img{width:2.4rem;height:2.4rem}
.d6-jh b{display:block;font-size:.88rem;font-weight:750}
.d6-jh small{display:block;font-size:.72rem;color:var(--g2);font-weight:600}
.d6-jh em{margin-left:auto;font-style:normal;padding:.3rem .7rem;border-radius:99px;background:var(--c);font-size:.75rem;font-weight:750}
.d6-jc .no .d6-jh em{background:#fff;color:var(--g2);box-shadow:inset 0 0 0 1px #dfe4ea}
.d6-jc p{margin-top:.75rem;font-size:.85rem;font-weight:600;line-height:1.5}
.d6-jc .no p{color:var(--g2)}
.d6-bc{display:block;width:100%;height:auto;overflow:visible}
.d6-bc text{font-family:Pretendard,sans-serif}
.d6-bc .ar{animation:d6fade .8s .3s both}
.d6-bc .lg{stroke-dasharray:1;animation:d6draw 1.2s var(--e) both}
@keyframes d6draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes d6fade{from{opacity:0}}
.d6-bc .pp{animation:pop .5s var(--sp) both;transform-box:fill-box;transform-origin:center}
`);

/* ── 공통 데이터 ── */
const W6_I=c=>`../sheet2/img/${c}.jpg`;
const W6_CN=FLW.map(f=>f[0]);
const W6_ME=FLW.map(f=>f[1]);

/* ── w1 팀 궁합 궤도 ── */
// [이름, 사진, 역할, 성향, 성향색, 팀과 닮음, 각도, 윤태오와 닮음, 역량 6개]
const W6_TEAM=[
 ['이정민','c6','팀 리더','차분 · 조율','#eab308',88,-62,64,[78,80,84,86,79,81]],
 ['오세훈','c7','시니어 분석가','정직 · 꼼꼼','#22c55e',84,22,58,[85,78,70,77,82,74]],
 ['강다은','c8','분석가','긍정 · 추진','#3b82f6',79,148,71,[74,72,81,83,80,78]],
 ['문지호','c9','분석가','정직 · 꼼꼼','#22c55e',74,92,55,[80,76,72,79,84,73]],
 ['배수아','c10','데이터 엔지니어','강렬 · 주도','#f97316',68,-150,62,[76,82,69,71,85,70]],
 ['임도윤','c11','주니어 분석가','정직 · 꼼꼼','#22c55e',72,-108,67,[72,70,76,80,74,77]]];
const W6_FIT={pct:81,sim:63,ang:-18};
const W6_TM=W6_CN.map((_,i)=>Math.round(W6_TEAM.reduce((a,m)=>a+m[8][i],0)/W6_TEAM.length));
const W6_TND=[['정직 · 꼼꼼','#22c55e'],['차분 · 조율','#eab308'],['긍정 · 추진','#3b82f6'],['강렬 · 주도','#f97316'],['창의 · 탐색','#8b5cf6']];
const W6_RD=s=>48+(90-s)/30*72;
const W6_PT=(s,a)=>{const r=W6_RD(s),t=a*Math.PI/180;return [200+Math.cos(t)*r,140+Math.sin(t)*r]};
function w1(){
  const [mx,my]=W6_PT(W6_FIT.sim,W6_FIT.ang);
  const rings=[90,75,60].map((s,i)=>`<circle ${i===1?'class="d6-orb"':''} cx="200" cy="140" r="${W6_RD(s)}" fill="none" stroke="${i===1?'#cfd6de':'#e1e6ec'}" stroke-width="${i===2?1.4:1}" ${i===1?'stroke-dasharray="2 4"':''}/>
   <text x="200" y="${140-W6_RD(s)-3.5}" text-anchor="middle" font-size="7.5" font-weight="600" fill="#adb4bc" stroke="#fff" stroke-width="3" paint-order="stroke">닮음 ${s}</text>`).join('');
  const ticks=Array.from({length:48},(_,i)=>{const a=i*7.5*Math.PI/180,r1=120,r2=i%4?122.5:125;return `<line x1="${200+Math.cos(a)*r1}" y1="${140+Math.sin(a)*r1}" x2="${200+Math.cos(a)*r2}" y2="${140+Math.sin(a)*r2}" stroke="${i%4?'#e3e7ec':'#c3cad2'}" stroke-width="1"/>`}).join('');
  const mem=W6_TEAM.map((m,i)=>{const [x,y]=W6_PT(m[5],m[6]);const dx=mx-x,dy=my-y,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L;
    const x1=x+ux*18,y1=y+uy*18,x2=mx-ux*21,y2=my-uy*21;
    return `<g class="d6-mb hv" data-d="w1:${i}"${T(`<b>${m[7]}%</b>${m[0]} · 윤태오와 닮음 <i>· 팀과 ${m[5]}%</i>`)}>
     <line class="d6-ln" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#15181c" stroke-width="1.4" stroke-linecap="round"/>
     <g class="d6-lt"><rect x="${(x1+x2)/2-24}" y="${(y1+y2)/2-8}" width="48" height="16" rx="8" fill="#15181c"/><text x="${(x1+x2)/2}" y="${(y1+y2)/2+3.2}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">닮음 ${m[7]}%</text></g>
     <g class="d6-in" style="--dx:${(200-x).toFixed(1)}px;--dy:${(140-y).toFixed(1)}px;transition-delay:${(.15+i*.09).toFixed(2)}s">
      <circle cx="${x}" cy="${y}" r="17" fill="#fff" filter="url(#W6sh)"/>
      <circle cx="${x}" cy="${y}" r="15.6" fill="none" stroke="${m[4]}" stroke-width="2"/>
      <image href="${W6_I(m[1])}" x="${x-13}" y="${y-13}" width="26" height="26" clip-path="url(#W6ck)" preserveAspectRatio="xMidYMid slice"/>
      <text x="${x}" y="${y+28}" text-anchor="middle" font-size="8.5" font-weight="650" fill="#15181c" stroke="#fff" stroke-width="3" paint-order="stroke">${m[0]}</text>
     </g></g>`}).join('');
  const cnt=W6_TND.map(t=>[t[0],t[1],W6_TEAM.filter(m=>m[3]===t[0]).length]);
  return `<section class="pn" data-p="w1">
   <svg class="d6-dk" aria-hidden="true"><defs>
    <clipPath id="W6ck" clipPathUnits="objectBoundingBox"><circle cx=".5" cy=".5" r=".5"/></clipPath>
    <filter id="W6sh" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#15181c" flood-opacity=".2"/></filter>
    <radialGradient id="W6bg"><stop offset="0" stop-color="#eaeef4"/><stop offset=".7" stop-color="#f4f6f9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="W6cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a414a"/><stop offset="1" stop-color="#15181c"/></linearGradient>
    <radialGradient id="W6pg"><stop offset="0" stop-color="#8b5cf6" stop-opacity=".32"/><stop offset="1" stop-color="#8b5cf6" stop-opacity="0"/></radialGradient>
   </defs></svg>
   <div class="ph">${si(IC.ppl,'i ic')}<h3>팀 궁합 궤도</h3><div class="r"><span class="stk">${W6_TEAM.slice(0,4).map(m=>`<img src="${W6_I(m[1])}" alt="">`).join('')}</span><span class="flt">데이터팀 6명</span></div></div>
   <div class="d6-orw">
    <svg viewBox="62 6 292 270">
     <circle cx="200" cy="140" r="126" fill="url(#W6bg)"/>${ticks}${rings}
     <g filter="url(#W6sh)"><circle cx="200" cy="140" r="27" fill="url(#W6cg)"/></g>
     <circle cx="200" cy="140" r="31" fill="none" stroke="#15181c" stroke-opacity=".08" stroke-width="4"/>
     <text x="200" y="139" text-anchor="middle" font-size="8.5" font-weight="700" fill="#fff">데이터팀</text><text x="200" y="150" text-anchor="middle" font-size="7" font-weight="500" fill="#9aa0a8">6명</text>
     ${mem}
     <g class="d6-me hv" data-d="w1:me"${T('<b>보완형 81%</b>윤태오 · 팀에 없는 창의·탐색')}>
      <g class="d6-in">
       <circle cx="${mx}" cy="${my}" r="32" fill="url(#W6pg)"/>
       <circle class="d6-sl" cx="${mx}" cy="${my}" r="19.5" fill="none" stroke="#15181c" stroke-width="1.5" stroke-dasharray="3.2 3"/>
       <circle cx="${mx}" cy="${my}" r="14.5" fill="#fff"/>
       <image href="${W6_I('c1')}" x="${mx-13}" y="${my-13}" width="26" height="26" clip-path="url(#W6ck)" preserveAspectRatio="xMidYMid slice"/>
       <g filter="url(#W6sh)"><rect x="${mx-33}" y="${my-46}" width="66" height="18" rx="9" fill="#15181c"/></g>
       <path d="M${mx-4} ${my-28.5} L${mx} ${my-24} L${mx+4} ${my-28.5}Z" fill="#15181c"/>
       <text x="${mx}" y="${my-33.6}" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">보완형 81%</text>
       <text x="${mx}" y="${my+32}" text-anchor="middle" font-size="8.5" font-weight="700" fill="#15181c" stroke="#fff" stroke-width="3" paint-order="stroke">윤태오</text>
      </g></g>
    </svg>
    <div class="d6-mix"><h6>팀 성향</h6>
     <div class="d6-stk">${cnt.filter(c=>c[2]).map(c=>`<i style="flex:${c[2]};background:${c[1]}"></i>`).join('')}<i class="gap"></i></div>
     <div class="d6-tl">${cnt.map(c=>`<div class="${c[2]?'':'gp'}"><i style="background:${c[1]}"></i><span>${c[0]}</span><b>${c[2]?c[2]+'명':'윤태오'}</b></div>`).join('')}</div>
     <div class="d6-key"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10.5" fill="none" stroke="#c3cad2" stroke-width="1.2"/><circle cx="12" cy="12" r="6.5" fill="none" stroke="#c3cad2" stroke-width="1.2" stroke-dasharray="1.5 2"/><circle cx="12" cy="12" r="2.6" fill="#15181c"/></svg><span>안쪽일수록 팀과 닮아요</span></div>
    </div>
   </div>
  </section>`;
}

/* ── w2 결정 깔때기 ── */
// [단계, 남은 사람, 설명, 얼굴]
const W6_FUN=[['지원',48,'응시를 마쳤어요',['c1','c0','c2','c3']],['요구 넘음',19,`요구 ${REQ} 이상`,['c1','c2','c0','c4']],['1차 통과',8,'면접관 3명이 정했어요',['c1','c2','c0','c3']],['2차',3,'판정을 모으는 중',['c1','c2','c0']]];
const W6_OUT=[`요구 ${REQ} 아래`,'1차에서 멈춤','2차로 가지 않음'];
const W6_OUTD=[[['분석력 아래',12],['협업 아래',9],['두 개 이상 아래',8]],[['1차 중단',7],['1차 보류',4]],[['2차 보류',3],['일정 맞지 않음',2]]];
const W6_FCL=['#dbe5fb','#a9c2f7','#6896f4','#2468F2'];
const W6_FH=n=>8+n/48*50;
function w2(){
  const cy=62;
  const cols=W6_FUN.map((f,i)=>{const n=f[1],hi=W6_FH(n),last=i===3,hn=last?hi:W6_FH(W6_FUN[i+1][1]),drop=last?0:n-W6_FUN[i+1][1];
    const t=cy-hi,b=cy+hi,r=Math.min(8,hi);
    const d=i===0?`M0 ${t+r} A${r} ${r} 0 0 1 ${r} ${t} L56 ${t} C79 ${t} 79 ${cy-hn} 100 ${cy-hn} L100 ${cy+hn} C79 ${cy+hn} 79 ${b} 56 ${b} L${r} ${b} A${r} ${r} 0 0 1 0 ${b-r}Z`
      :last?`M0 ${t} L${100-r} ${t} A${r} ${r} 0 0 1 100 ${t+r} L100 ${b-r} A${r} ${r} 0 0 1 ${100-r} ${b} L0 ${b}Z`
      :`M0 ${t} L56 ${t} C79 ${t} 79 ${cy-hn} 100 ${cy-hn} L100 ${cy+hn} C79 ${cy+hn} 79 ${b} 56 ${b} L0 ${b}Z`;
    const pts=[-.45,0,.45].map((o,j)=>`<circle class="d6-pt" cx="0" cy="${cy+o*Math.min(hi,hn)}" r="${1.6-j*.2}" fill="#fff" style="animation-delay:${(i*.65+j*.8).toFixed(2)}s"/>`).join('');
    const faces=f[3].slice(0,3).map(c=>`<img class="d6-av ${c==='c1'?'me':''}" src="${W6_I(c)}" alt="">`).join('')+(n>3?`<em><span>+${n-3}</span></em>`:'');
    return `<div class="d6-st hv" data-d="w2:${i}"${T(last?`<b>3명</b>2차 · 면접관 판정을 모아요`:`<b>${drop}명</b>빠졌어요 · ${W6_OUT[i]}`)}>
     <div class="d6-sh"><b>${n}</b><span>${f[0]}</span><span class="rt">${Math.round(n/48*100)}%</span>${last?'':`<em class="d6-dp">−${drop}</em>`}</div>
     <svg class="d6-fs" viewBox="0 0 100 124">
      <line x1="0" x2="100" y1="${cy-58}" y2="${cy-58}" stroke="#e3e7ec" stroke-dasharray="1.5 2.5"/><line x1="0" x2="100" y1="${cy+58}" y2="${cy+58}" stroke="#e3e7ec" stroke-dasharray="1.5 2.5"/>
      <g class="d6-sg" style="transition-delay:${(i*.2).toFixed(2)}s">
       <path d="${d}" fill="url(#W6f${i})" filter="url(#W6fs)"/><path d="${d}" fill="url(#W6gl)"/>
       <line x1="0" x2="100" y1="${cy}" y2="${cy}" stroke="#fff" stroke-opacity=".45" stroke-dasharray="2 3"/>
       ${i?`<line x1="0" x2="0" y1="${t+1}" y2="${b-1}" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/>`:''}
       ${pts}
      </g>
     </svg>
     <div class="d6-fc">${faces}</div>
     <small class="d6-ss">${f[2]}</small>
    </div>`}).join('');
  return `<section class="pn" data-p="w2">
   <svg class="d6-dk" aria-hidden="true"><defs>
    ${W6_FCL.map((c,i)=>`<linearGradient id="W6f${i}" x1="0" x2="1"><stop offset="0" stop-color="${c}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${W6_FCL[Math.min(i+1,3)]}"/></linearGradient>`).join('')}
    <linearGradient id="W6gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0b2a6b" stop-opacity=".12"/></linearGradient>
    <filter id="W6fs" x="-20%" y="-30%" width="140%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#2468F2" flood-opacity=".22"/></filter>
   </defs></svg>
   <div class="ph">${si(IC.flt,'i ic')}<h3>결정 깔때기</h3><div class="r"><span class="flt">하반기 데이터 분석가 공채</span></div></div>
   <div class="d6-fn">${cols}</div>
  </section>`;
}

/* ── w3 면접관 판정 모으기 ── */
const W6_VK={go:['진행',86],hold:['보류',71],stop:['중단',56]};
// [이름, 사진, 성향, 성향색, 면접관 3명 판정, 메모]
const W6_VOTE=[
 ['윤태오','c1','창의 · 탐색','#8b5cf6',['go','go','hold'],['근거가 구체적이에요','분석 과정이 탄탄해요','협업 예시를 더 듣고 싶어요']],
 ['박서연','c2','정직 · 꼼꼼','#22c55e',['go','go','go'],['검증 습관이 좋아요','설명이 명확해요','팀 리듬과 잘 맞아요']],
 ['김하린','c0','긍정 · 추진','#3b82f6',['hold','stop',null],['추진력은 좋아요','근거가 부족해요','']]];
const W6_AG=v=>{const f=v.filter(Boolean),c={};f.forEach(x=>c[x]=(c[x]||0)+1);const mx=Math.max(0,...Object.values(c));return {pct:Math.round(mx/3*100),left:3-f.length,lab:mx===3?'모두 같아요':mx===2?'대체로 같아요':'갈려요'}};
function w3(){
  const cells=W6_VOTE.flatMap(r=>r[4]);
  const rows=W6_VOTE.map((r,i)=>{const ag=W6_AG(r[4]),C=2*Math.PI*14;
    const seg=r[4].map((v,j)=>v?`<div class="d6-sv hv" style="--c:${heat(W6_VK[v][1])}" data-d="w3:${i}-${j}"${T(`<b>${W6_VK[v][0]}</b>${JUD[j][0]} → ${r[0]} · ${r[5][j]}`)}><img class="d6-av" src="${W6_I(JUD[j][1])}" alt=""><span>${W6_VK[v][0]}</span></div>`
      :`<div class="d6-sv no hv" data-d="w3:${i}-${j}"${T(`<b>판정 전</b>${JUD[j][0]} · 아직 누르지 않았어요`)}><img class="d6-av" src="${W6_I(JUD[j][1])}" alt=""><span>판정 전</span></div>`).join('');
    return `<div class="d6-vr ${i===0?'me':''}">
     <div class="d6-vn"><img src="${W6_I(r[1])}" alt=""><div><b>${r[0]}</b><small><i style="background:${r[3]}"></i>${r[2]}</small></div></div>
     <div class="d6-bar">${seg}</div>
     <div class="d6-ag hv ${ag.pct<50?'sp':''}" data-d="w3:${i}"${T(`<b>${ag.pct}%</b>${r[0]} · ${ag.lab}${ag.left?` · ${ag.left}명 남았어요`:''}`)}>
      <div><svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="14" fill="none" stroke="#e9ecf0" stroke-width="4"/>
       ${ag.left?`<circle cx="18" cy="18" r="14" fill="none" stroke="#b9c0c8" stroke-width="1.4" stroke-dasharray="1.6 2.2" stroke-dashoffset="${-C*(1-ag.left/3)}"/>`:''}
       <circle class="a" cx="18" cy="18" r="14" fill="none" stroke="${ag.pct<50?'#15181c':'#2468F2'}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(C*ag.pct/100-2).toFixed(1)} ${C}"/></svg><b><span>${ag.pct}%</span></b></div>
      <small>${ag.lab}</small></div>
    </div>`}).join('');
  return `<section class="pn" data-p="w3">
   <div class="ph">${si('<path d="M4 20h16"/><rect x="5" y="11" width="3.5" height="6" rx="1"/><rect x="10.25" y="7" width="3.5" height="10" rx="1"/><rect x="15.5" y="4" width="3.5" height="13" rx="1"/>','i ic')}<h3>면접관 판정 모으기</h3><div class="r">${Object.values(W6_VK).map(k=>`<span class="d6-lg"><i style="background:${heat(k[1])}"></i>${k[0]}</span>`).join('')}<span class="d6-lg"><i class="no"></i>판정 전</span></div></div>
   <div class="d6-vw">${rows}
    <div class="d6-vs"><span class="stk">${JUD.map(j=>`<img src="${W6_I(j[1])}" alt="">`).join('')}</span><span>${cells.filter(Boolean).length} / ${cells.length}칸<em>2차 판정</em></span>
     <div class="d6-cl">${cells.map((v,i)=>v?`<i style="--c:${heat(W6_VK[v][1])};transition-delay:${.5+i*.06}s"></i>`:`<i class="no" style="transition-delay:${.5+i*.06}s"></i>`).join('')}</div></div>
   </div>
  </section>`;
}

/* ── w4 리캡 스파크라인 카드 ── */
// [이름, 값, 단위, 이번 14일, 지난 공고 14일, 지난 공고 대비 글, 올라감, 아이콘, 표 단위]
const W6_KPI=[
 ['지원자','48','명',[3,7,10,14,17,21,24,28,31,35,38,42,45,48],[2,5,8,11,14,17,20,23,26,29,32,35,38,41],'+7명',1,IC.ppl,'명'],
 ['평균 응시 시간','42','분',[45,44,46,43,41,42,44,40,41,43,42,41,42,42],[48,47,49,46,47,48,46,47,45,47,48,46,47,47],'−5분',0,'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M9.5 3h5"/>','분'],
 ['확인 완료율','65','%',[0,4,8,12,17,21,27,31,38,44,50,54,60,65],[0,3,6,9,13,17,21,25,29,34,40,46,51,57],'+8%p',1,'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.2l2.4 2.4 4.8-5"/>','%'],
 ['면접 일정 소화','8','/ 10',[0,0,0,0,0,0,0,1,2,3,4,5,7,8],[0,0,0,0,0,0,0,0,1,2,3,4,5,6],'+2건',1,IC.cal,'건']];
const W6_DAYS=Array.from({length:14},(_,i)=>`12월 ${8+i}일`);
const W6_SP=(s,o,W,H)=>{const all=s.concat(o),lo=Math.min(...all),hi=Math.max(...all),pad=(hi-lo)*.12||1;const X=i=>i/(s.length-1)*W,Y=v=>H-(v-lo+pad)/(hi-lo+pad*2)*H;return {X,Y,lo,hi,line:a=>a.map((v,i)=>`${i?'L':'M'}${X(i).toFixed(1)} ${Y(v).toFixed(2)}`).join(' ')}};
function w4(){
  const cards=W6_KPI.map((k,i)=>{const g=W6_SP(k[3],k[4],140,40),ln=g.line(k[3]);
    return `<div class="d6-kc hv" data-d="w4:${i}"${T(`<b>${k[1]}${k[2]===' / 10'?'/10':k[2]}</b>${k[0]} · 지난 공고보다 ${k[5]}`)}>
     <div class="d6-kt"><i>${si(k[7])}</i><span>${k[0]}</span></div>
     <div class="big d6-kb"><div><b>${k[1]}<span class="u">${k[2]}</span></b></div></div>
     <span class="d6-bd ${k[6]?'':'lt'}">${si(k[6]?IC.up:IC.dn)}${k[5]}</span>
     <div class="d6-sp"><svg viewBox="0 0 140 40" preserveAspectRatio="none">
       ${[0,1,2].map(j=>`<line x1="0" x2="140" y1="${j*20}" y2="${j*20}" stroke="#e6eaef" stroke-width="1" vector-effect="non-scaling-stroke" ${j===2?'':'stroke-dasharray="2 3"'}/>`).join('')}
       <path d="${ln} L140 40 L0 40Z" fill="url(#W6ka)"/>
       <path d="${g.line(k[4])}" fill="none" stroke="#adb4bc" stroke-width="1.2" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>
       <path d="${ln}" fill="none" stroke="url(#W6kl)" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
      </svg><i class="dt" style="left:100%;top:${(g.Y(k[3][13])/40*100).toFixed(1)}%"></i></div>
     <div class="d6-sx"><em>12월 8일</em><em>21일</em></div>
    </div>`}).join('');
  return `<section class="pn" data-p="w4">
   <svg class="d6-dk" aria-hidden="true"><defs>
    <linearGradient id="W6ka" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2468F2" stop-opacity=".22"/><stop offset="1" stop-color="#2468F2" stop-opacity="0"/></linearGradient>
    <linearGradient id="W6kl" x1="0" x2="1"><stop offset="0" stop-color="#9dbcf8"/><stop offset="1" stop-color="#2468F2"/></linearGradient>
   </defs></svg>
   <div class="ph">${si('<path d="M4 19h16"/><path d="M5 15l4-5 3 3 6-7"/><circle cx="18" cy="6" r="1.4"/>','i ic')}<h3>이번 공고 리캡</h3><div class="r"><span class="d6-lg"><i class="ln" style="background:var(--p1)"></i>이번 공고</span><span class="d6-lg"><i class="ds"></i>지난 공고</span><span class="flt">${si(IC.cal)}12월 8일 ~ 21일</span></div></div>
   <div class="d6-kg">${cards}</div>
  </section>`;
}

/* ── w5 입사 뒤 90일 기울기 ── */
// [이름, 사진, 채용 때 예측(적합도), 90일 뒤 리더 평가]
const W6_HIRE=[['문지호','c9',88,90],['배수아','c10',78,80],['임도윤','c11',82,70],['서도현','c3',65,67],['남궁찬','c4',75,74],['유가은','c5',68,79],['차예린','c0',86,88],['홍준서','c2',72,71]];
const W6_R=.71, W6_BIG=10;
const W6_SY=v=>262-(v-60)/35*232;
const W6_DG=(ys,gap,lo,hi)=>{const o=ys.map((y,i)=>({y,i})).sort((a,b)=>a.y-b.y);for(let k=1;k<o.length;k++)if(o[k].y<o[k-1].y+gap)o[k].y=o[k-1].y+gap;if(o[o.length-1].y>hi){o[o.length-1].y=hi;for(let k=o.length-2;k>=0;k--)if(o[k].y>o[k+1].y-gap)o[k].y=o[k+1].y-gap}if(o[0].y<lo)o[0].y=lo;const r=[];o.forEach(x=>r[x.i]=x.y);return r};
const W6_DC=d=>Math.abs(d)<W6_BIG?'#c3cad2':heat(d>0?86:55);
function w5(){
  const L=250,R=550,ly=W6_DG(W6_HIRE.map(h=>W6_SY(h[2])),24,24,268),ry=W6_DG(W6_HIRE.map(h=>W6_SY(h[3])),24,24,268);
  const ticks=[60,65,70,75,80,85,90,95].map(v=>{const y=W6_SY(v);return `<line x1="${L}" x2="${R}" y1="${y}" y2="${y}" stroke="#eef1f4" stroke-dasharray="2 4"/>
   <line x1="${L-4}" x2="${L}" y1="${y}" y2="${y}" stroke="#15181c"/><line x1="${R}" x2="${R+4}" y1="${y}" y2="${y}" stroke="#15181c"/>
   <text x="${L+7}" y="${y+3.4}" font-size="9.5" font-weight="600" fill="#adb4bc" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text><text x="${R-7}" y="${y+3.4}" text-anchor="end" font-size="9.5" font-weight="600" fill="#adb4bc" stroke="#fff" stroke-width="3" paint-order="stroke">${v}</text>`}).join('');
  const order=W6_HIRE.map((h,i)=>i).sort((a,b)=>Math.abs(W6_HIRE[a][3]-W6_HIRE[a][2])-Math.abs(W6_HIRE[b][3]-W6_HIRE[b][2]));
  const lines=order.map((i,n)=>{const h=W6_HIRE[i],d=h[3]-h[2],big=Math.abs(d)>=W6_BIG,c=W6_DC(d),y1=W6_SY(h[2]),y2=W6_SY(h[3]),a=ly[i],b=ry[i],ds=(d>0?'+':d<0?'−':'±')+Math.abs(d);
    return `<g class="d6-hl hv" data-d="w5:${i}"${T(`<b>${ds}</b>${h[0]} · 예측 ${h[2]} → 90일 ${h[3]}`)}>
     <line x1="${L}" y1="${y1}" x2="${R}" y2="${y2}" stroke="transparent" stroke-width="14"/>
     ${big?`<line x1="${L}" y1="${y1}" x2="${R}" y2="${y2}" stroke="${c}" stroke-opacity=".22" stroke-width="10" stroke-linecap="round"/>`:''}
     <line class="ln" pathLength="1" stroke-dasharray="1" x1="${L}" y1="${y1}" x2="${R}" y2="${y2}" stroke="${big?c:'#c3cad2'}" stroke-width="${big?3.4:1.7}" stroke-linecap="round" style="transition-delay:${(n*.08).toFixed(2)}s"/>
     <g class="ep" style="transition-delay:${(.2+n*.08).toFixed(2)}s"><circle cx="${L}" cy="${y1}" r="${big?5:3.6}" fill="#fff" stroke="${big?'#15181c':'#858c96'}" stroke-width="2"/><circle cx="${R}" cy="${y2}" r="${big?5:3.6}" fill="${big?c:'#fff'}" stroke="${big?'#15181c':'#858c96'}" stroke-width="2"/></g>
     <g class="lb" style="transition-delay:${(.4+n*.05).toFixed(2)}s">
      <path d="M${L-38} ${a} L${L-20} ${a} L${L-8} ${y1}" fill="none" stroke="#dfe4ea"/>
      <image href="${W6_I(h[1])}" x="${L-176}" y="${a-10}" width="20" height="20" clip-path="url(#W6ck)" preserveAspectRatio="xMidYMid slice"/>
      <text x="${L-150}" y="${a+4}" font-size="11.5" font-weight="${big?700:550}" fill="${big?'#15181c':'#50575f'}">${h[0]}</text>
      <text x="${L-42}" y="${a+4.5}" text-anchor="end" font-size="13" font-weight="700" fill="#15181c">${h[2]}</text>
      <path d="M${R+38} ${b} L${R+20} ${b} L${R+8} ${y2}" fill="none" stroke="#dfe4ea"/>
      <text x="${R+42}" y="${b+4.5}" font-size="13" font-weight="700" fill="#15181c">${h[3]}</text>
      ${big?`<rect x="${R+66}" y="${b-9}" width="34" height="18" rx="9" fill="#15181c"/><text x="${R+83}" y="${b+3.8}" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${ds}</text>`
        :`<text x="${R+83}" y="${b+4}" text-anchor="middle" font-size="10" font-weight="600" fill="#adb4bc">${ds}</text>`}
      <text x="${R+110}" y="${b+4}" font-size="11.5" font-weight="${big?700:550}" fill="${big?'#15181c':'#50575f'}">${h[0]}</text>
      <image href="${W6_I(h[1])}" x="${R+156}" y="${b-10}" width="20" height="20" clip-path="url(#W6ck)" preserveAspectRatio="xMidYMid slice"/>
     </g></g>`}).join('');
  return `<section class="pn wide" data-p="w5">
   <svg class="d6-dk" aria-hidden="true"><defs>
    <linearGradient id="W6sb" x1="0" x2="1"><stop offset="0" stop-color="#2468F2" stop-opacity=".05"/><stop offset=".5" stop-color="#2468F2" stop-opacity="0"/><stop offset="1" stop-color="#22a05a" stop-opacity=".05"/></linearGradient>
   </defs></svg>
   <div class="ph">${si('<path d="M4 18L20 6"/><circle cx="4" cy="18" r="1.8"/><circle cx="20" cy="6" r="1.8"/><path d="M4 9l16 4"/>','i ic')}<h3>입사 뒤 90일</h3><div class="r"><span class="d6-lg"><i class="ln" style="background:${heat(86)}"></i>예측보다 올라감</span><span class="d6-lg"><i class="ln" style="background:${heat(55)}"></i>예측보다 내려감</span><span class="d6-lg"><i class="ln" style="background:#c3cad2"></i>${W6_BIG}점 안쪽</span><span class="flt">상반기 공고 합격 8명</span></div></div>
   <div class="d6-slw">
    <svg viewBox="40 0 720 282">
     <rect x="${L}" y="20" width="${R-L}" height="250" fill="url(#W6sb)"/>${ticks}
     <line x1="${L}" x2="${L}" y1="22" y2="268" stroke="#15181c" stroke-width="2" stroke-linecap="round"/><line x1="${R}" x2="${R}" y1="22" y2="268" stroke="#15181c" stroke-width="2" stroke-linecap="round"/>
     <text x="${L}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#15181c">채용 때 예측</text><text x="${R}" y="12" text-anchor="middle" font-size="11" font-weight="700" fill="#15181c">90일 뒤 리더 평가</text>
     <text x="${L-110}" y="12" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">적합도</text><text x="${R+110}" y="12" text-anchor="middle" font-size="9.5" font-weight="600" fill="#adb4bc">리더 평가 · 차이</text>
     ${lines}
    </svg>
    <div class="d6-cc hv" data-d="w5:all"${T(`<b>${W6_R}</b>8명 · 예측과 90일 평가가 함께 움직인 정도`)}><small>예측이 맞은 정도</small><b class="d6-cn">${W6_R.toFixed(2)}</b>
     <div class="d6-cs"><i style="left:${W6_R*100}%"></i></div><div class="d6-cx"><em>0</em><em>0.5</em><em>1</em></div><p>8명 중 2명이 ${W6_BIG}점 넘게 달라요</p></div>
   </div>
  </section>`;
}

/* ── 상세 ── */
const W6_NM=(n,s)=>`${n} <small style="color:var(--g3);font-weight:600">· ${s}</small>`;
Object.assign(D,{
 w1:k=>{const me=k==='me',m=me?null:W6_TEAM[+k];return {t:'팀 궁합 궤도',s:me?'윤태오 · 보완형 81%':`${m[0]} · 윤태오와 닮음 ${m[7]}%`,
  h:pipe(['데이터팀 6명 역검 결과',['성향 6명','역량 6개씩']],['팀 평균과 닮은 정도를 거리로',['안쪽일수록 닮음','빈 자리 찾기']],['윤태오 · 보완형 81%',['팀에 없는 창의·탐색','협업 64는 2차에서 물어봐요']])
   +tbl(['팀원','윤태오와 닮음','%'],W6_TEAM.map((x,i)=>[W6_NM(x[0],x[2]),x[7],x[7],!me&&i===+k]),100)}},
 w2:k=>{const i=+k,f=W6_FUN[i],last=i===3,drop=last?0:f[1]-W6_FUN[i+1][1];return {t:'결정 깔때기',s:last?'2차 3명 · 판정을 모아요':`${f[0]} ${f[1]}명 · 빠진 사람 ${drop}명`,
  h:pipe(['지원 48명 · 응시 기록',['역검','영상면접','면접관 판정']],['단계마다 남은 사람 세기',['요구 '+REQ,'1차 판정','2차 일정']],['2차 3명',['윤태오','박서연','김하린']])
   +tbl(['단계','남은 사람','명'],W6_FUN.map((x,j)=>[W6_NM(x[0],x[2]),x[1],x[1],j===i]),48)}},
 w3:k=>{const [a,b]=k.split('-'),r=W6_VOTE[+a],ag=W6_AG(r[4]),VN={go:3,hold:2,stop:1};return {t:'면접관 판정 모으기',s:b!==undefined?`${JUD[+b][0]} → ${r[0]} · ${r[4][+b]?W6_VK[r[4][+b]][0]:'판정 전'}`:`${r[0]} · 합의 ${ag.pct}%`,
  h:pipe(['2차 면접관 3명 판정',['진행','보류','중단']],['후보마다 같은 판정 세기',['3명 중 가장 많은 판정','판정 전은 따로']],[`${r[0]} · ${ag.lab}`,ag.left?[`${ag.left}명 판정 전`]:['3명 모두 눌렀어요']])
   +tbl(['면접관',`${r[0]} 판정`,'판정'],JUD.map((j,x)=>[W6_NM(j[0],r[5][x]||'아직 누르지 않았어요'),r[4][x]?VN[r[4][x]]:0,r[4][x]?W6_VK[r[4][x]][0]:'판정 전',b!==undefined&&x===+b]),3)}},
 w4:k=>{const m=W6_KPI[+k],u=m[8];return {t:'이번 공고 리캡',s:`${m[0]} ${m[1]}${m[2]===' / 10'?'/10':m[2]} · 지난 공고보다 ${m[5]}`,
  h:pipe(['하반기 데이터 분석가 공채',['12월 8일 ~ 21일','14일']],['날마다 쌓고 지난 공고와 같은 날끼리',['14일 선','지난 공고 점선']],[`${m[0]} ${m[1]}${m[2]===' / 10'?'/10':m[2]}`,[`지난 공고보다 ${m[5]}`]])
   +tbl(['기간',m[0],u],[['지난 공고',m[4][13],m[4][13]+u,false],['이번 공고 1주',m[3][6],m[3][6]+u,false],['이번 공고 2주',m[3][13],m[3][13]+u,true]],Math.max(...m[3],...m[4])*1.1)}},
 w5:k=>{const all=k==='all',h=all?null:W6_HIRE[+k];return {t:'입사 뒤 90일',s:all?`예측이 맞은 정도 ${W6_R}`:`${h[0]} · 예측 ${h[2]} → 90일 ${h[3]}`,
  h:pipe(['상반기 합격 8명',['채용 때 적합도','90일 뒤 리더 평가']],['두 점수를 잇고 함께 움직인 정도 구하기',[`${W6_BIG}점 넘게 다르면 강조`]],[`맞은 정도 ${W6_R}`,['임도윤 −12','유가은 +11']])
   +tbl(['합격자','90일 뒤 리더 평가','점'],W6_HIRE.map((x,i)=>[W6_NM(x[0],'예측 '+x[2]),x[3],x[3],!all&&i===+k]),100)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 w1:k=>{const me=k==='me',m=me?null:W6_TEAM[+k],L=me?W6_TM:m[8];
  return `<div class="vz"><h4>${me?'팀 평균':m[0]} ↔ 윤태오 · 역량 나란히<small>${me?'보완형 81%':'윤태오와 닮음 '+m[7]+'%'}</small></h4><div class="d6-bf">
   <div class="d6-bfh"><span>${me?'데이터팀 평균':m[0]}</span><span>역량</span><span>윤태오</span></div>
   ${W6_CN.map((c,i)=>`<div class="d6-bfr"><div class="l"><i style="width:${(L[i]-40)/60*100}%;animation-delay:${i*60}ms"></i><em>${L[i]}</em></div><span>${c}</span><div class="r"><i style="width:${(W6_ME[i]-40)/60*100}%;animation-delay:${i*60}ms"></i><em>${W6_ME[i]}</em></div></div>`).join('')}</div></div>`},
 w2:k=>{const i=+k,lv=[...Array(3).fill(3),...Array(5).fill(2),...Array(11).fill(1),...Array(29).fill(0)],ph=['c1','c2','c0'];
  return `<div class="vz"><h4>48명이 간 데까지<small>${i===3?'2차 3명':`${W6_FUN[i][0]}에서 빠진 ${W6_FUN[i][1]-W6_FUN[i+1][1]}명`}</small></h4><div class="d6-dg">
   ${lv.map((l,j)=>j<3?`<img src="${W6_I(ph[j])}" alt="" style="--c:${W6_FCL[3]};animation-delay:${j*12}ms">`:`<i class="${l===i?'hit':''}" style="--c:${W6_FCL[l]};animation-delay:${j*12}ms"></i>`).join('')}</div>
   <div class="d6-dl">${W6_FUN.map((f,j)=>`<span><i style="background:${W6_FCL[j]}"></i>${f[0]}까지</span>`).join('')}<span><i style="background:#fff;box-shadow:0 0 0 .14rem var(--ink)"></i>이 단계에서 멈춤</span></div>
   ${i<3?`<div class="d6-dl">${W6_OUTD[i].map(o=>`<span>${o[0]} <b>${o[1]}명</b></span>`).join('')}</div>`:''}</div>`},
 w3:k=>{const r=W6_VOTE[+k.split('-')[0]];
  return `<div class="vz"><h4>${r[0]} · 면접관 3명<small>${W6_AG(r[4]).lab}</small></h4><div class="d6-jc">
   ${JUD.map((j,x)=>{const v=r[4][x];return `<div class="${v?'':'no'}" style="--c:${v?heat(W6_VK[v][1]):'#fff'};animation-delay:${x*80}ms"><div class="d6-jh"><img class="d6-av" src="${W6_I(j[1])}" alt=""><div><b>${j[0]}</b><small>2차 면접관</small></div><em>${v?W6_VK[v][0]:'판정 전'}</em></div><p>${v?r[5][x]:'아직 누르지 않았어요'}</p></div>`}).join('')}</div></div>`},
 w4:k=>{const m=W6_KPI[+k],W=600,H=170,g=W6_SP(m[3],m[4],W-60,H-30),X=i=>50+g.X(i),Y=v=>12+g.Y(v),ln=a=>a.map((v,i)=>`${i?'L':'M'}${X(i)} ${Y(v)}`).join(' ');
  const gr=[0,1,2,3].map(j=>{const v=g.lo+(g.hi-g.lo)*j/3,y=Y(v);return `<line x1="50" x2="${W-10}" y1="${y}" y2="${y}" stroke="#eef1f4"/><text x="42" y="${y+4}" text-anchor="end" font-size="11" font-weight="600" fill="#adb4bc">${Math.round(v)}</text>`}).join('');
  return `<div class="vz"><h4>${m[0]} · 14일<small>지난 공고보다 ${m[5]}</small></h4>
   <svg class="d6-bc" viewBox="0 0 ${W} ${H+14}"><defs><linearGradient id="W6va" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2468F2" stop-opacity=".25"/><stop offset="1" stop-color="#2468F2" stop-opacity="0"/></linearGradient></defs>
    ${gr}<path class="ar" d="${ln(m[3])} L${X(13)} ${H-18} L${X(0)} ${H-18}Z" fill="url(#W6va)"/>
    <path class="ar" d="${ln(m[4])}" fill="none" stroke="#adb4bc" stroke-width="2" stroke-dasharray="4 5"/>
    <path class="lg" pathLength="1" d="${ln(m[3])}" fill="none" stroke="#2468F2" stroke-width="3" stroke-linejoin="round"/>
    ${m[3].map((v,i)=>`<circle class="pp" cx="${X(i)}" cy="${Y(v)}" r="${i===13?6:3.2}" fill="${i===13?'#2468F2':'#fff'}" stroke="#2468F2" stroke-width="2" style="animation-delay:${200+i*50}ms"/>`).join('')}
    <rect x="${X(13)-30}" y="${Y(m[3][13])-32}" width="60" height="20" rx="10" fill="#15181c"/><text x="${X(13)}" y="${Y(m[3][13])-18}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${m[1]}${m[2]===' / 10'?'/10':m[2]}</text>
    ${m[3].map((_,i)=>i%2?'':`<text x="${X(i)}" y="${H+10}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#adb4bc">${8+i}일</text>`).join('')}
   </svg><div class="d6-dl"><span><i style="background:#2468F2"></i>이번 공고</span><span><i style="background:#adb4bc"></i>지난 공고</span></div></div>`},
 w5:k=>{const all=k==='all',sel=all?-1:+k,X=v=>60+(v-60)/35*520,Y=v=>230-(v-60)/35*210;
  const band=`M${X(60)} ${Y(60+W6_BIG)} L${X(95-W6_BIG)} ${Y(95)} L${X(95)} ${Y(95)} L${X(95)} ${Y(95-W6_BIG)} L${X(60+W6_BIG)} ${Y(60)} L${X(60)} ${Y(60)}Z`;
  const ax=[60,70,80,90].map(v=>`<line x1="${X(v)}" x2="${X(v)}" y1="${Y(60)}" y2="${Y(95)}" stroke="#f0f2f5"/><line x1="${X(60)}" x2="${X(95)}" y1="${Y(v)}" y2="${Y(v)}" stroke="#f0f2f5"/><text x="${X(v)}" y="${Y(60)+16}" text-anchor="middle" font-size="10.5" font-weight="600" fill="#adb4bc">${v}</text><text x="${X(60)-8}" y="${Y(v)+4}" text-anchor="end" font-size="10.5" font-weight="600" fill="#adb4bc">${v}</text>`).join('');
  const pts=W6_HIRE.map((h,i)=>{const d=h[3]-h[2],big=Math.abs(d)>=W6_BIG,on=i===sel,r=on?13:big?10:7;
   return `<g class="pp" style="animation-delay:${i*60}ms"><circle cx="${X(h[2])}" cy="${Y(h[3])}" r="${r+3}" fill="${on?'#15181c':W6_DC(d)}"/><image href="${W6_I(h[1])}" x="${X(h[2])-r}" y="${Y(h[3])-r}" width="${r*2}" height="${r*2}" clip-path="url(#W6ck)" preserveAspectRatio="xMidYMid slice"/>
    <text x="${X(h[2])+r+7}" y="${Y(h[3])+4}" font-size="${on||big?12:10.5}" font-weight="${on||big?750:600}" fill="${on||big?'#15181c':'#858c96'}">${h[0]}${big?` ${d>0?'+':'−'}${Math.abs(d)}`:''}</text></g>`}).join('');
  return `<div class="vz"><h4>예측 ↔ 90일 평가<small>맞은 정도 ${W6_R} · 점선 = 예측 그대로</small></h4>
   <svg class="d6-bc" viewBox="0 0 640 256"><path d="${band}" fill="#2468F2" fill-opacity=".06"/>${ax}
    <line class="ar" x1="${X(60)}" y1="${Y(60)}" x2="${X(95)}" y2="${Y(95)}" stroke="#15181c" stroke-width="1.5" stroke-dasharray="4 4"/>
    <text x="${X(60)+260}" y="${Y(60)+34}" text-anchor="middle" font-size="11" font-weight="700" fill="#50575f">채용 때 예측</text>
    <text x="22" y="${Y(77)}" text-anchor="middle" font-size="11" font-weight="700" fill="#50575f" transform="rotate(-90 22 ${Y(77)})">90일 뒤 리더 평가</text>
    ${pts}</svg></div>`}
});

addIdea({no:'06',id:'s06',name:'함께 결정하고 보고 · 팀과 경영진',isNew:true,
  desc:'면접관 · 리더 · 경영진이 함께 정하고 보고하는 장면이에요. 궤도 · 깔때기 · 쌓은 막대 · 스파크라인 · 기울기로 보여 줘요',
  from:[['궤도','팀 궁합 궤도'],['깔때기','결정 깔때기'],['쌓은 막대 + 링','면접관 판정 모으기'],['스파크라인','이번 공고 리캡'],['기울기','입사 뒤 90일']],
  body:()=>`<div class="stage">${w1()}${w2()}${w3()}${w4()}${w5()}</div>`,
  init:sec=>{
    // 예측이 맞은 정도: 화면에 들어오면 0에서 올라가요
    const el=$('.d6-cn',sec);if(!el)return;el.textContent='0.00';
    const ob=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;ob.disconnect();const t0=performance.now();
      const f=t=>{const k=Math.min(1,(t-t0)/1100);el.textContent=(W6_R*(1-Math.pow(1-k,3))).toFixed(2);if(k<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),{threshold:.25});
    ob.observe(el);
  }});
