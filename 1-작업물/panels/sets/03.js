/* ══ 03 한 사람 깊게 · 역량과 성향 (윤태오) ══ */
addCSS(`
/* r1 역량 레이더 */
.a3-rw{position:relative;flex:1;display:grid;place-items:center;margin-top:.4em}
.a3-rw svg{width:100%;max-width:24em;height:auto;overflow:visible}
.a3-me{transform-origin:150px 128px;transition:transform 1.1s var(--sp),opacity .6s}
.pn:not(.in) .a3-me{transform:scale(.15) rotate(-30deg);opacity:0}
.a3-avg,.a3-req{transition:opacity .35s,stroke-dashoffset 1.4s var(--e)}
.pn:not(.in) .a3-avg{stroke-dashoffset:400;opacity:0}
.pn:not(.in) .a3-req{opacity:0}
.pn[data-p="r1"]:not(.a3-oavg) .a3-avg{opacity:0}
.pn[data-p="r1"]:not(.a3-oreq) .a3-req{opacity:0}
.a3-vx circle:last-child{transition:r .3s var(--sp)}
.a3-vx:hover circle:last-child{r:6.5}
.a3-tgl button{white-space:nowrap}
.a3-lg{display:flex;justify-content:center;gap:1.2em;margin-top:.5em}
.a3-lg .lgd{margin:0}
.a3-lg .k4{width:1.4em;border-radius:99px;background:linear-gradient(90deg,#ffa05a,#ffd66e,#78d778)}
.a3-lg .k5{width:1.4em;height:.55em;border-radius:99px;background:rgba(36,104,242,.16)}
.a3-lg .k6{width:1.4em;height:0;border-radius:0;border-top:1.5px dashed var(--ink)}

/* r2 성향 스펙트럼 */
.a3-sw{flex:1;display:grid;place-items:center;margin-top:.2em}
.a3-sw svg{width:100%;max-width:22em;height:auto;overflow:visible}
.a3-sl path{transition:stroke-dashoffset 1.2s var(--e),opacity .5s}
.pn:not(.in) .a3-sl path{stroke-dashoffset:100;opacity:0}
g.a3-sl:nth-of-type(2) path{transition-delay:.1s}g.a3-sl:nth-of-type(3) path{transition-delay:.2s}g.a3-sl:nth-of-type(4) path{transition-delay:.3s}g.a3-sl:nth-of-type(5) path{transition-delay:.4s}
.a3-ct{transition:transform .9s var(--sp),opacity .5s;transform-origin:150px 120px}
.pn:not(.in) .a3-ct{transform:scale(.6);opacity:0}
.a3-kw{display:flex;justify-content:center;flex-wrap:wrap;gap:.35em;margin-top:.5em}
.a3-kw button{display:inline-flex;align-items:center;gap:.45em;height:2.1em;padding:0 .9em;border-radius:99px;background:var(--soft);font-size:.6em;font-weight:500;color:var(--g1)}
.a3-kw button i{width:.6em;height:.6em;border-radius:50%}
.a3-kw button:hover{background:var(--ink);color:#fff}

/* r3 강점·약점 발산 막대 */
.a3-dw{display:flex;flex-direction:column;justify-content:space-between;flex:1;margin-top:.9em}
.a3-dr{position:relative;display:grid;grid-template-columns:5.6em 1fr 5em;align-items:center;gap:.9em;height:2.6em;padding:0 .3em}
.a3-dn b{display:block;font-size:.7em;font-weight:600}
.a3-dn small{display:block;font-size:.56em;color:var(--g2);font-weight:500;margin-top:.1em}
.a3-dt{position:relative;height:100%}
.a3-dt .a3-gl{position:absolute;top:0;bottom:0;width:0;border-left:1px dotted #dfe4ea}
.a3-dt .a3-c0{position:absolute;top:-.2em;bottom:-.2em;left:50%;width:.12em;margin-left:-.06em;background:var(--ink);border-radius:1em;z-index:1}
.a3-dt .a3-bl,.a3-dt .a3-br{position:absolute;top:50%;height:1.5em;transform:translateY(-50%)}
.a3-dt .a3-bl{border-radius:99px 0 0 99px;background:linear-gradient(90deg,rgba(255,168,119,0),rgba(255,168,119,.28))}
.a3-dt .a3-br{border-radius:0 99px 99px 0;background:linear-gradient(90deg,rgba(143,227,154,.3),rgba(143,227,154,0))}
.a3-dt .a3-db{position:absolute;top:50%;height:.95em;margin-top:-.475em;border-radius:0 99px 99px 0;background:linear-gradient(90deg,#c8ec98,#4cc76a 70%,#22a05a);box-shadow:0 .5em 1em -.45em rgba(34,160,90,.65);transform-origin:left center;transition:transform 1s var(--e);z-index:2}
.a3-dt .a3-db.neg{border-radius:99px 0 0 99px;background:linear-gradient(270deg,#ffd66e,#ffa877 60%,#ff8f6b);box-shadow:0 .5em 1em -.45em rgba(255,140,90,.6);transform-origin:right center}
.pn:not(.in) .a3-db{transform:scaleX(0)}
.a3-dt .a3-gp{position:absolute;top:50%;height:.95em;margin-top:-.475em;border-radius:0 99px 99px 0;background:repeating-linear-gradient(-45deg,rgba(255,143,107,.55) 0 .18em,rgba(255,143,107,.12) .18em .42em);box-shadow:inset 0 0 0 1px rgba(255,143,107,.6);transition:opacity .4s 1s;z-index:1}
.pn:not(.in) .a3-gp{opacity:0}
.a3-dt .a3-rq{position:absolute;top:50%;width:.55em;height:.55em;margin:-.275em 0 0 -.275em;transform:rotate(45deg);background:#fff;box-shadow:0 0 0 .13em var(--p1);z-index:3}
.a3-dt .a3-dv{position:absolute;top:50%;transform:translate(.35em,-50%);height:1.7em;min-width:2.4em;padding:0 .45em;border-radius:99px;background:#fff;color:var(--ink);font-size:.6em;font-weight:700;display:grid;place-items:center;box-shadow:inset 0 0 0 1.5px var(--ink),0 .4em .9em -.35em rgba(21,24,28,.35);z-index:4;transition:left 1s var(--e),opacity .4s .6s}
.a3-st .a3-dv{background:var(--ink);color:#fff;box-shadow:0 .4em .9em -.3em rgba(21,24,28,.5)}
.pn:not(.in) .a3-dv{left:50%!important;opacity:0}
.a3-tg{justify-self:end;display:inline-flex;align-items:center;gap:.35em;height:2em;padding:0 .8em;border-radius:99px;font-size:.58em;font-weight:600;white-space:nowrap}
.a3-tg svg{width:1em;height:1em;stroke-width:2.6}
.a3-tg.s{background:var(--ink);color:#fff}
.a3-tg.c{background:#fff4ec;color:#d9622b;box-shadow:inset 0 0 0 1.2px #ffb48a}
.a3-dr.a3-ck{background:linear-gradient(90deg,#fff8f3,#fff);border-radius:.55em}
.a3-dx{display:grid;grid-template-columns:5.6em 1fr 5em;gap:.9em;height:1.3em;padding:0 .3em}
.a3-dx div{position:relative}
.a3-dx em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.56em;color:var(--g3);font-weight:600;white-space:nowrap}
.a3-dx em.z{color:var(--ink);font-weight:700}
.lgd .a3-k7{width:1.4em;border-radius:99px;background:linear-gradient(90deg,#c8ec98,#22a05a)}
.lgd .a3-k8{width:.55em;height:.55em;border-radius:0;transform:rotate(45deg);background:#fff;box-shadow:0 0 0 .13em var(--p1)}

/* r4 업무 예측 게이지 */
.a3-gw{display:grid;grid-template-columns:repeat(3,1fr);gap:.55em;flex:1;margin-top:.8em;align-items:stretch}
.a3-gg{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.8em .5em .9em;border-radius:.8em;background:linear-gradient(180deg,#f7f9fb,#eef1f5);box-shadow:inset 0 0 0 1px #e8ecf0}
.a3-gg svg{width:100%;max-width:11em;height:auto;overflow:visible}
.a3-nd{transition:transform 1.4s var(--sp)}
.pn:not(.in) .a3-nd{transform:rotate(-90deg)!important}
.a3-ga{transition:stroke-dasharray 1.3s var(--e)}
.pn:not(.in) .a3-ga{stroke-dasharray:0 100!important}
.a3-gv{display:flex;flex-direction:column;align-items:center;margin-top:.2em}
.a3-gv b{font-size:1.9em;font-weight:600;letter-spacing:-.04em;line-height:1}
.a3-gv span{font-size:.7em;font-weight:600;margin-top:.45em}
.a3-gv small{font-size:.56em;color:var(--g2);font-weight:500;margin-top:.25em}
.a3-gv small.lo{color:#d9622b}
.a3-pf{display:flex;align-items:center;justify-content:space-between;margin-top:.7em}
.a3-pd{display:inline-flex;align-items:center;gap:.4em;height:2em;padding:0 .85em;border-radius:99px;box-shadow:inset 0 0 0 1.2px #c7ced6;font-size:.56em;font-weight:600;color:var(--g1);background-image:repeating-linear-gradient(-45deg,transparent 0 .3em,rgba(173,180,188,.12) .3em .6em)}
.a3-pd svg{width:1.1em;height:1.1em}
.lgd .a3-k9{width:0;height:0;border-radius:0;border:.35em solid transparent;border-top:.5em solid var(--ink);border-bottom:0}

/* r5 스스로 한 말 vs 실제 행동 */
.a3-mw{display:flex;flex-direction:column;flex:1;margin-top:.9em;gap:.2em}
.a3-mr{position:relative;display:grid;grid-template-columns:5.4em 1fr 14em;align-items:center;gap:1.2em;height:2.6em;padding:0 .5em}
.a3-mn b{display:block;font-size:.7em;font-weight:600}
.a3-mn small{display:block;font-size:.56em;color:var(--g2);font-weight:500;margin-top:.1em}
.a3-mt{position:relative;height:100%}
.a3-mt::before{content:'';position:absolute;left:0;right:0;top:50%;height:1px;background:#e6eaee}
.a3-mt .a3-tk{position:absolute;top:50%;width:.26em;height:.26em;border-radius:50%;background:#d5dbe1;transform:translate(-50%,-50%)}
.a3-mt .a3-rz{position:absolute;top:22%;bottom:22%;border-left:1.5px dashed rgba(36,104,242,.35)}
.a3-mt .a3-ml{position:absolute;top:50%;height:.32em;margin-top:-.16em;border-radius:99px;background:linear-gradient(90deg,#c9cfd6,#15181c);transform-origin:left center;transition:transform 1s var(--e) .2s}
.a3-mt .a3-ml.rv{background:linear-gradient(270deg,#c9cfd6,#15181c);transform-origin:right center}
.pn:not(.in) .a3-ml{transform:scaleX(0)}
.a3-mt .a3-ms,.a3-mt .a3-mo{position:absolute;top:50%;width:1.15em;height:1.15em;margin:-.575em 0 0 -.575em;border-radius:50%;z-index:2;transition:left 1s var(--e),opacity .4s,transform .3s var(--sp)}
.a3-mt .a3-ms{background:#fff;box-shadow:inset 0 0 0 .2em var(--ink),0 .35em .7em -.3em rgba(21,24,28,.4)}
.a3-mt .a3-mo{background:radial-gradient(circle at 35% 30%,#4a5058,#15181c 65%);box-shadow:0 0 0 .16em #fff,0 .45em .9em -.3em rgba(21,24,28,.55)}
.a3-mt .a3-ms:hover,.a3-mt .a3-mo:hover{transform:scale(1.35)}
.pn:not(.in) .a3-ms,.pn:not(.in) .a3-mo{left:50%!important;opacity:0}
.a3-mt .a3-md{position:absolute;top:-.15em;transform:translateX(-50%);font-style:normal;font-size:.56em;font-weight:700;color:#d9622b;white-space:nowrap;transition:opacity .4s 1s}
.pn:not(.in) .a3-md{opacity:0}
.a3-mb{justify-self:end;font-size:.58em;font-weight:600;color:var(--g2);white-space:nowrap}
.a3-mb.w{display:inline-flex;align-items:center;gap:.4em;height:2em;padding:0 .9em;border-radius:99px;background:var(--ink);color:#fff}
.a3-mb.w svg{width:1.05em;height:1.05em;stroke-width:2.4}
.a3-mr.lift{background:#fff;border-radius:.55em;margin:0 -.9em 0 -1.4em;padding:0 1.4em 0 1.9em;transform:rotate(-.6deg);box-shadow:0 .2em .5em rgba(21,24,28,.06),0 1.4em 2.6em -.6em rgba(21,24,28,.22);z-index:2}
.a3-mr.lift::before{content:'';position:absolute;left:-.2em;top:50%;width:.25em;height:55%;transform:translateY(-50%);border-radius:1em;background:var(--ink)}
.a3-mr.lift:hover{transform:rotate(-.6deg) translateY(-.15em)}
.a3-mx{display:grid;grid-template-columns:5.4em 1fr 14em;gap:1.2em;height:1.3em;padding:0 .5em}
.a3-mx div{position:relative}
.a3-mx em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.56em;color:var(--g3);font-weight:600}
.lgd .a3-ka{background:#fff;box-shadow:inset 0 0 0 .18em var(--ink)}
.lgd .a3-kb{background:var(--ink)}

/* ── 상세 창 큰 시각화 (rem) ── */
.a3-vr svg{display:block;width:100%;max-width:34rem;height:auto;margin:0 auto;overflow:visible}
.a3-vr .a3-me{animation:a3in .9s var(--sp) both}
@keyframes a3in{from{transform:scale(.2) rotate(-25deg);opacity:0}}
.a3-vs{display:flex;flex-direction:column;gap:.9rem}
.a3-vsr{display:grid;grid-template-columns:7.5rem 1fr 3rem;align-items:center;gap:1rem;padding:.5rem .75rem;border-radius:.75rem}
.a3-vsr.on{background:#f5f7fa;box-shadow:inset 0 0 0 1.5px var(--ink)}
.a3-vsr span{display:flex;align-items:center;gap:.5rem;font-size:.85rem;font-weight:650}
.a3-vsr span i{width:.7rem;height:.7rem;border-radius:50%}
.a3-vsr .t{position:relative;height:1.1rem;border-radius:99px;background:#eef1f4}
.a3-vsr .t i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;animation:a3w .9s var(--e) both}
@keyframes a3w{from{width:0}}
.a3-vsr b{font-size:1rem;font-weight:800;text-align:right;font-variant-numeric:tabular-nums}
.a3-vsx{display:grid;grid-template-columns:7.5rem 1fr 3rem;gap:1rem;padding:0 .75rem;font-size:.68rem;font-weight:650;color:var(--g3)}
.a3-vsx div{display:flex;justify-content:space-between}
.a3-vh{position:relative;display:flex;align-items:stretch;gap:.12rem;height:12rem;padding:0 2.5rem 0 2.25rem}
.a3-vh::before{content:'';position:absolute;left:2.25rem;right:2.5rem;top:50%;height:1.5px;background:var(--ink);z-index:1}
.a3-vh>div{position:relative;flex:1}
.a3-vh>div i{position:absolute;left:0;right:0;animation:a3h .6s var(--e) both}
.a3-vh>div i.up{bottom:50%;border-radius:.25rem .25rem 0 0;background:linear-gradient(0deg,#c8ec98,#4cc76a);transform-origin:bottom}
.a3-vh>div i.dn{top:50%;border-radius:0 0 .25rem .25rem;background:linear-gradient(180deg,#ffd66e,#ff9f6e);transform-origin:top}
.a3-vh>div i.me{background:var(--ink);box-shadow:0 .4rem 1rem -.3rem rgba(21,24,28,.6)}
@keyframes a3h{from{transform:scaleY(0)}}
.a3-vh .tg3{position:absolute;left:50%;transform:translateX(-50%);padding:.3rem .6rem;border-radius:99px;background:var(--ink);color:#fff;font-size:.72rem;font-weight:700;white-space:nowrap;z-index:2}
.a3-vh .ya{position:absolute;left:0;font-size:.68rem;font-weight:650;color:var(--g3);transform:translateY(-50%)}
.a3-vhl{display:flex;justify-content:space-between;padding:0 2.5rem 0 2.25rem;margin-top:.5rem;font-size:.68rem;font-weight:650;color:var(--g3)}
.a3-vg{display:grid;grid-template-columns:1.3fr 1fr;gap:1.5rem;align-items:center}
.a3-vg svg{width:100%;max-width:26rem;display:block;margin:0 auto;overflow:visible}
.a3-vg .a3-nd{animation:a3n 1.4s var(--sp) both}
@keyframes a3n{from{transform:rotate(-90deg)}}
.a3-vg3{display:flex;flex-direction:column;gap:.6rem}
.a3-vg3 div{display:grid;grid-template-columns:3rem 1fr 2.5rem;align-items:center;gap:.75rem;padding:.6rem .8rem;border-radius:.75rem;background:#f5f7fa;font-size:.82rem;font-weight:650}
.a3-vg3 div.on{background:#fff;box-shadow:inset 0 0 0 1.5px var(--ink)}
.a3-vg3 .t{position:relative;height:.5rem;border-radius:99px;background:#e6eaee}
.a3-vg3 .t i{position:absolute;left:0;top:0;bottom:0;border-radius:99px;background:linear-gradient(90deg,#ffa05a,#ffd66e,#78d778);background-size:var(--bw) 100%}
.a3-vg3 .t em{position:absolute;top:-.3rem;bottom:-.3rem;width:2px;background:var(--ink);border-radius:1px}
.a3-vg3 b{text-align:right;font-size:.95rem;font-weight:800}
.a3-vg3 p{grid-column:1/-1;font-size:.72rem;color:var(--g2);font-weight:550}
.a3-vq{display:grid;grid-template-columns:1fr 1fr;gap:.75rem}
.a3-vq>div{padding:1rem 1.1rem;border-radius:1rem;background:#f5f7fa;animation:pop .5s var(--sp) both}
.a3-vq>div+div{background:var(--ink);color:#fff;animation-delay:.1s}
.a3-vq small{display:flex;align-items:center;gap:.45rem;font-size:.72rem;font-weight:700;color:var(--g2)}
.a3-vq>div+div small{color:#9aa0a8}
.a3-vq small i{width:.75rem;height:.75rem;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 .16rem var(--ink)}
.a3-vq>div+div small i{background:#fff;box-shadow:none}
.a3-vq b{display:block;font-size:2rem;font-weight:800;letter-spacing:-.04em;margin-top:.3rem}
.a3-vq p{font-size:.9rem;font-weight:600;line-height:1.5;margin-top:.3rem}
.a3-vd{position:relative;height:4.5rem;margin:1.25rem 1rem 0}
.a3-vd::before{content:'';position:absolute;left:0;right:0;top:1.6rem;height:2px;background:#e6eaee}
.a3-vd .l{position:absolute;top:1.45rem;height:.45rem;border-radius:99px;background:linear-gradient(90deg,#c9cfd6,#15181c);animation:a3w .8s var(--e) both}
.a3-vd .l.rv{background:linear-gradient(270deg,#c9cfd6,#15181c)}
.a3-vd .p{position:absolute;top:1.6rem;width:1.6rem;height:1.6rem;margin:-.8rem 0 0 -.8rem;border-radius:50%;animation:pop .5s var(--sp) both}
.a3-vd .p.s{background:#fff;box-shadow:inset 0 0 0 .28rem var(--ink)}
.a3-vd .p.o{background:var(--ink);box-shadow:0 0 0 .25rem #fff,0 .5rem 1rem -.3rem rgba(21,24,28,.5)}
.a3-vd em{position:absolute;top:3rem;transform:translateX(-50%);font-style:normal;font-size:.68rem;font-weight:650;color:var(--g3)}
.a3-vd .gp{position:absolute;top:-.2rem;transform:translateX(-50%);padding:.2rem .55rem;border-radius:99px;background:#fff4ec;color:#d9622b;font-size:.72rem;font-weight:750;white-space:nowrap}
`+[0,1,2,3,4].map(i=>`.pn[data-p="r2"]:has(.a3-kw [data-t="${i}"]:hover) .a3-sl[data-t="${i}"]{opacity:1!important}`).join(''));

/* ── 데이터 ── */
const R3_ME=FLW.map(f=>f[1]), R3_AV=FLW.map(f=>f[2]);
const R3_TR=[['창의 · 탐색','#8b5cf6',78,'새 문제를 먼저 붙잡고 여러 가설을 세워요'],['정직 · 꼼꼼','#22c55e',61,'근거를 끝까지 확인하고 숫자를 다시 봐요'],['긍정 · 추진','#3b82f6',54,'막혀도 다음 시도로 빨리 넘어가요'],['강렬 · 주도','#f97316',42,'앞에서 끌기보다 맡은 부분을 깊게 파요'],['차분 · 조율','#eab308',37,'의견을 모으는 자리에서는 한발 물러나요']];
const R3_KW=[['호기심',0],['가설 세우기',0],['혼자 파고들기',3],['근거부터 보기',1],['숫자 다시 보기',1],['새 도구 먼저',2]];
const R3_DF=FLW.map((f,i)=>({n:f[0],v:f[1],a:f[2],d:f[1]-f[2],lo:RNG[i][3]-f[2],hi:RNG[i][4]-f[2],rq:REQ-f[2],i}));
const R3_STR=[...R3_DF].sort((a,b)=>b.d-a.d||b.v-a.v).slice(0,2).map(x=>x.i);
const R3_CHK=[...R3_DF].filter(x=>x.v<REQ).sort((a,b)=>a.d-b.d).slice(0,1).map(x=>x.i);
const R3_PR=[['성과',84,71,'맡은 일을 기한 안에 끝까지 해내는 정도'],['관계',62,66,'동료와 신뢰를 쌓고 갈등을 푸는 정도'],['적응',77,70,'바뀐 환경과 규칙에 빨리 맞추는 정도']];
const R3_SO=[['주도성',86,65,'“모임에서 늘 먼저 정리하는 편이에요”','Q3 · “결론은 팀장님이 내리셨어요”'],
 ['협업',81,63,'“여럿이 같이 할 때 더 잘해요”','Q4 · “제가 혼자 처리하는 게 빠르다고 생각했어요”'],
 ['꼼꼼함',72,79,'“세부보다 큰 그림을 먼저 봐요”','Q2 · 시간대 변환이 두 번 된 걸 찾았어요'],
 ['설득',70,73,'“말로 설득하는 건 자신 없어요”','Q3 · 근거 표를 먼저 보여 드렸어요'],
 ['끈기',77,81,'“한번 시작하면 끝을 봐요”','Q5 · 같은 실험을 다시 설계했어요'],
 ['학습',88,84,'“새 도구를 제일 먼저 써 봐요”','Q6 · 새 분석 도구를 먼저 도입했어요']];
const R3_GAP=15;

/* ── 레이더 그리기 (패널·상세 함께 써요) ── */
const R3_C=[150,128],R3_RR=96;
const R3_pt=(i,v)=>{const a=(-90+i*60)*Math.PI/180,r=Math.max(0,(v-30)/70*R3_RR);return [R3_C[0]+Math.cos(a)*r,R3_C[1]+Math.sin(a)*r]};
const R3_poly=vals=>vals.map((v,i)=>R3_pt(i,v).map(n=>n.toFixed(1)).join(',')).join(' ');
function R3_radar(pre,sel,big){
  const [cx,cy]=R3_C;
  const rings=[40,50,60,70,80,90,100].map(v=>`<polygon points="${R3_poly(Array(6).fill(v))}" fill="${v===100?'#fbfcfd':'none'}" stroke="${v%20===10?'#e3e7ec':'#eef1f4'}" stroke-width="${v===100?1.2:.8}"/>`).join('');
  const axes=FLW.map((f,i)=>{const [x,y]=R3_pt(i,100);return `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${i===sel?'#15181c':'#e3e7ec'}" stroke-width="${i===sel?1.4:.8}" ${i===sel?'stroke-dasharray="2 3"':''}/>`}).join('');
  const ticks=FLW.map((f,i)=>[45,55,65,75,85,95].map(v=>{const a=(-90+i*60)*Math.PI/180,[x,y]=R3_pt(i,v),nx=-Math.sin(a)*2,ny=Math.cos(a)*2;return `<line x1="${x-nx}" y1="${y-ny}" x2="${x+nx}" y2="${y+ny}" stroke="#d5dbe1" stroke-width=".7"/>`}).join('')).join('');
  const rl=[50,70,90].map(v=>{const [x,y]=R3_pt(0,v);return `<text x="${x+3}" y="${y+3}" font-size="6.5" font-weight="600" fill="#adb4bc">${v}</text>`}).join('');
  const blobs=R3_ME.map((v,i)=>{const [x,y]=R3_pt(i,v);return `<circle cx="${x}" cy="${y}" r="${26+(v-60)*.9}" fill="${heat(v)}"/>`}).join('');
  const verts=R3_ME.map((v,i)=>{const [x,y]=R3_pt(i,v);const on=i===sel;
    return `<g class="${big?'':'hv '}a3-vx"${big?'':T(`<b>${v}</b>${FLW[i][0]} · 공고 평균 ${R3_AV[i]} · 요구 ${REQ}`)+` data-d="r1:${i}"`}><circle cx="${x}" cy="${y}" r="13" fill="transparent"/><circle cx="${x}" cy="${y}" r="${on?6.5:4.6}" fill="${on?'#15181c':'#fff'}" stroke="#15181c" stroke-width="2"/></g>`}).join('');
  const labels=FLW.map((f,i)=>{const a=(-90+i*60)*Math.PI/180,c=Math.cos(a),lx=cx+c*(R3_RR+16),ly=cy+Math.sin(a)*(R3_RR+16)+(Math.sin(a)>.5?6:Math.sin(a)<-.5?-6:0),anc=c>.3?'start':c<-.3?'end':'middle';const lo=f[1]<REQ;
    return `<g pointer-events="none"><text x="${lx}" y="${ly}" text-anchor="${anc}" font-size="${i===sel?17:14.5}" font-weight="650" fill="${lo?'#d9622b':'#15181c'}">${f[1]}</text><text x="${lx}" y="${ly+11}" text-anchor="${anc}" font-size="8.5" font-weight="500" fill="#6b727b">${f[0]}${lo?' · 요구 아래':''}</text></g>`}).join('');
  return `<svg viewBox="0 0 300 262">
   <defs><clipPath id="${pre}c"><polygon points="${R3_poly(R3_ME)}"/></clipPath>
    <filter id="${pre}b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="13"/></filter>
    <filter id="${pre}s" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="8" flood-color="#15181c" flood-opacity=".16"/></filter>
    <radialGradient id="${pre}g"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
   ${rings}${axes}${ticks}${rl}
   <polygon class="a3-req" points="${R3_poly(Array(6).fill(REQ))}" fill="none" stroke="#2468F2" stroke-opacity=".16" stroke-width="7" stroke-linejoin="round"/>
   <g class="a3-me"><polygon points="${R3_poly(R3_ME)}" fill="#fff" filter="url(#${pre}s)"/>
    <g clip-path="url(#${pre}c)"><rect x="40" y="20" width="220" height="220" fill="${heat(70)}" opacity=".55"/><g filter="url(#${pre}b)">${blobs}<circle cx="${cx}" cy="${cy}" r="22" fill="url(#${pre}g)"/></g></g>
    <polygon points="${R3_poly(R3_ME)}" fill="none" stroke="#15181c" stroke-width="1.6" stroke-linejoin="round"/></g>
   <polygon class="a3-avg" points="${R3_poly(R3_AV)}" fill="none" stroke="#15181c" stroke-width="1.2" stroke-dasharray="3.5 3" stroke-opacity=".7" stroke-linejoin="round"/>
   ${verts}${labels}
   <circle cx="${cx}" cy="${cy}" r="2.4" fill="#15181c"/>
  </svg>`;
}

/* ── r1 역량 레이더 ── */
function r1(){
  return `<section class="pn a3-oavg a3-oreq" data-p="r1">
   <div class="ph">${si(IC.star,'i ic')}<h3>역량 레이더</h3><div class="r"><div class="tg a3-tgl"><button class="on" data-o="avg">평균 겹치기</button><button class="on" data-o="req">요구 겹치기</button></div></div></div>
   <div class="a3-rw">${R3_radar('a3r',-1,false)}</div>
   <div class="a3-lg"><span class="lgd"><i class="k4"></i>윤태오</span><span class="lgd"><i class="k6"></i>공고 평균</span><span class="lgd"><i class="k5"></i>요구 ${REQ}</span></div>
  </section>`;
}

/* ── r2 성향 스펙트럼 ── */
function r2(){
  const cx=150,cy=120,r0=56,seg=72,gap=6;
  const arcs=R3_TR.map((t,i)=>{const w=8+t[2]*.3,rm=r0+w/2,cap=(w/2)/rm*180/Math.PI,a0=-90+i*seg+gap/2+cap,a1=-90+(i+1)*seg-gap/2-cap;
    const P=a=>[cx+Math.cos(a*Math.PI/180)*rm,cy+Math.sin(a*Math.PI/180)*rm];const [x0,y0]=P(a0),[x1,y1]=P(a1);
    const am=(a0+a1)/2*Math.PI/180,lr=r0+w+12,c=Math.cos(am),lx=cx+c*lr,ly=cy+Math.sin(am)*lr+(Math.sin(am)>.5?8:0),anc=c>.25?'start':c<-.25?'end':'middle';
    const d=`M${x0.toFixed(1)} ${y0.toFixed(1)} A${rm.toFixed(1)} ${rm.toFixed(1)} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    return `<linearGradient id="a3sg${i}" gradientUnits="userSpaceOnUse" x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}"><stop offset="0" stop-color="${t[1]}" stop-opacity=".45"/><stop offset="1" stop-color="${t[1]}"/></linearGradient>
     <g class="hv a3-sl" data-t="${i}" data-d="r2:${i}"${T(`<b>${t[2]}%</b>${t[0]} · ${t[3]}`)}><path d="${d}" pathLength="100" stroke-dasharray="100 100" fill="none" stroke="url(#a3sg${i})" stroke-width="${w}" stroke-linecap="round" filter="url(#a3ss)"/>
     <text x="${lx}" y="${ly}" text-anchor="${anc}" font-size="${i?11:13}" font-weight="700" fill="#15181c">${t[2]}<tspan font-size="7" font-weight="600" fill="#858c96">%</tspan></text><text x="${lx}" y="${ly+10}" text-anchor="${anc}" font-size="7.5" font-weight="500" fill="#6b727b">${t[0]}</text></g>`}).join('');
  return `<section class="pn" data-p="r2">
   <div class="ph">${si(IC.heart,'i ic')}<h3>성향 스펙트럼</h3><div class="r"><span class="flt"><i style="width:.65em;height:.65em;border-radius:50%;background:${R3_TR[0][1]}"></i>창의 · 탐색</span></div></div>
   <div class="a3-sw"><svg viewBox="0 0 300 236">
    <defs><filter id="a3ss" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="3" stdDeviation="3.5" flood-color="#15181c" flood-opacity=".14"/></filter>
     <filter id="a3sc" x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="5" stdDeviation="7" flood-color="#15181c" flood-opacity=".14"/></filter>
     <clipPath id="a3sp"><circle cx="${cx}" cy="${cy-17}" r="15"/></clipPath>
     <radialGradient id="a3sr" cx="50%" cy="35%"><stop offset="0" stop-color="#f6f2ff"/><stop offset="1" stop-color="#fff"/></radialGradient></defs>
    <circle cx="${cx}" cy="${cy}" r="${r0-5}" fill="none" stroke="#dfe4ea" stroke-width="1" stroke-dasharray="1 3.2"/>
    ${arcs}
    <g class="a3-ct"><circle cx="${cx}" cy="${cy}" r="${r0-10}" fill="url(#a3sr)" filter="url(#a3sc)"/>
     <circle cx="${cx}" cy="${cy-17}" r="17" fill="#fff" stroke="${R3_TR[0][1]}" stroke-width="1.6"/>
     <image href="../sheet2/img/c1.jpg" x="${cx-15}" y="${cy-32}" width="30" height="30" clip-path="url(#a3sp)" preserveAspectRatio="xMidYMid slice"/>
     <text x="${cx}" y="${cy+12}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15181c">낯선 문제를</text>
     <text x="${cx}" y="${cy+23}" text-anchor="middle" font-size="8.6" font-weight="700" fill="#15181c">즐기는 탐색가</text></g>
   </svg></div>
   <div class="a3-kw">${R3_KW.map(k=>`<button class="hv" data-t="${k[1]}" data-d="r2:${k[1]}"${T(`<b>${k[0]}</b>${R3_TR[k[1]][0]}에서 나와요`)}><i style="background:${R3_TR[k[1]][1]}"></i>${k[0]}</button>`).join('')}</div>
  </section>`;
}

/* ── r3 강점·약점 발산 막대 ── */
const R3_X=d=>50+Math.max(-10,Math.min(10,d))/10*50;
function r3(){
  const rows=R3_DF.map(f=>{const st=R3_STR.includes(f.i),ck=R3_CHK.includes(f.i),neg=f.d<0;
    const gp=f.v<REQ?`<i class="a3-gp" style="left:${R3_X(f.d)}%;width:${R3_X(f.rq)-R3_X(f.d)}%"></i>`:'';
    return `<div class="a3-dr hv ${st?'a3-st':''} ${ck?'a3-ck':''}" data-d="r3:${f.i}"${T(`<b>${f.d>=0?'+':''}${f.d}</b>${f.n} ${f.v} · 공고 평균 ${f.a}${f.v<REQ?' · 요구까지 '+(REQ-f.v):''}`)}>
     <div class="a3-dn"><b>${f.n}</b><small>${f.v} · 평균 ${f.a}</small></div>
     <div class="a3-dt">${[-5,5].map(v=>`<i class="a3-gl" style="left:${R3_X(v)}%"></i>`).join('')}<i class="a3-bl" style="left:${R3_X(f.lo)}%;width:${50-R3_X(f.lo)}%"></i><i class="a3-br" style="left:50%;width:${R3_X(f.hi)-50}%"></i>
      <i class="a3-db ${neg?'neg':''}" style="left:${neg?R3_X(f.d):50}%;width:${Math.abs(R3_X(f.d)-50)}%"></i>${gp}<i class="a3-c0"></i><i class="a3-rq" style="left:${R3_X(f.rq)}%"></i>
      <span class="a3-dv" style="left:${R3_X(f.d)}%">${f.d>=0?'+':''}${f.d}</span></div>
     ${st?`<span class="a3-tg s">${si(IC.up)}강점</span>`:ck?`<span class="a3-tg c">${si(IC.srch)}확인할 것</span>`:'<span></span>'}</div>`}).join('');
  return `<section class="pn" data-p="r3">
   <div class="ph">${si(IC.flt,'i ic')}<h3>강점과 확인할 것</h3><div class="r"><span class="lgd"><i class="a3-k7"></i>평균과 차이</span><span class="lgd"><i class="a3-k8"></i>요구 ${REQ}</span></div></div>
   <div class="a3-dw">${rows}<div class="a3-dx"><span></span><div>${[-10,-5,0,5,10].map(v=>`<em class="${v?'':'z'}" style="left:${R3_X(v)}%">${v?(v>0?'+':'')+v:'공고 평균'}</em>`).join('')}</div><span></span></div></div>
  </section>`;
}

/* ── r4 업무 예측 게이지 ── */
function R3_gauge(p,i,pre,big){
  const cx=70,cy=72,R=52,A=t=>Math.PI+t/100*Math.PI,P=(t,r)=>[cx+Math.cos(A(t))*r,cy+Math.sin(A(t))*r];
  const arc=(r,t0=0,t1=100)=>{const [x0,y0]=P(t0,r),[x1,y1]=P(t1,r);return `M${x0.toFixed(1)} ${y0.toFixed(1)} A${r} ${r} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`};
  const tk=[];for(let t=0;t<=100;t+=5){const mj=t%25===0,[x0,y0]=P(t,R+7),[x1,y1]=P(t,R+(mj?12:9.5));tk.push(`<line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y1}" stroke="${mj?'#858c96':'#d5dbe1'}" stroke-width="${mj?1:.7}" stroke-linecap="round"/>`)}
  const [ax0,ay0]=P(p[2],R-8),[ax1,ay1]=P(p[2],R+6),[tx,ty]=P(p[2],R-19);
  const tri=(()=>{const a=A(p[2]),bx=cx+Math.cos(a)*(R+7),by=cy+Math.sin(a)*(R+7),nx=-Math.sin(a)*3,ny=Math.cos(a)*3,ox=Math.cos(a)*5,oy=Math.sin(a)*5;return `${bx+nx+ox},${by+ny+oy} ${bx-nx+ox},${by-ny+oy} ${bx},${by}`})();
  const band=big?`<path d="${arc(R+18,p[2]-8,p[2]+8)}" fill="none" stroke="#15181c" stroke-opacity=".08" stroke-width="6" stroke-linecap="round"/><text x="${P(p[2],R+27)[0]}" y="${P(p[2],R+27)[1]}" text-anchor="middle" font-size="5.5" font-weight="600" fill="#858c96">전형 범위</text>`:'';
  const ends=`<text x="${cx-R}" y="${cy+11}" text-anchor="middle" font-size="6" font-weight="600" fill="#adb4bc">0</text><text x="${cx+R}" y="${cy+11}" text-anchor="middle" font-size="6" font-weight="600" fill="#adb4bc">100</text>`;
  return `<svg viewBox="${big?'-8 -14 156 102':'0 2 140 82'}">
   <defs><linearGradient id="${pre}g${i}" gradientUnits="userSpaceOnUse" x1="${cx-R}" y1="0" x2="${cx+R}" y2="0"><stop offset="0" stop-color="#ffa05a"/><stop offset=".55" stop-color="#ffd66e"/><stop offset="1" stop-color="#78d778"/></linearGradient>
    <filter id="${pre}n${i}" x="-60%" y="-60%" width="220%" height="220%"><feDropShadow dx="0" dy="2" stdDeviation="1.6" flood-color="#15181c" flood-opacity=".3"/></filter></defs>
   ${band}${tk.join('')}
   <path d="${arc(R)}" fill="none" stroke="#e6eaee" stroke-width="10" stroke-linecap="round"/>
   <path class="a3-ga" d="${arc(R)}" pathLength="100" style="stroke-dasharray:${p[1]} 100" fill="none" stroke="url(#${pre}g${i})" stroke-width="10" stroke-linecap="round"/>
   <line x1="${ax0}" y1="${ay0}" x2="${ax1}" y2="${ay1}" stroke="#15181c" stroke-width="1.3" stroke-dasharray="1.6 1.4"/>
   <polygon points="${tri}" fill="#15181c"/>
   ${big?`<text x="${tx}" y="${ty+2}" text-anchor="middle" font-size="6" font-weight="700" fill="#15181c">평균 ${p[2]}</text>`:''}
   ${ends}
   <g transform="translate(${cx} ${cy})" filter="url(#${pre}n${i})"><g class="a3-nd" style="transform:rotate(${(p[1]-50)*1.8}deg)"><path d="M-2.6 0 L0 -${R-12} L2.6 0 Z" fill="#15181c"/></g><circle r="6" fill="#15181c"/><circle r="2.2" fill="#fff"/></g>
  </svg>`;
}
function r4(){
  const cards=R3_PR.map((p,i)=>{const df=p[1]-p[2];return `<div class="a3-gg hv" data-d="r4:${i}"${T(`<b>${p[1]}</b>${p[0]} 예측 · 전형 평균 ${p[2]} · ${p[3]}`)}>${R3_gauge(p,i,'a3g',false)}
    <div class="a3-gv"><b>${p[1]}</b><span>${p[0]}</span><small class="${df<0?'lo':''}">평균 ${p[2]} · ${df>=0?'+':''}${df}</small></div></div>`}).join('');
  return `<section class="pn" data-p="r4">
   <div class="ph">${si(IC.bulb,'i ic')}<h3>업무 예측</h3><div class="r"><span class="flt">입사 후 1년</span></div></div>
   <div class="a3-gw">${cards}</div>
   <div class="a3-pf"><span class="a3-pd">${si('<circle cx="12" cy="12" r="8"/><path d="M12 8v4.5M12 15.5v.5"/>')}예측 · 확정 아님</span><span class="lgd"><i class="a3-k9"></i>전형 평균</span></div>
  </section>`;
}

/* ── r5 스스로 한 말 vs 실제 행동 ── */
const R3_XD=v=>(v-40)/60*100;
function r5(){
  const rows=R3_SO.map((s,i)=>{const df=s[2]-s[1],ad=Math.abs(df),lift=ad>=R3_GAP,lo=Math.min(s[1],s[2]),hi=Math.max(s[1],s[2]),rv=s[2]<s[1];
    return `<div class="a3-mr hv ${lift?'lift':''}" data-d="r5:${i}"${T(`<b>차이 ${ad}</b>${s[0]} · 스스로 ${s[1]} · 관찰 ${s[2]}`)}>
     <div class="a3-mn"><b>${s[0]}</b><small>스스로 ${s[1]} · 관찰 ${s[2]}</small></div>
     <div class="a3-mt">${[40,50,60,70,80,90,100].map(v=>`<i class="a3-tk" style="left:${R3_XD(v)}%"></i>`).join('')}<i class="a3-rz" style="left:${R3_XD(REQ)}%"></i>
      <i class="a3-ml ${rv?'rv':''}" style="left:${R3_XD(lo)}%;width:${R3_XD(hi)-R3_XD(lo)}%"></i>
      ${lift?`<em class="a3-md" style="left:${(R3_XD(lo)+R3_XD(hi))/2}%">${df>0?'+':'−'}${ad}</em>`:''}
      <i class="a3-ms hv" style="left:${R3_XD(s[1])}%"${T(`<b>${s[1]}</b>스스로 한 말 · ${s[3]}`)} data-d="r5:${i}"></i>
      <i class="a3-mo hv" style="left:${R3_XD(s[2])}%"${T(`<b>${s[2]}</b>실제 행동 · ${s[4]}`)} data-d="r5:${i}"></i></div>
     ${lift?`<span class="a3-mb w">${si(IC.chat)}어긋나요 · 2차에서 물어봐요</span>`:`<span class="a3-mb">차이 ${ad}</span>`}</div>`}).join('');
  return `<section class="pn wide" data-p="r5">
   <div class="ph">${si(IC.swap,'i ic')}<h3>스스로 한 말과 실제 행동</h3><div class="r"><span class="lgd"><i class="a3-ka"></i>스스로 한 말</span><span class="lgd"><i class="a3-kb"></i>실제 행동</span><span class="lgd"><i class="k3"></i>요구 ${REQ}</span><span class="flt" style="margin-left:.6em">자기 보고 · 영상 6개</span></div></div>
   <div class="a3-mw">${rows}<div class="a3-mx"><span></span><div>${[40,50,60,70,80,90,100].map(v=>`<em style="left:${R3_XD(v)}%">${v}</em>`).join('')}</div><span></span></div></div>
  </section>`;
}

/* ── 상세 ── */
Object.assign(D,{
 r1:k=>{const i=+k,f=FLW[i];return {t:'역량 레이더 · 윤태오',s:`${f[0]} ${f[1]}점 · 공고 평균 ${f[2]} · 요구 ${REQ}`,
  h:pipe(['역검 214문항 · 영상 답변 6개',['역량 6개 점수']],['6개 축에 점수를 찍고 이어 영역 만들기',['평균은 점선','요구 70은 링']],['분석력 82가 가장 멀리 뻗어요',['협업 64 · 요구 링 안쪽']])
   +tbl(['역량','윤태오 점수','점'],FLW.map((x,j)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· 평균 ${x[2]}</small>`,x[1],x[1],j===i]),100)}},
 r2:k=>{const i=+k,t=R3_TR[i];return {t:'성향 스펙트럼 · 윤태오',s:`${t[0]} · 가까운 정도 ${t[2]}%`,
  h:pipe(['역검 성향 문항 · 영상 말투',['다섯 성향']],['성향마다 가까운 정도를 조각 두께로',['두꺼울수록 가까워요']],['낯선 문제를 즐기는 탐색가',['창의 · 탐색 78%','차분 · 조율 37%']])
   +tbl(['성향','가까운 정도','%'],R3_TR.map((x,j)=>[`<span style="display:inline-flex;align-items:center;gap:.5rem"><i style="width:.55rem;height:.55rem;border-radius:50%;background:${x[1]}"></i>${x[0]}</span>`,x[2],x[2],j===i]),100)}},
 r3:k=>{const f=R3_DF[+k];return {t:'강점과 확인할 것',s:`${f.n} · 공고 평균보다 ${f.d>=0?'+':''}${f.d}`,
  h:pipe(['윤태오 점수 · 48명 공고 평균',['역량 6개']],['윤태오 − 공고 평균',['0을 가운데 두고 좌우로','요구 70 위치 표시']],[`강점 ${R3_STR.map(j=>FLW[j][0]).join(' · ')}`,[`확인할 것 ${R3_CHK.map(j=>FLW[j][0]).join(' · ')}`]])
   +tbl(['역량','공고 평균과 차이','점'],R3_DF.map(x=>[x.n+` <small style="color:var(--g3);font-weight:600">· ${x.v} / 평균 ${x.a}</small>`,Math.max(0,x.d),(x.d>=0?'+':'')+x.d,x.i===f.i]),10)}},
 r4:k=>{const p=R3_PR[+k];return {t:'업무 예측 · 윤태오',s:`${p[0]} ${p[1]} · 전형 평균 ${p[2]} · 예측이에요`,
  h:pipe(['역량 6개 · 성향 5개',['영상 답변 6개']],['입사 후 1년 행동을 세 갈래로 예측',['같은 직무 전형 평균과 비교']],['성과 84 · 적응 77',['관계 62 · 평균보다 4 낮아요']])
   +tbl(['예측','윤태오','점'],R3_PR.map((x,j)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· 전형 평균 ${x[2]}</small>`,x[1],x[1],j===+k]),100)}},
 r5:k=>{const s=R3_SO[+k],ad=Math.abs(s[2]-s[1]);return {t:'스스로 한 말과 실제 행동',s:`${s[0]} · 스스로 ${s[1]} · 관찰 ${s[2]}`,
  h:pipe(['자기 보고 40문항 · 영상 답변 6개',['항목 6개']],['같은 항목을 스스로 점수와 관찰 점수로',[`차이 ${R3_GAP} 이상이면 어긋남`]],[`어긋남 ${R3_SO.filter(x=>Math.abs(x[2]-x[1])>=R3_GAP).length}개`,R3_SO.filter(x=>Math.abs(x[2]-x[1])>=R3_GAP).map(x=>x[0]+' · 2차에서 물어봐요')])
   +tbl(['항목','차이','점'],R3_SO.map((x,j)=>[x[0]+` <small style="color:var(--g3);font-weight:600">· ${x[1]} → ${x[2]}</small>`,Math.abs(x[2]-x[1]),Math.abs(x[2]-x[1]),j===+k]),25)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 r1:k=>{const i=+k,f=FLW[i];return `<div class="vz"><h4>${f[0]} · 여섯 역량 안에서<small>공고 평균 점선 · 요구 ${REQ} 링</small></h4><div class="a3-vr">${R3_radar('a3v',i,true)}</div></div>`},
 r2:k=>{const i=+k;return `<div class="vz"><h4>다섯 성향 · 가까운 정도<small>윤태오</small></h4><div class="a3-vs">${R3_TR.map((t,j)=>`<div class="a3-vsr ${j===i?'on':''}"><span><i style="background:${t[1]}"></i>${t[0]}</span><div class="t"><i style="width:${t[2]}%;background:linear-gradient(90deg,${t[1]}33,${t[1]});box-shadow:0 .4rem .9rem -.4rem ${t[1]};animation-delay:${j*80}ms"></i></div><b>${t[2]}</b></div>`).join('')}
   <div class="a3-vsx"><span></span><div><span>0</span><span>50</span><span>100</span></div><span></span></div></div><div class="quote"><b>${R3_TR[i][0]}</b>${R3_TR[i][3]}</div></div>`},
 r3:k=>{const f=R3_DF[+k],v=spread(f.a,RNG[f.i][3],RNG[f.i][4]).map(x=>x-f.a).sort((a,b)=>a-b),mx=Math.max(...v.map(Math.abs),Math.abs(f.d),1);
  let mi=0;v.forEach((x,j)=>{if(Math.abs(x-f.d)<Math.abs(v[mi]-f.d))mi=j});v[mi]=f.d;const above=v.filter(x=>x>f.d).length;
  const bars=v.map((x,j)=>{const h=Math.max(1.5,Math.abs(x)/mx*48);return `<div>${j===mi?`<span class="tg3" style="bottom:calc(50% + ${h}% + .4rem)">윤태오 ${f.d>=0?'+':''}${f.d}</span>`:''}<i class="${x>=0?'up':'dn'} ${j===mi?'me':''}" style="height:${h}%;animation-delay:${j*12}ms"></i></div>`}).join('');
  return `<div class="vz"><h4>${f.n} · 48명이 공고 평균에서 떨어진 정도<small>윤태오보다 위 ${above}명</small></h4><div class="a3-vh"><span class="ya" style="top:2%">+${mx}</span><span class="ya" style="top:50%">0</span><span class="ya" style="top:98%">−${mx}</span>${bars}</div><div class="a3-vhl"><span>평균보다 아래</span><span>평균보다 위</span></div></div>`},
 r4:k=>{const i=+k,p=R3_PR[i];return `<div class="vz"><h4>${p[0]} 예측<small>예측 · 확정 아님</small></h4><div class="a3-vg"><div>${R3_gauge(p,i,'a3vg',true)}</div>
   <div class="a3-vg3">${R3_PR.map((x,j)=>`<div class="${j===i?'on':''}"><span>${x[0]}</span><div class="t"><i style="width:${x[1]}%;--bw:${10000/x[1]}%"></i><em style="left:${x[2]}%"></em></div><b>${x[1]}</b><p>${x[3]} · 전형 평균 ${x[2]}</p></div>`).join('')}</div></div></div>`},
 r5:k=>{const s=R3_SO[+k],df=s[2]-s[1],ad=Math.abs(df),lo=Math.min(s[1],s[2]),hi=Math.max(s[1],s[2]),X=v=>(v-40)/60*100;
  return `<div class="vz"><h4>${s[0]} · 스스로 한 말과 실제 행동<small>차이 ${ad}${ad>=R3_GAP?' · 2차에서 물어봐요':''}</small></h4>
   <div class="a3-vq"><div><small><i></i>스스로 한 말 · 자기 보고</small><b>${s[1]}</b><p>${s[3]}</p></div><div><small><i></i>실제 행동 · 영상 답변</small><b>${s[2]}</b><p>${s[4]}</p></div></div>
   <div class="a3-vd"><i class="l ${df<0?'rv':''}" style="left:${X(lo)}%;width:${X(hi)-X(lo)}%"></i>${ad>=R3_GAP?`<span class="gp" style="left:${(X(lo)+X(hi))/2}%">${df>0?'+':'−'}${ad}</span>`:''}<i class="p s" style="left:${X(s[1])}%"></i><i class="p o" style="left:${X(s[2])}%;animation-delay:.12s"></i>${[40,50,60,70,80,90,100].map(v=>`<em style="left:${X(v)}%">${v}</em>`).join('')}</div></div>`}
});

addIdea({no:'03',id:'s03',name:'한 사람 깊게 · 역량과 성향',isNew:true,
  desc:'윤태오 한 명의 역량 · 성향 · 차이 · 예측 · 말과 행동을 다섯 가지 그림으로 깊게 봐요',
  from:[['레이더','역량 레이더'],['도넛 조각','성향 스펙트럼'],['발산 막대','강점과 확인할 것'],['반원 게이지','업무 예측'],['덤벨','말과 행동']],
  body:()=>`<div class="stage">${r1()}${r2()}${r3()}${r4()}${r5()}</div>`,
  init:sec=>{
    sec.addEventListener('click',e=>{const b=e.target.closest('.a3-tgl button');if(!b)return;
      const pn=b.closest('.pn');b.classList.toggle('on');pn.classList.toggle('a3-o'+b.dataset.o,b.classList.contains('on'))});
  }});
