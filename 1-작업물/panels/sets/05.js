/* ══ 05 근거와 면접 · 왜 그렇게 봤나 ══
   u1 근거 사슬 · u2 키워드 버블 · u3 와플 응답 패턴 · u4 목소리 곡선 · u5 면접 순서 타임라인 */
addCSS(`
/* u1 근거 사슬 */
.c5-hd,.c5-ch{display:grid;grid-template-columns:12.5em 1fr 15em 1fr 2.4fr}
.c5-hd{margin-top:.9em}
.c5-hd span{display:flex;align-items:center;gap:.55em;font-size:.6em;font-weight:600;color:var(--g2)}
.c5-hd span i{width:1.8em;height:1.8em;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.95em;font-weight:700;color:var(--ink);background:var(--soft)}
.c5-ch{height:18em;margin-top:.5em}
.c5-col{display:grid;min-width:0}
.c5-j{grid-template-rows:repeat(3,1fr)}
.c5-s,.c5-q{grid-template-rows:repeat(4,1fr)}
.c5-lk{width:100%;height:100%;overflow:visible}
.c5-jc,.c5-sc{position:relative;align-self:center;border-radius:.8em;background:linear-gradient(180deg,#fff,#f8fafc);box-shadow:inset 0 0 0 1px var(--ln),0 .2em .4em rgba(21,24,28,.03),0 1em 1.8em -1.3em rgba(21,24,28,.38)}
.c5-jc{display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.7em;padding:.65em .8em .65em .65em}
.c5-sv{width:2.9em;height:2.9em;border-radius:.75em;display:grid;place-items:center;font-size:.85em;font-weight:700;letter-spacing:-.03em;background:radial-gradient(circle at 30% 22%,rgba(255,255,255,.75),rgba(255,255,255,0) 60%),var(--h);box-shadow:0 .6em 1.1em -.5em var(--h),inset 0 0 0 1px rgba(255,255,255,.5)}
.c5-jc b{display:block;font-size:.78em;font-weight:600}
.c5-jc small{display:block;font-size:.6em;color:var(--g2);font-weight:500;margin-top:.25em}
.c5-jc>em{font-style:normal;font-size:.54em;font-weight:600;color:var(--g1);padding:.35em .7em;border-radius:99px;background:var(--soft);white-space:nowrap}
.c5-sc{display:grid;grid-template-columns:4.4em 1fr;align-items:center;gap:.7em;padding:.4em .7em .4em .4em}
.c5-sc>div{min-width:0}
.c5-sc small{display:block;font-size:.54em;color:var(--g2);font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.c5-sc b{display:block;font-size:.66em;font-weight:600;line-height:1.3;margin-top:.2em}
.c5-th{position:relative;display:block;height:3em;border-radius:.55em;overflow:hidden;background:#2a3038}
.c5-th img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.85) contrast(1.05)}
.c5-th::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,24,28,0) 30%,rgba(21,24,28,.72))}
.c5-th i{position:absolute;left:50%;top:40%;z-index:1;width:1.3em;height:1.3em;transform:translate(-50%,-50%);border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.92);box-shadow:0 .3em .7em -.2em rgba(0,0,0,.5)}
.c5-th i svg{width:.6em;height:.6em;fill:var(--ink);stroke:none;margin-left:.08em}
.c5-th em{position:absolute;left:.5em;bottom:.45em;z-index:1;font-style:normal;font-size:.5em;font-weight:700;color:#fff;padding:.2em .55em;border-radius:99px;background:rgba(21,24,28,.85);font-variant-numeric:tabular-nums}
.c5-jc::after,.c5-sc::after,.c5-sc::before,.c5-qt::before{content:'';position:absolute;top:50%;width:.6em;height:.6em;margin-top:-.3em;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 .14em #c5ccd4;transition:box-shadow .25s,background .25s}
.c5-jc::after,.c5-sc::after{right:-.3em}
.c5-sc::before{left:-.3em}
.c5-qt{position:relative;align-self:center;font-size:.64em;line-height:1.55;font-weight:500;color:var(--g1);padding:.65em 1em .65em 1.35em;border-radius:.85em;background:linear-gradient(180deg,#f6f8fa,#eef1f5)}
.c5-qt::before{left:-.32em;width:.9em;height:.9em;margin-top:-.45em}
.c5-qt mark{color:var(--ink);font-weight:650;padding:0 .1em;background:linear-gradient(180deg,transparent 55%,rgba(36,104,242,.2) 55%)}
.c5-ln{fill:none;stroke:#cdd4dc;stroke-width:.5;stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1.1s var(--e) .45s,stroke .25s,opacity .25s}
.pn:not(.in) .c5-ln{stroke-dashoffset:1}
.c5-fx{fill:none;stroke:#2468F2;stroke-width:.9;stroke-linecap:round;stroke-dasharray:.035 .05;opacity:0;transition:opacity .25s;animation:c5-flow 1.4s linear infinite;pointer-events:none}
@keyframes c5-flow{to{stroke-dashoffset:-.17}}
.pn[data-p="u1"] .hv{opacity:1!important}
.pn[data-p="u1"].c5-on [data-ch]:not(.c5-hot):not(.c5-fx){opacity:.18!important}
.c5-on .c5-fx.c5-hot{opacity:1}
.c5-on .c5-ln.c5-hot{stroke:var(--ink);stroke-width:.7}
.c5-jc.c5-hot,.c5-sc.c5-hot{box-shadow:inset 0 0 0 1.5px var(--ink),0 1.2em 2em -1.2em rgba(21,24,28,.45)}
.c5-jc.c5-hot::after,.c5-sc.c5-hot::after,.c5-sc.c5-hot::before,.c5-qt.c5-hot::before{background:var(--ink);box-shadow:0 0 0 .14em #fff}
.c5-qt.c5-hot{background:#fff;color:var(--ink);box-shadow:0 1.2em 2em -1.2em rgba(21,24,28,.4),inset 0 0 0 1px var(--ln)}
@keyframes c5-in{from{opacity:0;transform:translateX(-1.2em)}}
@keyframes c5-pop{from{transform:scale(0)}}
.c5-jc,.c5-sc,.c5-qt{transition:opacity .25s,box-shadow .25s,background .25s,color .25s}
.pn.in .c5-jc{animation:c5-in .6s var(--sp) backwards calc(var(--i)*70ms)}
.pn.in .c5-sc{animation:c5-in .6s var(--sp) backwards calc(.2s + var(--i)*70ms)}
.pn.in .c5-qt{animation:c5-in .6s var(--sp) backwards calc(.4s + var(--i)*70ms)}
.pn:not(.in) .c5-jc,.pn:not(.in) .c5-sc,.pn:not(.in) .c5-qt{opacity:0!important}
.c5-tw{margin-top:1.1em;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:.8em}
.c5-tw>small{font-size:.56em;font-weight:600;color:var(--g3);font-variant-numeric:tabular-nums}
.c5-tr{position:relative;height:1.5em;border-radius:99px;background:linear-gradient(180deg,#f6f8fa,#e9edf1);box-shadow:inset 0 .1em .25em rgba(21,24,28,.07)}
.c5-tr span{position:absolute;top:0;bottom:0;display:flex;align-items:center;padding-left:.7em;border-left:1px solid #fff}
.c5-tr span:first-child{border-left:0}
.c5-tr em{font-style:normal;font-size:.52em;font-weight:600;color:var(--g2);white-space:nowrap}
.c5-tr i{position:absolute;top:50%;width:.95em;height:.95em;margin:-.475em 0 0 -.475em;border-radius:50%;background:var(--ink);box-shadow:0 0 0 .2em #fff,0 .35em .7em -.2em rgba(21,24,28,.55);transition:transform .3s var(--sp),opacity .25s}
.pn.in .c5-tr i{animation:c5-pop .5s var(--sp) backwards}
.pn:not(.in) .c5-tr i{transform:scale(0)}
.c5-tr i.c5-hot{transform:scale(1.25)}

/* u2 키워드 버블 */
.c5-lg{display:flex;flex-wrap:wrap;gap:.3em 1em;margin-top:.7em}
.c5-lg span{display:inline-flex;align-items:center;gap:.4em;font-size:.56em;font-weight:500;color:var(--g2)}
.c5-lg i{width:.85em;height:.85em;border-radius:50%}
.c5-bw{flex:1;display:grid;place-items:center;margin:.5em 0 .3em}
.c5-bw svg{width:100%;max-height:17em;overflow:visible}
.c5-bb{transform-box:fill-box;transform-origin:center;transition:transform .7s var(--sp) calc(var(--i)*55ms),opacity .25s,filter .25s}
.pn:not(.in) .c5-bb{transform:scale(0)}
.c5-bb text{pointer-events:none;font-family:Pretendard,sans-serif}
.c5-bb .c5-bo{transition:stroke-opacity .2s,stroke-width .2s}
.c5-bb:hover .c5-bo{stroke-opacity:.85;stroke-width:1.3}
.c5-qcs{display:flex;flex-wrap:wrap;gap:.3em}
.c5-qc{display:inline-flex;align-items:center;gap:.45em;height:2.1em;padding:0 .85em 0 .3em;border-radius:99px;background:var(--soft);font-size:.56em;font-weight:500;color:var(--g1);transition:background .25s,color .25s,opacity .25s,transform .3s var(--sp)}
.c5-qc b{height:1.6em;padding:0 .55em;border-radius:99px;display:grid;place-items:center;background:#fff;color:var(--ink);font-weight:700;box-shadow:0 .15em .35em -.1em rgba(21,24,28,.15)}
.pn.c5-sy .c5-qc:not(.c5-hot){opacity:.3}
.c5-qc.c5-hot{background:var(--ink);color:#fff;transform:translateY(-.15em)}
.c5-qc.c5-hot b{background:#2468F2;color:#fff;box-shadow:none}

/* u3 와플 응답 패턴 */
.c5-wl{display:grid;grid-template-columns:repeat(4,1fr);gap:.4em;margin-top:.8em}
.c5-wt{display:grid;grid-template-columns:auto 1fr;align-items:center;gap:.2em .5em;padding:.6em .7em;border-radius:.7em;background:var(--soft);cursor:pointer;transition:background .25s,box-shadow .25s,transform .3s var(--sp)}
.c5-wt:hover{background:#fff;box-shadow:inset 0 0 0 1.5px var(--ink),0 1em 1.6em -1.1em rgba(21,24,28,.4);transform:translateY(-.15em)}
.c5-wt i{grid-row:span 2;width:1.1em;height:1.1em;border-radius:.28em}
.c5-wt span{font-size:.54em;font-weight:500;color:var(--g2);white-space:nowrap}
.c5-wt b{font-size:.92em;font-weight:600;letter-spacing:-.03em;line-height:1}
.c5-wt b small{font-size:.6em;color:var(--g2);font-weight:500;margin-left:.15em}
.c5-wf{flex:1;display:grid;place-items:center;margin-top:.7em}
.c5-wf svg{width:100%;overflow:visible}
.c5-wf text{font-family:Pretendard,sans-serif}
.pn[data-p="u3"] .c5-c{transform-box:fill-box;transform-origin:center;transition:transform .3s var(--sp),opacity .25s,filter .25s}
.pn[data-p="u3"].in .c5-c{animation:c5-pop .45s var(--sp) backwards calc(var(--i)*3ms)}
.pn[data-p="u3"]:not(.in) .c5-c{transform:scale(0)}
.pn[data-p="u3"] .c5-c.hv:hover{transform:scale(1.35)}
.pn[data-p="u3"][data-ty]:not([data-ty=""]) .c5-c,.pn[data-p="u3"][data-ty]:not([data-ty=""]) .c5-pr{opacity:.16}
.pn[data-p="u3"][data-ty="n"] .c5-c.n,.pn[data-p="u3"][data-ty="f"] .c5-c.f,.pn[data-p="u3"][data-ty="x"] .c5-c.x,.pn[data-p="u3"][data-ty="x"] .c5-pr,.pn[data-p="u3"][data-ty="m"] .c5-c.m{opacity:1}
.c5-pl{fill:none;stroke:var(--ink);stroke-width:1.1;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:0;transition:stroke-dashoffset 1s var(--e) 1s}
.pn:not(.in) .c5-pl{stroke-dashoffset:1}
.c5-pr .c5-pb{transition:opacity .4s 1.6s}
.pn:not(.in) .c5-pr .c5-pb{opacity:0}

/* u4 목소리 곡선 */
.c5-ref{display:inline-flex;align-items:center;gap:.4em;height:2em;padding:0 .8em;border-radius:99px;background:#eef4ff;color:#2468F2;font-size:.56em;font-weight:600;box-shadow:inset 0 0 0 1px rgba(36,104,242,.18);white-space:nowrap}
.c5-ref svg{width:1.1em;height:1.1em}
.c5-vl{display:flex;flex-wrap:wrap;gap:.3em 1.1em;margin-top:.7em}
.c5-vl span{display:inline-flex;align-items:center;gap:.45em;font-size:.56em;font-weight:500;color:var(--g2)}
.c5-vl i{width:1.5em;height:.75em;border-radius:.2em}
.c5-vl i.dt{width:.75em;border-radius:50%;background:var(--ink);box-shadow:0 0 0 .15em #fff,0 0 0 .25em var(--ink)}
.c5-vl i.dh{height:0;border-radius:0;border-top:1.5px dashed var(--g2)}
.c5-vw{flex:1;display:grid;place-items:center;margin-top:.5em;clip-path:inset(-2em -2em -2em -2em);transition:clip-path 1.5s var(--e)}
.pn:not(.in) .c5-vw{clip-path:inset(-2em 100% -2em -2em)}
.c5-vw svg{width:100%;overflow:visible}
.c5-vw text{font-family:Pretendard,sans-serif}
.c5-qz{fill:transparent;transition:fill .2s}
.c5-qz:hover{fill:rgba(36,104,242,.06)}
.c5-em circle{transition:r .25s var(--sp)}

/* u5 면접 순서 타임라인 */
.c5-ga,.c5-gr{display:grid;grid-template-columns:7.2em 1fr;gap:.8em;align-items:center}
.c5-ga{height:1.8em;margin-top:.9em}
.c5-gx{position:relative;height:100%}
.c5-gx i{position:absolute;bottom:0;width:1px;height:.35em;background:#cfd5dc}
.c5-gx i.mj{height:.7em;background:var(--g2)}
.c5-gx em{position:absolute;bottom:.85em;transform:translateX(-50%);font-style:normal;font-size:.54em;font-weight:600;color:var(--g3);white-space:nowrap}
.c5-gw{flex:1;display:flex;flex-direction:column;justify-content:space-between}
.c5-gr{height:2.6em}
.c5-gn{min-width:0}
.c5-gn b{display:block;font-size:.66em;font-weight:600;white-space:nowrap}
.c5-gn small{display:block;font-size:.54em;color:var(--g2);font-weight:500;margin-top:.15em;white-space:nowrap}
.c5-gk{position:relative;height:100%;background:repeating-linear-gradient(90deg,#e8ecf0 0 1px,transparent 1px 25%),repeating-linear-gradient(90deg,#f4f6f8 0 1px,transparent 1px 5%);background-size:100% 100%}
.c5-gk::after{content:'';position:absolute;right:0;top:0;bottom:0;border-right:1px solid #e8ecf0}
.c5-gb{position:absolute;top:50%;height:1.95em;margin-top:-.975em;display:flex;align-items:center;gap:.5em;padding:0 .6em;border-radius:.55em;color:var(--fg);background:linear-gradient(180deg,rgba(255,255,255,.65),rgba(255,255,255,0) 70%),var(--bg);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--fg) 18%,transparent),0 .8em 1.3em -.9em var(--fg);transform-origin:left center;transition:transform .7s var(--sp) calc(.1s + var(--i)*110ms),opacity .25s,filter .25s;z-index:1}
.pn:not(.in) .c5-gb{transform:scaleX(0)}
.c5-gb::before{content:'';position:absolute;left:0;top:.35em;bottom:.35em;width:.22em;border-radius:1em;background:var(--fg)}
.c5-gb b{font-size:.6em;font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.c5-gb span{display:flex;gap:.2em;margin-left:auto}
.c5-gb span i{width:.45em;height:.45em;border-radius:50%;background:var(--fg);opacity:.55}
.c5-gb em{font-style:normal;font-size:.54em;font-weight:700;font-variant-numeric:tabular-nums}
.c5-gb.c5-n b,.c5-gb.c5-n span{display:none}
.c5-gb:not(.c5-z)::after{content:'';position:absolute;right:.9em;top:100%;height:.65em;border-left:1.5px dashed #c5ccd4}
.c5-gs{position:relative;height:1.1em;border-radius:99px;background:#eef1f4;overflow:hidden;box-shadow:inset 0 .1em .2em rgba(21,24,28,.06)}
.c5-gs i{position:absolute;top:0;bottom:0;border-right:1px solid #fff;transform-origin:left;transition:transform .9s var(--e) calc(.8s + var(--i)*90ms)}
.pn:not(.in) .c5-gs i{transform:scaleX(0)}
.c5-gs .c5-rm{position:absolute;top:0;bottom:0;background:repeating-linear-gradient(135deg,#dfe4ea 0 .25em,#f4f6f8 .25em .5em)}
.c5-gr.c5-sm{height:2.2em;margin-top:.3em;border-top:1px solid var(--ln);padding-top:.4em}

/* 상세 창(rem) */
.c5-vt{position:relative;height:2.4rem;border-radius:.75rem;background:linear-gradient(180deg,#f5f7f9,#eaeef2);margin:.25rem 0 2rem}
.c5-vt span{position:absolute;top:0;bottom:0;display:flex;align-items:center;padding-left:.7rem;border-left:2px solid #fff;font-size:.72rem;font-weight:700;color:var(--g2)}
.c5-vt span:first-child{border-left:0}
.c5-vt i{position:absolute;top:50%;width:.8rem;height:.8rem;margin:-.4rem 0 0 -.4rem;border-radius:50%;background:#c5ccd4;box-shadow:0 0 0 .2rem #fff;animation:pop .5s var(--sp) both}
.c5-vt i.on{width:1.1rem;height:1.1rem;margin:-.55rem 0 0 -.55rem;background:var(--ink);box-shadow:0 0 0 .25rem #fff,0 .5rem 1rem -.3rem rgba(21,24,28,.5)}
.c5-vt i em{position:absolute;top:1.65rem;left:50%;transform:translateX(-50%);font-style:normal;font-size:.68rem;font-weight:750;color:var(--ink);white-space:nowrap}
.c5-vs{display:grid;grid-template-columns:repeat(auto-fit,minmax(20rem,1fr));gap:.75rem}
.c5-vs>div{display:grid;grid-template-columns:10rem 1fr;gap:1rem;align-items:center;padding:.75rem;border-radius:1rem;background:#f5f7fa;animation:pop .5s var(--sp) both}
.c5-vs .c5-th{font-size:2rem;height:auto;aspect-ratio:16/10}
.c5-vs small{display:block;font-size:.72rem;font-weight:700;color:var(--g2)}
.c5-vs b{display:block;font-size:.92rem;font-weight:750;margin-top:.2rem}
.c5-vs p{font-size:.88rem;font-weight:550;line-height:1.55;color:var(--g1);margin-top:.5rem}
.c5-vs mark{color:var(--ink);font-weight:750;background:linear-gradient(180deg,transparent 55%,rgba(36,104,242,.22) 55%)}
.c5-vb{display:grid;grid-template-columns:repeat(6,1fr);gap:1rem;height:11rem;align-items:end;padding:0 .5rem;border-bottom:1px solid var(--ln)}
.c5-vb div{display:flex;flex-direction:column;justify-content:flex-end;height:100%}
.c5-vb b{display:grid;place-items:start center;padding-top:.4rem;border-radius:.6rem .6rem .2rem .2rem;font-size:.85rem;font-weight:750;animation:grow .6s var(--e) both;transform-origin:bottom;min-height:.3rem}
.c5-vbl{display:grid;grid-template-columns:repeat(6,1fr);gap:1rem;padding:.5rem .5rem 0;text-align:center}
.c5-vbl span{font-size:.72rem;font-weight:700;color:var(--ink)}
.c5-vbl small{display:block;font-size:.66rem;font-weight:600;color:var(--g3);margin-top:.15rem}
.c5-vr{position:relative;display:flex;align-items:flex-end;gap:1px;height:8rem;border-bottom:1px solid var(--ln)}
.c5-vr i{flex:1;border-radius:1px 1px 0 0;background:#d5dce4;animation:grow .5s var(--e) both;transform-origin:bottom}
.c5-vr i.f{background:linear-gradient(0deg,#ff9f6b,#ffd29a)}
.c5-vr i.x{background:var(--ink)}
.c5-vr .c5-th2{position:absolute;left:0;right:0;border-top:1.5px dashed rgba(229,72,77,.7)}
.c5-vr .c5-th2 em{position:absolute;right:0;top:-1.3rem;font-style:normal;font-size:.68rem;font-weight:700;color:#e5484d}
.c5-vg{position:relative;height:3.2rem;border-radius:.875rem;background:repeating-linear-gradient(135deg,#e3e8ee 0 .35rem,#f3f5f8 .35rem .7rem);overflow:hidden;margin-bottom:.4rem}
.c5-vg i{position:absolute;top:0;bottom:0;display:flex;align-items:center;justify-content:center;gap:.35rem;font-style:normal;font-size:.75rem;font-weight:750;color:var(--fg);background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(255,255,255,0)),var(--bg);border-right:2px solid #fff;animation:pop .5s var(--sp) both;white-space:nowrap;overflow:hidden}
.c5-vg i.on{box-shadow:inset 0 0 0 2px var(--fg)}
.c5-vga{position:relative;height:1.3rem;margin-bottom:1rem}
.c5-vga em{position:absolute;transform:translateX(-50%);font-style:normal;font-size:.68rem;font-weight:650;color:var(--g3)}
.c5-vq{display:grid;gap:.35rem}
.c5-vq div{display:grid;grid-template-columns:3.5rem .6rem 1fr auto;align-items:center;gap:.75rem;padding:.55rem .8rem;border-radius:.75rem;background:#f5f7fa;font-size:.85rem;font-weight:600}
.c5-vq div.on{background:#eef4ff;box-shadow:inset 0 0 0 1.5px var(--p1)}
.c5-vq time{font-variant-numeric:tabular-nums;color:var(--g2);font-weight:700}
.c5-vq i{width:.6rem;height:.6rem;border-radius:50%}
.c5-vq small{font-size:.72rem;color:var(--g2);font-weight:650}
`);

/* ── 공통 데이터 ── */
const U5_IMG='../sheet2/img/c1.jpg';
const U5_J=[['분석력',82,'강함'],['협업',64,'확인 필요'],['실행력',71,'보통']];
// [판단, 질문 번호(0부터), 초, 장면, 원문, 강조]
const U5_S=[[0,1,270,'데이터 오류를 찾은 장면','대시보드 숫자가 하루씩 밀린 걸 보고, 시간대 변환이 두 번 된 걸 찾았어요.','시간대 변환이 두 번'],
 [0,2,460,'근거 표를 먼저 보여 준 장면','근거 표를 먼저 보여 드리고 반대 의견을 하나씩 실험으로 확인했어요.','근거 표를 먼저'],
 [1,3,675,'혼자 처리했다고 말한 장면','그때는 제가 혼자 처리하는 게 빠르다고 생각했어요.','혼자 처리하는 게'],
 [2,4,765,'같은 실험을 다시 설계한 장면','같은 실험을 다시 설계해서 표본 크기부터 바꿨어요.','표본 크기부터']];
const U5_t=s=>`${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`;
const U5_mk=(q,w)=>q.replace(w,`<mark>${w}</mark>`);
const U5_f=n=>Math.round(n*10)/10;
const U5_PLAY='<path d="M7 4.5v15l12.5-7.5z"/>';

/* ── u1 근거 사슬 ── */
function u1(){
  const yj=i=>U5_f((2*i+1)/6*100), ys=j=>U5_f((2*j+1)/8*100);
  const lk=(a,b)=>`M0 ${a} C15 ${a} 15 ${b} 30 ${b}`;
  const L=U5_S.map((s,j)=>`<path class="c5-ln" data-ch="${s[0]}" pathLength="1" d="${lk(yj(s[0]),ys(j))}"/><path class="c5-fx" data-ch="${s[0]}" pathLength="1" d="${lk(yj(s[0]),ys(j))}"/>`).join('');
  const R=U5_S.map((s,j)=>`<path class="c5-ln" data-ch="${s[0]}" pathLength="1" d="${lk(ys(j),ys(j))}"/><path class="c5-fx" data-ch="${s[0]}" pathLength="1" d="${lk(ys(j),ys(j))}"/>`).join('');
  const J=U5_J.map((j,i)=>{const n=U5_S.filter(s=>s[0]===i).length;
    return `<div class="c5-jc hv" data-ch="${i}" data-d="u1:j${i}" style="--h:${heat(j[1])};--i:${i}"${T(`<b>${j[1]}</b>${j[0]} · ${j[2]} · 근거 장면 ${n}개`)}><span class="c5-sv">${j[1]}</span><div><b>${j[0]}</b><small>${j[2]}</small></div><em>${n}장면</em></div>`}).join('');
  const S=U5_S.map((s,j)=>`<div class="c5-sc hv" data-ch="${s[0]}" data-d="u1:s${j}" style="--i:${j}"${T(`<b>${U5_t(s[2])}</b>Q${s[1]+1} ${QS[s[1]]} · ${s[3]}`)}><span class="c5-th"><img src="${U5_IMG}" alt=""><i>${si(U5_PLAY)}</i><em>${U5_t(s[2])}</em></span><div><small>Q${s[1]+1} · ${QS[s[1]]}</small><b>${s[3]}</b></div></div>`).join('');
  const Q=U5_S.map((s,j)=>`<p class="c5-qt hv" data-ch="${s[0]}" data-d="u1:s${j}" style="--i:${j}"${T(`<b>${U5_J[s[0]][0]}</b>${U5_t(s[2])} 답변 원문`)}>“${U5_mk(s[4],s[5])}”</p>`).join('');
  const tr=QS.map((q,i)=>`<span style="left:${i/6*100}%;width:${100/6}%"><em>Q${i+1} ${q}</em></span>`).join('')
    +U5_S.map((s,j)=>`<i class="hv" data-ch="${s[0]}" data-d="u1:s${j}" style="left:${s[2]/1080*100}%;animation-delay:${.9+j*.08}s"${T(`<b>${U5_t(s[2])}</b>${s[3]}`)}></i>`).join('');
  return `<section class="pn wide" data-p="u1">
   <div class="ph">${si('<path d="M9 15l6-6"/><path d="M11 6.5l1.6-1.6a4 4 0 0 1 5.6 5.6l-1.6 1.6"/><path d="M13 17.5l-1.6 1.6a4 4 0 0 1-5.6-5.6l1.6-1.6"/>','i ic')}<h3>근거 사슬</h3><div class="r"><span class="lgd"><i class="k1"></i>근거 장면</span><span class="flt">윤태오 · 영상 18분</span></div></div>
   <div class="c5-hd"><span><i>1</i>AI 판단</span><span></span><span><i>2</i>영상 장면</span><span></span><span><i>3</i>답변 원문</span></div>
   <div class="c5-ch"><div class="c5-col c5-j">${J}</div><svg class="c5-lk" viewBox="0 0 30 100" preserveAspectRatio="none">${L}</svg><div class="c5-col c5-s">${S}</div><svg class="c5-lk" viewBox="0 0 30 100" preserveAspectRatio="none">${R}</svg><div class="c5-col c5-q">${Q}</div></div>
   <div class="c5-tw"><small>00:00</small><div class="c5-tr">${tr}</div><small>18:00</small></div>
  </section>`;
}

/* ── u2 키워드 버블 ── */
const U5_CC={'분석력':['#dff4f0','#0d9488'],'실행력':['#e6ecf6','#475569'],'소통':['#f0f0da','#8a8a2e'],'협업':['#fde8ec','#e11d48'],'적응':['#ddf0f7','#0e7490']};
const U5_KW=[['데이터 오류','분석력',{2:5,5:4}],['실험','실행력',{3:3,5:5}],['근거','분석력',{2:3,3:4}],['지표','분석력',{1:4,2:2}],['설득','소통',{3:5}],['표본','실행력',{5:4}],['혼자','협업',{4:4}],['대시보드','분석력',{1:2,2:2}],['일정','실행력',{4:1,5:2}],['동료','협업',{4:3}],['설명','소통',{3:1,6:2}],['문화','적응',{6:2}],['역할','협업',{4:2}],['재설계','실행력',{5:2}]]
  .map(k=>[k[0],Object.values(k[2]).reduce((a,b)=>a+b,0),k[1],k[2]]);
const U5_PK=(()=>{const g=1.8,P=[];
  U5_KW.map((k,i)=>({i,r:9.5*Math.sqrt(k[1])})).forEach(c=>{
    if(!P.length){P.push({...c,x:0,y:0});return}
    const C=[];
    P.forEach((A,a)=>{if(P.length===1)C.push({x:A.x+A.r+c.r+g,y:A.y});
      for(let b=a+1;b<P.length;b++){const B=P[b],ra=A.r+c.r+g,rb=B.r+c.r+g,dx=B.x-A.x,dy=B.y-A.y,d=Math.hypot(dx,dy);
        if(d>ra+rb||d<Math.abs(ra-rb)||!d)continue;
        const l=(ra*ra-rb*rb+d*d)/(2*d),h=Math.sqrt(Math.max(0,ra*ra-l*l)),mx=A.x+dx*l/d,my=A.y+dy*l/d;
        C.push({x:mx+h*dy/d,y:my-h*dx/d},{x:mx-h*dy/d,y:my+h*dx/d})}});
    let best=null,bs=1e9;
    C.forEach(p=>{if(P.some(q=>Math.hypot(q.x-p.x,q.y-p.y)<q.r+c.r+g-.01))return;const s=(p.x/1.6)**2+p.y**2;if(s<bs){bs=s;best=p}});
    P.push({...c,...(best||{x:0,y:0})})});
  const x0=Math.min(...P.map(p=>p.x-p.r)),x1=Math.max(...P.map(p=>p.x+p.r)),y0=Math.min(...P.map(p=>p.y-p.r)),y1=Math.max(...P.map(p=>p.y+p.r));
  return {P,vb:`${U5_f(x0-4)} ${U5_f(y0-4)} ${U5_f(x1-x0+8)} ${U5_f(y1-y0+8)}`}})();
function u2(){
  const cs=Object.keys(U5_CC);
  const defs=cs.map((c,i)=>`<radialGradient id="c5-bg${i}" cx="36%" cy="30%" r="75%"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${U5_CC[c][0]}"/><stop offset="1" stop-color="${U5_CC[c][1]}" stop-opacity=".32"/></radialGradient>`).join('');
  const B=U5_PK.P.map((p,n)=>{const k=U5_KW[p.i],cc=U5_CC[k[2]],ci=cs.indexOf(k[2]),fs=U5_f(Math.min(p.r*.36,1.75*p.r/k[0].length)),x=U5_f(p.x),y=U5_f(p.y);
    return `<g class="c5-bb hv" data-kw="${p.i}" data-d="u2:${p.i}" style="--i:${n}"${T(`<b>${k[1]}번</b>${k[0]} · ${k[2]} · ${Object.keys(k[3]).map(q=>'Q'+q).join(' · ')}`)}><circle cx="${x}" cy="${y}" r="${U5_f(p.r)}" fill="#fff" filter="url(#c5-bsh)"/><circle class="c5-bo" cx="${x}" cy="${y}" r="${U5_f(p.r)}" fill="url(#c5-bg${ci})" stroke="${cc[1]}" stroke-opacity=".25" stroke-width=".8"/>
     <text x="${x}" y="${U5_f(p.y+fs*.15)}" text-anchor="middle" font-size="${fs}" font-weight="650" fill="${cc[1]}" letter-spacing="-.3">${k[0]}</text><text x="${x}" y="${U5_f(p.y+fs*.15+fs*1.05)}" text-anchor="middle" font-size="${U5_f(fs*.68)}" font-weight="600" fill="#50575f" opacity=".8">${k[1]}번</text></g>`}).join('');
  return `<section class="pn" data-p="u2">
   <div class="ph">${si(IC.chat,'i ic')}<h3>키워드 버블</h3><div class="r"><span class="flt">답변 6개 · 키워드 ${U5_KW.length}개</span></div></div>
   <div class="c5-lg">${cs.map(c=>`<span><i style="background:radial-gradient(circle at 35% 30%,#fff,${U5_CC[c][0]} 55%,${U5_CC[c][1]}88);box-shadow:inset 0 0 0 1px ${U5_CC[c][1]}33"></i>${c}</span>`).join('')}<span style="margin-left:auto">원 크기 = 나온 횟수</span></div>
   <div class="c5-bw"><svg viewBox="${U5_PK.vb}"><defs>${defs}<filter id="c5-bsh" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="0" dy="2.2" stdDeviation="2.6" flood-color="#15181c" flood-opacity=".13"/></filter></defs>${B}</svg></div>
   <div class="c5-qcs">${QS.map((q,i)=>`<span class="c5-qc" data-q="${i+1}"><b>Q${i+1}</b>${q}</span>`).join('')}</div>
  </section>`;
}

/* ── u3 와플 응답 패턴 ── */
const U5_W=(()=>{const a=Array(214).fill('n');[11,12,13,139,140,204].forEach(i=>a[i]='f');[36,151,87,190].forEach(i=>a[i]='x');return a})();
const U5_TY={n:['정상 응답','linear-gradient(180deg,#f1f4f7,#dbe2e9)'],f:['빠른 응답','linear-gradient(180deg,#ffd29a,#ff9f6b)'],x:['일관성 어긋남','var(--ink)'],m:['미응답','#fff']};
const U5_PR=[[36,151,'혼자 일할 때 더 편해요','그래요','여럿보다 혼자 하는 일이 편해요','아니에요'],[87,190,'계획이 바뀌면 불편해요','그래요','갑자기 바뀐 일정이 힘들어요','아니에요']];
const U5_RT=(()=>{let s=23;const r=()=>(s=(s*9301+49297)%233280)/233280;return U5_W.map(t=>t==='f'?U5_f(.8+r()*.7):U5_f(4+r()*5+(r()<.12?3:0)))})();
const U5_cnt=t=>U5_W.filter(x=>x===t).length;
function u3(){
  const p=13,c=10.5,cx=i=>(i%20)*p,cy=i=>Math.floor(i/20)*p;
  const cells=U5_W.map((t,i)=>{const tip=t==='n'?`<b>${i+1}번</b>정상 · ${U5_RT[i]}초`:t==='f'?`<b>${i+1}번</b>빠른 응답 · ${U5_RT[i]}초`:(()=>{const k=U5_PR.findIndex(q=>q[0]===i||q[1]===i),q=U5_PR[k];return `<b>${i+1}번</b>${q[0]===i?q[2]+' · '+q[3]:q[4]+' · '+q[5]} · ${q[0]===i?q[1]+1:q[0]+1}번과 어긋나요`})();
    return `<rect class="c5-c ${t}${t==='n'?'':' hv'}" x="${cx(i)}" y="${cy(i)}" width="${c}" height="${c}" rx="2.4" fill="${t==='n'?'url(#c5-wn)':t==='f'?'url(#c5-wf)':'#15181c'}" style="--i:${i}"${T(tip)}${t==='n'?'':` data-d="u3:${t}"`}/>`}).join('');
  const pairs=U5_PR.map((q,k)=>{const ax=cx(q[0])+c/2,ay=cy(q[0])+c/2,bx=cx(q[1])+c/2,by=cy(q[1])+c/2,mx=(ax+bx)/2,my=(ay+by)/2,dx=bx-ax,dy=by-ay,d=Math.hypot(dx,dy),o=d*.28,nx=dy/d,ny=-dx/d,s=ny>0?-1:1,qx=U5_f(mx+nx*o*s),qy=U5_f(my+ny*o*s),dd=`M${ax} ${ay} Q${qx} ${qy} ${bx} ${by}`,tx=U5_f((ax+2*qx+bx)/4),ty=U5_f((ay+2*qy+by)/4);
    return `<g class="c5-pr hv" data-d="u3:p${k}"${T(`<b>${q[0]+1}번 ↔ ${q[1]+1}번</b>같은 뜻을 반대로 답했어요`)}><path d="${dd}" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round" opacity=".95"/><path class="c5-pl" pathLength="1" d="${dd}"/><path d="${dd}" fill="none" stroke="transparent" stroke-width="7"/>
     <circle cx="${ax}" cy="${ay}" r="1.7" fill="#fff"/><circle cx="${bx}" cy="${by}" r="1.7" fill="#fff"/><g class="c5-pb"><rect x="${tx-6}" y="${ty-4.5}" width="12" height="9" rx="4.5" fill="#15181c" stroke="#fff" stroke-width="1.2"/><text x="${tx}" y="${ty+2.3}" text-anchor="middle" font-size="6" font-weight="700" fill="#fff">${k+1}</text></g></g>`}).join('');
  const rl=[...Array(11)].map((_,r)=>`<text x="-5" y="${r*p+7.8}" text-anchor="end" font-size="5.6" font-weight="600" fill="#adb4bc">${r*20+1}</text>`).join('');
  const cl=[1,5,10,15,20].map(n=>`<text x="${(n-1)*p+c/2}" y="-5" text-anchor="middle" font-size="5.6" font-weight="600" fill="#adb4bc">${n}</text>`).join('');
  const tiles=['n','f','x','m'].map(t=>{const n=t==='x'?U5_PR.length:U5_cnt(t);return `<div class="c5-wt" data-ty="${t}" data-d="u3:${t}"${T(`<b>${n}${t==='x'?'쌍':'문항'}</b>${U5_TY[t][0]}`)}><i style="background:${U5_TY[t][1]};${t==='m'?'box-shadow:inset 0 0 0 .12em #adb4bc;border:0':''}"></i><span>${U5_TY[t][0]}</span><b>${n}<small>${t==='x'?'쌍':'문항'}</small></b></div>`}).join('');
  return `<section class="pn" data-p="u3">
   <div class="ph">${si('<rect x="4" y="4" width="6" height="6" rx="1.2"/><rect x="14" y="4" width="6" height="6" rx="1.2"/><rect x="4" y="14" width="6" height="6" rx="1.2"/><rect x="14" y="14" width="6" height="6" rx="1.2"/>','i ic')}<h3>응답 패턴</h3><div class="r"><span class="flt">역검 214문항</span></div></div>
   <div class="c5-wl">${tiles}</div>
   <div class="c5-wf"><svg viewBox="-24 -15 287 160"><defs><linearGradient id="c5-wn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1f4f7"/><stop offset="1" stop-color="#dae1e8"/></linearGradient><linearGradient id="c5-wf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd29a"/><stop offset="1" stop-color="#ff9a62"/></linearGradient></defs>${rl}${cl}${cells}${pairs}</svg></div>
  </section>`;
}

/* ── u4 목소리 곡선 ── */
const U5_V=(()=>{let s=7;const r=()=>(s=(s*9301+49297)%233280)/233280,sp=[],vo=[];
  for(let i=0;i<=72;i++){const q=Math.min(5,Math.floor(i/12)),b=i%12;
    sp.push(4.4+Math.sin(i*.55)*.32+(r()-.5)*.9+(b<1?-.9:0)+[0,.2,.35,.5,.1,-.15][q]);
    vo.push(-16+Math.sin(i*.4+1)*1.6+(r()-.5)*3.2+(b<1?-5:0)+[0,1,2,-1.8,.6,0][q])}
  const sm=a=>a.map((v,i)=>((a[i-1]??v)+v*2+(a[i+1]??v))/4);return [sm(sp),sm(vo)]})();
const U5_cr=p=>p.map((q,i)=>{if(!i)return `M${U5_f(q[0])} ${U5_f(q[1])}`;const a=p[i-2]||p[i-1],b=p[i-1],c=q,d=p[i+1]||q;
  return `C${U5_f(b[0]+(c[0]-a[0])/6)} ${U5_f(b[1]+(c[1]-a[1])/6)} ${U5_f(c[0]-(d[0]-b[0])/6)} ${U5_f(c[1]-(d[1]-b[1])/6)} ${U5_f(c[0])} ${U5_f(c[1])}`}).join('');
const U5_avg=(a,q)=>{const s=a.slice(q*12,q*12+13);return s.reduce((x,y)=>x+y,0)/s.length};
const U5_at=(a,sec)=>{const t=sec/15,i=Math.floor(t),f=t-i;return a[i]+(a[Math.min(72,i+1)]-a[i])*f};
function u4(){
  const [SP,VO]=U5_V,ySp=v=>72-(v-3)/3*52,yVo=v=>150-(v+30)/24*48;
  const ps=SP.map((v,i)=>[i*5,ySp(v)]),pv=VO.map((v,i)=>[i*5,yVo(v)]);
  const lS=U5_cr(ps),lV=U5_cr(pv);
  const mS=SP.reduce((a,b)=>a+b,0)/SP.length,mV=VO.reduce((a,b)=>a+b,0)/VO.length;
  const grid=[3,4.5,6].map(v=>`<line x1="0" x2="360" y1="${U5_f(ySp(v))}" y2="${U5_f(ySp(v))}" stroke="#eef1f4"/><text x="366" y="${U5_f(ySp(v)+2)}" font-size="5.4" font-weight="600" fill="#adb4bc">${v}</text>`).join('')
    +[-30,-18,-6].map(v=>`<line x1="0" x2="360" y1="${U5_f(yVo(v))}" y2="${U5_f(yVo(v))}" stroke="#eef1f4"/><text x="366" y="${U5_f(yVo(v)+2)}" font-size="5.4" font-weight="600" fill="#adb4bc">${v}dB</text>`).join('');
  const qb=[1,2,3,4,5].map(k=>`<line x1="${k*60}" x2="${k*60}" y1="16" y2="150" stroke="#dfe4ea" stroke-dasharray="2 2"/>`).join('')
    +QS.map((q,i)=>`<text x="${i*60+30}" y="10" text-anchor="middle" font-size="6" font-weight="700" fill="#50575f">Q${i+1} <tspan font-weight="500" fill="#858c96">${q}</tspan></text>`).join('');
  const ax=`<line x1="0" x2="360" y1="150" y2="150" stroke="#cfd5dc"/>`+[...Array(19)].map((_,m)=>`<line x1="${m*20}" x2="${m*20}" y1="150" y2="${m%3?152.5:154}" stroke="${m%3?'#cfd5dc':'#858c96'}"/>${m%3?'':`<text x="${m*20}" y="162" text-anchor="${m?m===18?'end':'middle':'start'}" font-size="5.6" font-weight="600" fill="#adb4bc">${m}분</text>`}`).join('');
  const qz=QS.map((q,i)=>`<rect class="c5-qz hv" x="${i*60}" y="16" width="60" height="134" data-d="u4:${i}"${T(`<b>Q${i+1}</b>${q} · 말 속도 ${U5_f(U5_avg(SP,i))}음절/초 · 크기 ${U5_f(U5_avg(VO,i))}dB`)}/>`).join('');
  const em=U5_S.map((s,j)=>{const x=U5_f(s[2]/3),a=U5_f(ySp(U5_at(SP,s[2]))),b=U5_f(yVo(U5_at(VO,s[2])));
    return `<g class="c5-em hv" data-d="u4:e${j}"${T(`<b>${U5_t(s[2])}</b>${s[3]}`)}><line x1="${x}" x2="${x}" y1="18" y2="150" stroke="#15181c" stroke-opacity=".35" stroke-dasharray="1.5 1.5"/><rect x="${x-9}" y="81" width="18" height="8" rx="4" fill="#15181c"/><text x="${x}" y="86.8" text-anchor="middle" font-size="5" font-weight="700" fill="#fff">${U5_t(s[2])}</text><circle cx="${x}" cy="${a}" r="3.2" fill="#15181c" stroke="#fff" stroke-width="1.5"/><circle cx="${x}" cy="${b}" r="2.6" fill="#15181c" stroke="#fff" stroke-width="1.3"/><rect x="${x-6}" y="16" width="12" height="134" fill="transparent"/></g>`}).join('');
  return `<section class="pn" data-p="u4">
   <div class="ph">${si('<path d="M4 12h2M8 8v8M12 5v14M16 9v6M20 11v2"/>','i ic')}<h3>목소리 곡선</h3><div class="r"><span class="c5-ref">${si('<circle cx="12" cy="12" r="8.5"/><path d="M12 11v5M12 8h.01"/>')}참고용 · 점수에 안 들어가요</span></div></div>
   <div class="c5-vl"><span><i style="background:linear-gradient(180deg,rgba(36,104,242,.55),rgba(36,104,242,.08));box-shadow:inset 0 .12em 0 #2468F2"></i>말 속도 · 음절/초</span><span><i style="background:linear-gradient(180deg,rgba(21,24,28,.35),rgba(21,24,28,.04));box-shadow:inset 0 .12em 0 #50575f"></i>목소리 크기</span><span><i class="dh"></i>18분 평균</span><span><i class="dt"></i>근거 장면</span></div>
   <div class="c5-vw"><svg viewBox="-2 0 388 166"><defs>
     <linearGradient id="c5-as" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2468F2" stop-opacity=".38"/><stop offset="1" stop-color="#2468F2" stop-opacity=".02"/></linearGradient>
     <linearGradient id="c5-av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15181c" stop-opacity=".24"/><stop offset="1" stop-color="#15181c" stop-opacity=".02"/></linearGradient>
     <filter id="c5-ls" x="-5%" y="-30%" width="110%" height="160%"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#2468F2" flood-opacity=".25"/></filter></defs>
     ${grid}${qb}${ax}${qz}
     <path d="${lS} L360 72 L0 72Z" fill="url(#c5-as)" pointer-events="none"/><path d="${lS}" fill="none" stroke="#2468F2" stroke-width="1.5" stroke-linejoin="round" filter="url(#c5-ls)" pointer-events="none"/>
     <line x1="0" x2="360" y1="${U5_f(ySp(mS))}" y2="${U5_f(ySp(mS))}" stroke="#2468F2" stroke-width=".8" stroke-dasharray="3 2.5" opacity=".7" pointer-events="none"/>
     <path d="${lV} L360 150 L0 150Z" fill="url(#c5-av)" pointer-events="none"/><path d="${lV}" fill="none" stroke="#50575f" stroke-width="1.3" stroke-linejoin="round" pointer-events="none"/>
     <line x1="0" x2="360" y1="${U5_f(yVo(mV))}" y2="${U5_f(yVo(mV))}" stroke="#50575f" stroke-width=".8" stroke-dasharray="3 2.5" opacity=".7" pointer-events="none"/>
     ${em}</svg></div>
  </section>`;
}

/* ── u5 면접 순서 타임라인 ── */
// [블록, 역량, 시작 분, 길이 분, 바탕, 글자, 질문들]
const U5_GT=[['시작 가이드','공통',0,2,'#eef1f5','#50575f',['오늘은 영상에서 본 장면 세 개를 이어서 여쭤볼게요.']],
 ['강점 검증','분석력',2,5,'#dff4f0','#0d9488',['가장 복잡했던 데이터 오류는 어떻게 찾았나요?','시간대 변환이 두 번 된 걸 어떻게 확신했나요?']],
 ['약점 보완','협업',7,6,'#fde8ec','#e11d48',['의견이 다른 동료와 결론을 낸 적이 있나요?','혼자 처리하는 게 빠르다고 본 그때, 다시 한다면요?']],
 ['이력서 검증','실행력',13,4,'#f0f0da','#8a8a2e',['공모전 1위 프로젝트에서 맡은 부분은요?','표본 크기를 바꾼 판단은 누가 내렸나요?']],
 ['마무리','공통',17,2,'#eef1f5','#50575f',['궁금한 점을 편하게 물어봐 주세요.']]];
const U5_USE=U5_GT.reduce((a,b)=>a+b[3],0);
function u5(){
  const ax=[...Array(21)].map((_,m)=>`<i class="${m%5?'':'mj'}" style="left:${m*5}%"></i>${m%5?'':`<em style="left:${m*5}%">${m}분</em>`}`).join('');
  const rows=U5_GT.map((b,i)=>`<div class="c5-gr"><div class="c5-gn"><b>${b[0]}</b><small>${b[1]} · 질문 ${b[6].length}개</small></div><div class="c5-gk"><div class="c5-gb hv ${b[3]<3?'c5-n':''} ${i===U5_GT.length-1?'c5-z':''}" data-d="u5:${i}" style="left:${b[2]*5}%;width:${b[3]*5}%;--bg:${b[4]};--fg:${b[5]};--i:${i}"${T(`<b>${b[2]}~${b[2]+b[3]}분</b>${b[6].join('<br>')}`)}><b>${b[1]==='공통'?b[0]:b[1]}</b><span>${b[6].map(()=>'<i></i>').join('')}</span><em>${b[3]}분</em></div></div></div>`).join('');
  const sum=U5_GT.map((b,i)=>`<i style="left:${b[2]*5}%;width:${b[3]*5}%;background:linear-gradient(180deg,rgba(255,255,255,.35),rgba(255,255,255,0)),${b[5]};opacity:${b[1]==='공통'?.45:.85};--i:${i}"></i>`).join('');
  return `<section class="pn" data-p="u5">
   <div class="ph">${si(IC.cal,'i ic')}<h3>2차 면접 순서</h3><div class="r"><button class="blk hv" data-d="u5:all"${T(`<b>${U5_USE} / 20분</b>질문 ${U5_GT.reduce((a,b)=>a+b[6].length,0)}개 순서`)}><span>순서 보기</span></button></div></div>
   <div class="big"><div class="hv" data-d="u5:all"${T(`<b>${U5_USE}분</b><i>20분 중 배치했어요</i>`)}><b>${U5_USE}<span class="u">분</span></b><small>블록 ${U5_GT.length}개 · 질문 ${U5_GT.reduce((a,b)=>a+b[6].length,0)}개</small></div><div class="gl"><b style="color:var(--ink)">${20-U5_USE}분</b> 남아요</div></div>
   <div class="c5-ga"><span></span><div class="c5-gx">${ax}</div></div>
   <div class="c5-gw">${rows}
    <div class="c5-gr c5-sm"><div class="c5-gn"><b>합계</b><small>${U5_USE} / 20분</small></div><div class="c5-gs hv" data-d="u5:all"${T(`<b>${20-U5_USE}분</b>남은 시간 · 빗금`)}>${sum}<span class="c5-rm" style="left:${U5_USE*5}%;width:${(20-U5_USE)*5}%"></span></div></div></div>
  </section>`;
}

/* ── 상세(원자료 → 가공 → 결과) ── */
const U5_sm=t=>` <small style="color:var(--g3);font-weight:600">· ${t}</small>`;
Object.assign(D,{
 u1:k=>{const c=k[0]==='j'?+k.slice(1):U5_S[+k.slice(1)][0],j=U5_J[c],sc=U5_S.filter(s=>s[0]===c);
  return {t:'근거 사슬 · 윤태오',s:`${j[0]} ${j[2]} · ${sc.map(s=>U5_t(s[2])).join(' · ')}`,
  h:pipe(['영상 답변 6개 · 18분',['원문 전사','역량 점수 6개']],['판단마다 근거 장면과 원문 한 줄 잇기',['장면 4개','원문 4줄']],[`${j[0]} ${j[2]}`,sc.map(s=>`Q${s[1]+1} ${U5_t(s[2])}`)])
   +tbl(['판단','점수','점'],U5_J.map((x,i)=>[x[0]+U5_sm(x[2]+' · 장면 '+U5_S.filter(s=>s[0]===i).length+'개'),x[1],x[1],i===c]),100)}},
 u2:k=>{const w=U5_KW[+k];return {t:'키워드 버블 · 윤태오',s:`${w[0]} · ${w[1]}번 · ${Object.keys(w[3]).map(q=>'Q'+q).join(' · ')}`,
  h:pipe(['영상 답변 6개 원문',['전사 글자 4,820자']],['자주 나온 낱말을 세고 관련 역량에 묶기',['2번 이상만','원 크기 = 횟수']],[`${w[0]} ${w[1]}번`,[w[2]+' 관련',...Object.keys(w[3]).map(q=>'Q'+q)]])
   +tbl(['키워드','나온 횟수','번'],U5_KW.map((x,i)=>[x[0]+U5_sm(x[2]),x[1],x[1],i===+k]),9)}},
 u3:k=>{const ty=k[0]==='p'?'x':k,pr=k[0]==='p'?U5_PR[+k.slice(1)]:null;
  return {t:'응답 패턴 · 윤태오',s:pr?`${pr[0]+1}번 “${pr[2]}” ${pr[3]} ↔ ${pr[1]+1}번 “${pr[4]}” ${pr[5]}`:`${U5_TY[ty][0]} · ${ty==='x'?U5_PR.length+'쌍':U5_cnt(ty)+'문항'}`,
  h:pipe(['역검 214문항 응답',['응답 시간','같은 뜻 문항 쌍']],['문항마다 4가지로 나누기',['2초 안이면 빠른 응답','같은 뜻을 반대로 답하면 어긋남']],['정상 응답 '+U5_cnt('n')+'문항',['빠른 응답 '+U5_cnt('f'),'어긋남 '+U5_PR.length+'쌍','미응답 '+U5_cnt('m')]])
   +tbl(['유형','문항 수','문항'],['n','f','x','m'].map(t=>[U5_TY[t][0],U5_cnt(t),U5_cnt(t),t===ty]),214)}},
 u4:k=>{const q=k[0]==='e'?U5_S[+k.slice(1)][1]:+k,[SP,VO]=U5_V;
  return {t:'목소리 곡선 · 참고용',s:`Q${q+1} ${QS[q]} · 말 속도 ${U5_f(U5_avg(SP,q))}음절/초 · 크기 ${U5_f(U5_avg(VO,q))}dB`,
  h:pipe(['영상 18분 음성',['15초 단위 73점']],['말 속도와 목소리 크기를 곡선으로',['점수에 안 들어가요','근거 장면 표시']],[`Q${q+1} ${QS[q]}`,['평균 말 속도 '+U5_f(U5_avg(SP,q)),'평균 크기 '+U5_f(U5_avg(VO,q))+'dB']])
   +tbl(['질문','평균 말 속도','음절/초'],QS.map((x,i)=>[`Q${i+1} ${x}`,U5_avg(SP,i),U5_f(U5_avg(SP,i)),i===q]),6)}},
 u5:k=>{const i=k==='all'?-1:+k,b=U5_GT[i];
  return {t:'2차 면접 순서',s:b?`${b[0]} · ${b[2]}~${b[2]+b[3]}분 · ${b[1]}`:`${U5_USE} / 20분 · 남은 ${20-U5_USE}분`,
  h:pipe(['확인할 것 · 근거 장면',['협업 확인 필요','분석력 강함']],['질문 블록을 20분에 배치하기',['시작 → 강점 → 약점 → 이력서 → 마무리']],[`${U5_USE}분 배치 · ${20-U5_USE}분 남음`,U5_GT.map(x=>x[0]+' '+x[3]+'분')])
   +tbl(['블록','시간','분'],U5_GT.map((x,j)=>[x[0]+U5_sm(x[1]+' · 질문 '+x[6].length+'개'),x[3],x[3],j===i]),6)}}
});

/* ── 상세 창 큰 시각화 ── */
Object.assign(VZ,{
 u1:k=>{const c=k[0]==='j'?+k.slice(1):U5_S[+k.slice(1)][0],j=U5_J[c],sc=U5_S.filter(s=>s[0]===c);
  return `<div class="vz"><h4>${j[0]} ${j[2]} · 근거 장면<small>18분 중 ${sc.length}장면</small></h4>
   <div class="c5-vt">${QS.map((q,i)=>`<span style="left:${i/6*100}%;width:${100/6}%">Q${i+1}</span>`).join('')}${U5_S.map((s,n)=>`<i class="${s[0]===c?'on':''}" style="left:${s[2]/1080*100}%;animation-delay:${n*80}ms">${s[0]===c?`<em>${U5_t(s[2])}</em>`:''}</i>`).join('')}</div>
   <div class="c5-vs">${sc.map((s,n)=>`<div style="animation-delay:${n*100}ms"><span class="c5-th"><img src="${U5_IMG}" alt=""><i>${si(U5_PLAY)}</i><em>${U5_t(s[2])}</em></span><div><small>Q${s[1]+1} ${QS[s[1]]}</small><b>${s[3]}</b><p>“${U5_mk(s[4],s[5])}”</p></div></div>`).join('')}</div></div>`},
 u2:k=>{const w=U5_KW[+k],cc=U5_CC[w[2]],mx=Math.max(...Object.values(w[3]),1);
  return `<div class="vz"><h4>“${w[0]}” 질문별 횟수<small>모두 ${w[1]}번 · ${w[2]}</small></h4>
   <div class="c5-vb">${QS.map((q,i)=>{const v=w[3][i+1]||0;return `<div><b style="height:${v?v/mx*100:2}%;background:${v?`linear-gradient(180deg,${cc[0]},${cc[1]}55)`:'#eef1f4'};color:${cc[1]};animation-delay:${i*60}ms">${v||''}</b></div>`}).join('')}</div>
   <div class="c5-vbl">${QS.map((q,i)=>`<div><span>Q${i+1}</span><small>${q}</small></div>`).join('')}</div></div>`},
 u3:k=>`<div class="vz"><h4>문항별 응답 시간<small>막대 하나 = 1문항 · 빨간 점선 2초</small></h4>
   <div class="c5-vr">${U5_RT.map((v,i)=>`<i class="${U5_W[i]}" style="height:${v/13*100}%;animation-delay:${i*4}ms"></i>`).join('')}<span class="c5-th2" style="bottom:${2/13*100}%"><em>2초</em></span></div>
   <div class="wl"><span>1번</span><span>50번</span><span>100번</span><span>150번</span><span>214번</span></div></div>`,
 u4:k=>{const q=k[0]==='e'?U5_S[+k.slice(1)][1]:+k,[SP,VO]=U5_V,s0=q*12,
   ps=SP.slice(s0,s0+13).map((v,i)=>[i*50,90-(v-3)/3*70]),pv=VO.slice(s0,s0+13).map((v,i)=>[i*50,195-(v+30)/24*70]),lS=U5_cr(ps),lV=U5_cr(pv),
   ev=U5_S.filter(s=>s[1]===q);
  return `<div class="vz"><h4>Q${q+1} ${QS[q]} · ${q*3}분 ~ ${q*3+3}분<small>참고용 · 점수에 안 들어가요</small></h4>
   <svg viewBox="-4 0 612 222" style="width:100%;display:block;overflow:visible">
    ${[0,1,2,3].map(m=>`<line x1="${m*200}" x2="${m*200}" y1="14" y2="195" stroke="#eef1f4"/><text x="${m*200}" y="212" text-anchor="${m?m===3?'end':'middle':'start'}" font-size="11" font-weight="650" fill="#adb4bc">${q*3+m}분</text>`).join('')}
    <text x="0" y="10" font-size="11" font-weight="700" fill="#2468F2">말 속도</text><text x="0" y="117" font-size="11" font-weight="700" fill="#50575f">목소리 크기</text>
    <path d="${lS} L600 90 L0 90Z" fill="url(#c5-as2)"/><path d="${lS}" fill="none" stroke="#2468F2" stroke-width="2.4"/>
    <path d="${lV} L600 195 L0 195Z" fill="url(#c5-av2)"/><path d="${lV}" fill="none" stroke="#50575f" stroke-width="2"/>
    <line x1="0" x2="600" y1="195" y2="195" stroke="#cfd5dc"/>
    ${ev.map(s=>{const x=U5_f((s[2]-q*180)/180*600);return `<line x1="${x}" x2="${x}" y1="14" y2="195" stroke="#15181c" stroke-dasharray="3 3" opacity=".45"/><rect x="${x-22}" y="96" width="44" height="16" rx="8" fill="#15181c"/><text x="${x}" y="107.5" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">${U5_t(s[2])}</text>`}).join('')}
    <defs><linearGradient id="c5-as2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2468F2" stop-opacity=".32"/><stop offset="1" stop-color="#2468F2" stop-opacity="0"/></linearGradient><linearGradient id="c5-av2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#15181c" stop-opacity=".2"/><stop offset="1" stop-color="#15181c" stop-opacity="0"/></linearGradient></defs>
   </svg><div class="quote"><b>윤태오</b>“${QUOTE[q]}”</div></div>`},
 u5:k=>{const sel=k==='all'?-1:+k;let n=0;
  const list=U5_GT.flatMap((b,i)=>b[6].map((q,j)=>{const st=b[2]+j*b[3]/b[6].length,mm=Math.floor(st),ss=Math.round((st-mm)*60);n++;
    return `<div class="${i===sel?'on':''}" style="animation:pop .45s var(--sp) both;animation-delay:${n*50}ms"><time>${String(mm).padStart(2,'0')}:${String(ss).padStart(2,'0')}</time><i style="background:${b[5]}"></i><span>${q}</span><small>${b[0]}</small></div>`}));
  return `<div class="vz"><h4>20분 순서<small>${U5_USE}분 배치 · 남은 ${20-U5_USE}분</small></h4>
   <div class="c5-vg">${U5_GT.map((b,i)=>`<i class="${i===sel?'on':''}" style="left:${b[2]*5}%;width:${b[3]*5}%;--bg:${b[4]};--fg:${b[5]};animation-delay:${i*70}ms">${b[3]>2?b[0]+' · ':''}${b[3]}분</i>`).join('')}</div>
   <div class="c5-vga">${[0,5,10,15,20].map(m=>`<em style="left:${m*5}%">${m}분</em>`).join('')}</div>
   <div class="c5-vq">${list.join('')}</div></div>`}
});

addIdea({no:'05',id:'s05',name:'근거와 면접 · 왜 그렇게 봤나',isNew:true,
  desc:'판단에서 장면과 원문까지 잇고, 답변 키워드 · 응답 패턴 · 목소리를 보고, 2차 면접 20분을 짜요',
  from:[['곡선 연결','근거 사슬'],['버블','키워드 버블'],['와플','응답 패턴'],['영역 곡선','목소리 곡선'],['간트','2차 면접 순서']],
  body:()=>`<div class="stage">${u1()}${u2()}${u3()}${u4()}${u5()}</div>`,
  init:sec=>{
    // u1: 사슬 하나만 켜기
    const p1=$('[data-p="u1"]',sec);
    p1.addEventListener('mouseover',e=>{const h=e.target.closest('[data-ch]');p1.classList.toggle('c5-on',!!h);$$('[data-ch]',p1).forEach(x=>x.classList.toggle('c5-hot',!!h&&x.dataset.ch===h.dataset.ch))});
    p1.addEventListener('mouseleave',()=>{p1.classList.remove('c5-on');$$('.c5-hot',p1).forEach(x=>x.classList.remove('c5-hot'))});
    // u2: 키워드가 나온 질문 칩 켜기
    const p2=$('[data-p="u2"]',sec);
    p2.addEventListener('mouseover',e=>{const h=e.target.closest('.c5-bb');const qs=h?Object.keys(U5_KW[+h.dataset.kw][3]):[];p2.classList.toggle('c5-sy',!!h);$$('.c5-qc',p2).forEach(c=>c.classList.toggle('c5-hot',qs.includes(c.dataset.q)))});
    p2.addEventListener('mouseleave',()=>{p2.classList.remove('c5-sy');$$('.c5-qc',p2).forEach(c=>c.classList.remove('c5-hot'))});
    // u3: 유형 타일 가리키면 그 유형만
    const p3=$('[data-p="u3"]',sec);
    p3.addEventListener('mouseover',e=>{const t=e.target.closest('.c5-wt');p3.dataset.ty=t?t.dataset.ty:''});
    p3.addEventListener('mouseleave',()=>{p3.dataset.ty=''});
  }});
