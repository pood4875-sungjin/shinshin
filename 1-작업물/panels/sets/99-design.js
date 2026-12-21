/* 디자인 레이어 · 블루·퍼플 글래스
   - 색: 블루 #1f5eff → 퍼플 #5b5bd6 한 줄기. 높을수록 블루, 확인할 것은 퍼플.
   - 면: 유리 패널(반투명 흰색 + 흐림) 위에 평평한 표식. 구슬 광택·빛 번짐·그림자 공은 쓰지 않아요.
   - 선: 세 단계 굵기(가는 선 · 기본 · 굵은 선)로만 그려요. 같은 자리에 겹치는 선은 하나만 남겨요.
   - 강조 줄: 기울이거나 패널 밖으로 빼지 않아요. 옅은 블루 면 + 얇은 테두리로만 구분해요.
*/
addCSS(`
/* 패널 크기: 2열. 넓은 패널은 한 줄 전체. 글자 기준은 패널 너비에 맞춰 줄여요 */
.stage{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-flow:row dense;font-size:clamp(12px,1.55cqi,28px);padding:1.8em;gap:.8em}
.pn.wide{grid-column:span 2}
body{background:#eef2fb}
.hero h2 b,.hero .n{background:linear-gradient(100deg,#1f5eff,#7ea3f5 60%,#5b5bd6);-webkit-background-clip:text;background-clip:text;color:transparent}
.new{background:#1f5eff}
#tip{background:#16213a}
/* 역량 범위: 호버는 줄 바탕만 옅게, 요구선은 칩 뒤로 */
.rgr{border-radius:.6em;transition:background .2s}.pn .rgr.hv:hover{filter:none;background:rgba(31,94,255,.05)}
.rgt .rq{z-index:0}.rgt .me{z-index:2;box-shadow:0 0 0 .16em #fff!important}.rgt .me.lo{box-shadow:inset 0 0 0 1.5px var(--ink),0 0 0 .16em #fff!important}
.side button{box-shadow:inset 0 0 0 1px rgba(31,94,255,.18)}.side button.on{background:#1f5eff}
.idea+.idea{border-top-color:rgba(91,92,240,.12)}
.stage{background:linear-gradient(125deg,#f4f7ff 0%,#dbe6ff 48%,#a9c2ff 100%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.7)}
.stage>.pn,.pn{background:rgba(255,255,255,.74);-webkit-backdrop-filter:blur(22px) saturate(1.4);backdrop-filter:blur(22px) saturate(1.4);
 box-shadow:inset 0 0 0 1px rgba(255,255,255,.95),0 1px 2px rgba(40,50,120,.05),0 1.2em 2.4em -1.6em rgba(31,80,220,.28)}
.pn.gr{background:rgba(255,255,255,.55)}
.stage>.pn{transition:box-shadow .35s}
.stage>.pn:hover{transform:none;box-shadow:inset 0 0 0 1px #fff,0 1px 2px rgba(40,50,120,.06),0 1.6em 3em -1.6em rgba(31,80,220,.38)}

/* 패널 머리 아이콘: 흰 유리 타일 + 블루 선 글리프, 채움은 퍼플 한 점 */
.ph{gap:.6em}
.ph>svg.ic{width:1.8em;height:1.8em;padding:.42em;border-radius:.6em;flex:none;color:#1f5eff;stroke-width:1.5;
 background:linear-gradient(160deg,rgba(255,255,255,.95),rgba(236,242,255,.9));
 box-shadow:inset 0 0 0 1px rgba(31,94,255,.16),inset 0 1px 0 #fff,0 .3em .7em -.4em rgba(31,80,220,.35)}
.ph>svg.ic [fill="currentColor"]{fill:#22a7f0}
.ph>svg.ic [stroke-opacity]{stroke:#7ea3f5;stroke-opacity:1}

/* 호버: 가리킨 것만 또렷하게, 번짐은 작게 */
.pn .hv:hover{filter:drop-shadow(0 0 .22em rgba(70,90,240,.42))}

/* 강조 줄: 바로 세우고 패널 안에 */
.pr.lift,.jr.lift,.a3-mr.lift,.d6-vr.me,.b4-hr.b4-me{transform:none!important;margin-left:0!important;margin-right:0!important;
 background:rgba(31,94,255,.06)!important;box-shadow:inset 0 0 0 1px rgba(31,94,255,.22)!important;border-radius:.7em}
.pr.lift,.jr.lift,.d6-vr.me{padding-left:.7em!important;padding-right:.7em!important}
.a3-mr.lift{padding-left:.6em!important;padding-right:.6em!important}
.b4-hr.b4-me{padding-left:.5em!important;padding-right:.5em!important}
.pr.lift::before,.jr.lift::before,.a3-mr.lift::before,.d6-vr.me::before,.b4-hr.b4-me::before{display:none!important}
.pr.lift:hover,.a3-mr.lift:hover{transform:none!important}

/* 강점과 확인할 것: 가는 기준선, 얇은 막대, 칩은 테두리 대신 면 */
.a3-dt .a3-c0{width:1px!important;margin-left:-.5px!important;background:#50575f!important;top:0!important;bottom:0!important}
.a3-dt .a3-bl,.a3-dt .a3-br{display:none}
.a3-dt .a3-db{height:.55em!important;margin-top:-.275em!important;background:#7ea3f5!important;box-shadow:none!important}
.a3-dt .a3-db.neg{background:#8484e2!important}
.a3-dt .a3-gp{height:.55em!important;margin-top:-.275em!important;background:rgba(91,91,214,.1)!important;box-shadow:inset 0 0 0 1px rgba(91,91,214,.45)!important}
.a3-dt .a3-rq{width:1px!important;height:1.3em!important;margin:-.65em 0 0 -.5px!important;transform:none!important;background:#1f5eff!important;box-shadow:none!important}
.lgd .a3-k8{width:1px!important;height:.9em!important;transform:none!important;background:#1f5eff!important;box-shadow:none!important}
.lgd .a3-k7{background:#7ea3f5!important;height:.45em}
.a3-dt .a3-dv{height:1.55em;font-size:.56em;background:#eef3ff!important;color:#1748c8!important;box-shadow:none!important;transform:translate(.5em,-50%)}
.a3-st .a3-dv{background:#1f5eff!important;color:#fff!important}
.a3-tg.s{background:#eef3ff!important;color:#1748c8!important}
.a3-tg.c{background:#f1f1fd!important;box-shadow:none!important}
.a3-dr.a3-ck{background:rgba(91,91,214,.05)!important;box-shadow:inset 0 0 0 1px rgba(91,91,214,.16)}
.a3-dt .a3-gl{border-left:1px solid #eef1f4!important}
/* 판정 칩: 광택 없는 면 + 얇은 사진 테두리 */
.d6-sv img{box-shadow:0 0 0 1px #fff!important}
.d6-sv.no{outline:1px dashed #c3cad2!important}
/* 사람 사진 테두리는 얇게 */
.pn img{--ring:1px}

/* 평평한 표식 */
.b4-d{background-image:none!important;background-color:#cdd3e6}
.b4-d.up{background-color:#7ea3f5}
.b4-bd{background:rgba(31,94,255,.07)!important;box-shadow:inset 0 0 0 1px rgba(31,94,255,.14);border-radius:.6em}
.b4-md,.a3-mt .a3-mo,.bee2 i.me,.b4-dt .me,.a3-vh>div i.me{background:var(--ink)!important;box-shadow:0 0 0 .18em #fff!important}
.rgt .me,.b4-chp.me,.b4-tl.me{box-shadow:none!important}
.rgt .me.lo{box-shadow:inset 0 0 0 1.5px var(--ink)!important}
.c5-sv{background:var(--h)!important;box-shadow:none!important}
.d6-sv{background:var(--c)!important;box-shadow:none!important}
.d6-sv.no{background:transparent!important}
.d6-bar{box-shadow:none}
/* 판정 링 숫자가 원 안에 들어가게 */
.d6-ag>div{width:2.8em;height:2.8em}
.d6-ag b span{font-size:.56em;letter-spacing:-.05em}
`);

/* ── SVG 정리: 구슬 광택·빛 번짐 걷기, 선 굵기 세 단계, 겹치는 선 하나만 ── */
(function(){
  const TIER=[.7,1,1.35]; // 패널 글자 16px 기준 px
  function lum(c){const m=c&&c.match(/\d+(\.\d+)?/g);if(!m)return 0;return (0.3*m[0]+0.59*m[1]+0.11*m[2])/255}
  function flatSVG(sv){
    if(sv.dataset.flat)return;sv.dataset.flat=1;
    // 1) 방사형 그라데이션 채움 → 가운데 색 한 가지
    $$('[fill^="url("]',sv).forEach(el=>{const id=el.getAttribute('fill').match(/#([^)'"]+)/);if(!id)return;const g=sv.querySelector('#'+CSS.escape(id[1]))||document.getElementById(id[1]);
      if(!g||g.tagName.toLowerCase()!=='radialgradient')return;const st=[...g.querySelectorAll('stop')];if(!st.length)return;
      const pick=st[Math.min(st.length-1,Math.floor(st.length/2))];const c=pick.getAttribute('stop-color')||'#fff';
      if(/^#?f{3,6}$/i.test(c.replace('#',''))&&st.every(s=>/^#?f{3,6}$/i.test((s.getAttribute('stop-color')||'#fff').replace('#','')))){el.setAttribute('fill','none');return}
      const last=st[st.length-1];if(+(last.getAttribute('stop-opacity')??1)===0){el.style.display='none';return} // 번지는 빛 원은 지워요
      el.setAttribute('fill',c);el.setAttribute('fill-opacity',Math.max(+(pick.getAttribute('stop-opacity')||1),.45))});
    // 2) 흐림·그림자 필터 걷기
    $$('[filter]',sv).forEach(el=>el.removeAttribute('filter'));
  }
  function strokes(sv){
    const vb=sv.viewBox&&sv.viewBox.baseVal;if(!vb||!vb.width||!sv.clientWidth)return;
    const sc=(sv.getAttribute('preserveAspectRatio')||'').startsWith('none')?sv.clientWidth/vb.width:Math.min(sv.clientWidth/vb.width,sv.clientHeight/vb.height);if(!sc)return;
    const u=parseFloat(getComputedStyle(sv.closest('.pn')||sv).fontSize)/16||1;
    $$('line,path,polyline,polygon,rect,circle,ellipse',sv).forEach(el=>{
      if(el.closest('text'))return;const cs=getComputedStyle(el);if(cs.stroke==='none'||!cs.stroke)return;
      if(!el.dataset.sw){el.style.strokeWidth='';el.dataset.sw=parseFloat(cs.strokeWidth)||1}
      const sw=+el.dataset.sw,w=sw*sc;
      if(w>4.6)return; // 굵은 호(도넛·게이지)는 모양이라 그대로
      if(lum(cs.stroke)>.97&&el.tagName!=='line')return; // 흰 테두리(사진 링)는 그대로
      const t=w<1.25?0:w<2.3?1:2;el.style.strokeWidth=(TIER[t]*u/sc)+'px';
    });
  }
  function dedupe(sv){
    const seen={};
    $$('line',sv).forEach(l=>{const cs=getComputedStyle(l);if(cs.display==='none'||cs.opacity==='0')return;
      const x1=+l.getAttribute('x1'),x2=+l.getAttribute('x2'),y1=+l.getAttribute('y1'),y2=+l.getAttribute('y2');
      let k=null;if(Math.abs(y1-y2)<.01)k='h'+Math.round(y1*2)/2;else if(Math.abs(x1-x2)<.01)k='v'+Math.round(x1*2)/2;if(!k)return;
      (seen[k]=seen[k]||[]).push([l,lum(cs.stroke),cs.strokeDasharray!=='none']);});
    Object.values(seen).forEach(g=>{if(g.length<2)return;const strong=g.filter(x=>x[1]<.8);if(!strong.length)return;
      g.forEach(x=>{if(x[1]>=.8)x[0].style.display='none'})});
  }
  let tm;function run(){clearTimeout(tm);tm=setTimeout(()=>{$$('.stage .pn svg, .dbox svg').forEach(sv=>{if(sv.closest('.ph'))return;flatSVG(sv);strokes(sv);dedupe(sv)})},160)}
  addEventListener('load',run);addEventListener('resize',()=>{$$('svg [data-sw]').forEach(e=>{e.style.strokeWidth='';delete e.dataset.sw});run()});
  const mo=new MutationObserver(m=>{if(m.some(r=>[...r.addedNodes].some(n=>n.nodeType===1)))run()});
  mo.observe($('#lib'),{childList:true,subtree:true});mo.observe($('#dbox'),{childList:true,subtree:true});
  run();
})();

/* 마지막 줄이 비면 마지막 패널이 남은 칸을 채워요 */
(function(){
  function fill(){
    document.querySelectorAll('.stage').forEach(st=>{
      const ps=[...st.querySelectorAll(':scope>.pn')];if(!ps.length)return;
      ps.forEach(p=>p.style.gridColumn='');
      const rows={};ps.forEach(p=>{(rows[p.offsetTop]=rows[p.offsetTop]||[]).push(p)});
      const last=rows[Math.max(...Object.keys(rows).map(Number))];
      const N=getComputedStyle(st).gridTemplateColumns.split(' ').length;const sp=p=>p.classList.contains('wide')?Math.min(2,N):1;const used=last.reduce((a,p)=>a+sp(p),0);
      if(used<N){const p=last[last.length-1];p.style.gridColumn='span '+(N-used+sp(p))}
    });
  }
  window.fillRows=fill;
  addEventListener('load',()=>setTimeout(fill,60));
  let t;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(fill,120)});
})();

/* ── 호버 정리: 발광·검은 채움·큰 확대 없이, 옅은 블루 바탕 + 1px 선 + 여백 ── */
addCSS(`
.pn .hv:hover,.pn .hv.hvb:hover{filter:none!important}
.pn:has(.hv:hover) .hv:not(:hover):not(:has(.hv:hover)){opacity:.3;transition:opacity .18s}
/* 줄·칩·카드 같은 HTML 덩어리: 자리 그대로, 바깥으로 여백을 둔 옅은 면 */
.pn .hvb{position:relative;transition:background-color .16s,box-shadow .16s;border-radius:.55em}
.pn .hvb:hover{z-index:2;background-color:#eef3ff!important;box-shadow:0 0 0 .32em #eef3ff,0 0 0 calc(.32em + 1px) rgba(31,94,255,.26)!important;transform:none!important}
/* 작은 점·아바타: 살짝 키우고 흰 띠 + 블루 1px 고리 */
.pn .hvd{transition:transform .16s,box-shadow .16s}
.pn .hvd:hover{z-index:3;transform:scale(1.12)!important;box-shadow:0 0 0 .12em #fff,0 0 0 calc(.12em + 1px) #1f5eff!important}
/* 예전 검은 호버·두꺼운 테두리 바꾸기 */
.a3-kw button:hover,.cm:hover{background:#eef3ff!important;color:#1f5eff!important;transform:none!important}
.cm:hover small{color:#5d6b85!important}
.d6-st:hover .d6-dp{background:#1f5eff!important;color:#fff}
.b4-c:hover{transform:scale(1.05)!important;box-shadow:0 0 0 1px #1f5eff,0 .4em .9em -.5em rgba(31,80,220,.35)!important}
.d6-kc:hover,.c5-wt:hover{transform:none!important;box-shadow:inset 0 0 0 1px rgba(31,94,255,.35)!important;background:#f5f8ff!important}
.nav a:hover{box-shadow:inset 0 0 0 1px #1f5eff;color:#1f5eff}
.lnk:hover{transform:none;box-shadow:inset 0 0 0 1px #1f5eff}
.pn[data-p="q3"] .fdots i.hv:hover,.a3-mt .a3-ms:hover,.a3-mt .a3-mo:hover{transform:scale(1.18)!important}
/* SVG 표식: 굵기는 그대로, 가리킨 것만 또렷하게 */
.pn svg .hv{transition:opacity .18s}
/* 툴팁: 여백 넉넉히, 화면 끝에서 안쪽으로 */
#tip{padding:.55rem .8rem .6rem;border-radius:.55rem;background:#16213a;box-shadow:0 .6rem 1.4rem -.6rem rgba(22,33,58,.45);max-width:22rem;white-space:normal}
#tip.bl{transform:translate(-50%,16px) scale(1)}
`);
(function(){
  function tag(root){
    (root||document).querySelectorAll('.pn .hv').forEach(e=>{
      if(e.closest('svg')||e.dataset.hk)return;e.dataset.hk=1;
      const r=e.getBoundingClientRect();if(!r.width)return delete e.dataset.hk;
      const small=r.width<34&&r.height<34;
      e.classList.add(small?'hvd':'hvb');
    });
  }
  addEventListener('load',()=>setTimeout(tag,300));
  new MutationObserver(()=>setTimeout(tag,80)).observe(document.body,{childList:true,subtree:true});
  const tip=document.getElementById('tip');
  document.addEventListener('mousemove',e=>{
    if(!tip.classList.contains('on'))return;
    const w=tip.offsetWidth,h=tip.offsetHeight,m=10;
    let x=Math.min(Math.max(e.clientX,w/2+m),innerWidth-w/2-m);
    tip.style.left=x+'px';
    tip.classList.toggle('bl',e.clientY-h-20<m);
  });
})();

/* ══ 읽는 법 + 상세 창 디자인 ══ */
addCSS(`
.pn{position:relative}
/* 머리의 '읽는 법' 버튼 */
.ph h3{white-space:nowrap}
.pn svg{overflow:visible}
.ph{flex-wrap:wrap;row-gap:.35em}.ph .r{margin-left:auto;max-width:100%}
.gbt{display:inline-grid;place-items:center;flex:none;width:1.75em;height:1.75em;padding:0;margin-left:.1em;border-radius:50%;font-size:.8em;font-weight:600;color:#4a5a7a;background:rgba(255,255,255,.6);box-shadow:inset 0 0 0 1px rgba(31,94,255,.16);transition:background .15s,color .15s,box-shadow .15s;white-space:nowrap}
.gbt svg{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:1.5}
.gbt:hover,.pn.gon .gbt{background:#eef3ff;color:#1f5eff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.4)}
/* 패널 위에 덮이는 설명 시트 */
.gsh{position:absolute;left:.7em;right:.7em;top:3.3em;bottom:.7em;z-index:20;border-radius:.95em;background:rgba(255,255,255,.94);backdrop-filter:blur(14px) saturate(1.2);-webkit-backdrop-filter:blur(14px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(31,94,255,.14),0 1.4em 2.6em -1.6em rgba(22,33,58,.35);padding:1.15em 1.3em;overflow:auto;opacity:0;transform:translateY(.6em);pointer-events:none;transition:opacity .2s,transform .28s cubic-bezier(.2,.8,.2,1)}
.pn.gon .gsh{opacity:1;transform:none;pointer-events:auto}
.pn.gon>:not(.ph):not(.gsh){filter:blur(1.5px);opacity:.55;transition:filter .2s,opacity .2s}
.gd{display:grid;gap:.95em}
.gd .gq small,.gd h5{display:block;font-size:.74em;font-weight:650;color:#6a7894;letter-spacing:-.01em;margin-bottom:.35em}
.gd .gq b{display:block;font-size:1.12em;font-weight:700;line-height:1.38;letter-spacing:-.03em;color:#16213a}
.gd ul{list-style:none;display:grid;gap:.42em;margin:0;padding:0}
.gd li{display:grid;grid-template-columns:1.7em 1fr;align-items:center;gap:.55em;font-size:.86em;line-height:1.42;color:#2b3852}
.gd li svg{width:1.7em;height:1.15em;overflow:visible}
.gd .gf{display:flex;gap:.5em;align-items:baseline;font-size:.86em;color:#16213a;font-weight:600;padding:.55em .7em;border-radius:.6em;background:#eef3ff}
.gd .gf i{font-style:normal;font-size:.86em;font-weight:700;color:#1f5eff;white-space:nowrap}
.gd .gc{display:flex;gap:.5em;align-items:baseline;font-size:.84em;line-height:1.45;color:#3d3d8f;padding:.55em .7em;border-radius:.6em;background:#f1f1fd}
.gd .gc i{font-style:normal;font-size:.88em;font-weight:700;color:#5b5bd6;white-space:nowrap}
.gx{position:absolute;right:.8em;top:.8em;width:1.8em;height:1.8em;border-radius:50%;display:grid;place-items:center;color:#6a7894;box-shadow:inset 0 0 0 1px #e1e7f2;background:#fff}
.gx:hover{color:#1f5eff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.4)}
.gx svg{width:.9em;height:.9em;stroke:currentColor;stroke-width:1.6;fill:none}

/* 상세 창 */
#dlg{background:rgba(22,33,58,.28);backdrop-filter:blur(4px)}
.dbox{width:min(80rem,94vw);max-height:90vh;padding:0;border-radius:1.4rem;background:linear-gradient(160deg,#fbfcff 0%,#f2f6ff 55%,#eef1fd 100%);box-shadow:inset 0 0 0 1px #fff,0 2.5rem 5rem -2rem rgba(22,33,58,.45);display:flex;flex-direction:column;overflow:hidden}
.dbox .dtop{position:relative;margin:0;padding:1.25rem 1.5rem 1.1rem;align-items:center;gap:.9rem;border-bottom:1px solid #e4eaf6;background:rgba(255,255,255,.7)}
.dbox .dtop .dic{width:2.6rem;height:2.6rem;border-radius:.8rem;display:grid;place-items:center;flex:none;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:inset 0 0 0 1px rgba(31,94,255,.16)}
.dbox .dtop .dic svg{width:1.35rem;height:1.35rem;stroke:#1f5eff;stroke-width:1.5;fill:none}
.dbox .dtop .dic svg [fill="currentColor"]{fill:#22a7f0;stroke:none}
.dbox .dtop>div{flex:1;min-width:0}
.dbox .dtop small{font-size:.76rem;color:#6a7894;font-weight:600}
.dbox .dtop h3{font-size:1.4rem;font-weight:750;letter-spacing:-.04em;margin-top:.15rem;color:#16213a}
.dbox .x{width:2.2rem;height:2.2rem;background:#fff;box-shadow:inset 0 0 0 1px #e1e7f2;color:#4a5a7a;transition:box-shadow .15s,color .15s}
.dbox .x:hover{color:#1f5eff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.45)}
.dbody{display:grid;grid-template-columns:minmax(0,1fr) 19.5rem;gap:1.25rem;padding:1.35rem 1.5rem 1.5rem;overflow:auto}
.dbody.solo{grid-template-columns:minmax(0,1fr)}
.dmain>*:last-child{margin-bottom:0}
.dside{position:sticky;top:0;align-self:start;display:grid;gap:.9rem}
.dside .dcard{background:#fff;border-radius:1rem;box-shadow:inset 0 0 0 1px #e4eaf6;padding:1.1rem 1.15rem;font-size:15px}
.dside .dcard>h4{font-size:.78rem;font-weight:700;color:#1f5eff;margin-bottom:.75rem;display:flex;align-items:center;gap:.4rem}
.dside .dcard>h4 svg{width:1rem;height:1rem;stroke:currentColor;stroke-width:1.5;fill:none}
.dside .dsteps{display:grid;gap:.55rem;margin:0;padding:0;list-style:none}
.dside .dsteps li{display:grid;grid-template-columns:1.4rem 1fr;gap:.55rem;font-size:.8rem;line-height:1.45;color:#2b3852}
.dside .dsteps li i{width:1.4rem;height:1.4rem;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:.7rem;font-weight:700;color:#1f5eff;background:#eef3ff}
.dside .dsteps li b{display:block;font-weight:700;color:#16213a}
/* 상세 안의 블록들 */
.dmain .vz{border-radius:1rem;box-shadow:inset 0 0 0 1px #e4eaf6;background:#fff}
.dmain .vz h4{color:#16213a;font-weight:700}
.dmain .vz h4 small{color:#6a7894}
.pipe{grid-template-columns:1fr 1.6rem 1fr 1.6rem 1fr}
.st2{border-radius:1rem;box-shadow:inset 0 0 0 1px #e4eaf6}
.st2:last-child{background:#eef3ff;color:#16213a;box-shadow:inset 0 0 0 1px rgba(31,94,255,.3)}
.st2:last-child small{color:#1f5eff}
.st2 small i{background:#eef3ff;color:#1f5eff}
.st2:last-child small i{background:#1f5eff;color:#fff}
.cs span{background:#f3f6fc;color:#4a5a7a}
.st2:last-child .cs span{background:#fff;color:#1f5eff}
.ar::before{height:1px;background:#b9c7e2;left:.3rem;right:.45rem}
.ar::after{border-left-color:#b9c7e2;right:.3rem;border-width:.25rem;border-left-width:.35rem;top:calc(50% - .25rem)}
.tbl{border-radius:1rem;box-shadow:inset 0 0 0 1px #e4eaf6}
.tr{padding:.55rem .75rem;transition:background .15s}
.tr:not(.h):hover{background:#f5f8ff}
.tr .tk{height:.4rem;background:#edf1f8}
.tr .tk i{background:#7ea3f5}
.tr.me{background:#eef3ff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.35)}
.tr.me .tk i{background:#1f5eff}
.tr.me .v{color:#1f5eff}
@media (max-width:1100px){.dbody{grid-template-columns:minmax(0,1fr)}.dside{position:static}}
`);
(function(){
  const SW={
    dot:'<circle cx="12" cy="8" r="3.6" fill="#7ea3f5"/>',
    me:'<circle cx="12" cy="8" r="4.2" fill="#1f5eff" stroke="#fff" stroke-width="1.4"/><circle cx="12" cy="8" r="5.4" fill="none" stroke="#1f5eff" stroke-width=".9"/>',
    line:'<path d="M2 11 L9 6 L15 9 L22 4" fill="none" stroke="#1f5eff" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>',
    dash:'<line x1="2" y1="8" x2="22" y2="8" stroke="#1f5eff" stroke-width="1.2" stroke-dasharray="2.4 2"/>',
    band:'<rect x="2" y="4" width="20" height="8" rx="4" fill="#dbe6ff"/>',
    bar:'<rect x="2" y="5" width="16" height="6" rx="3" fill="#7ea3f5"/>',
    ring:'<circle cx="12" cy="8" r="5.2" fill="none" stroke="#1f5eff" stroke-width="1.3"/>',
    area:'<path d="M2 13 L8 5 L14 8 L22 3 L22 13 Z" fill="rgba(31,94,255,.16)" stroke="#1f5eff" stroke-width="1"/>',
    cell:'<rect x="3" y="3" width="8" height="5" rx="1.2" fill="#b2c7f8"/><rect x="13" y="3" width="8" height="5" rx="1.2" fill="#7098f6"/><rect x="3" y="9.5" width="8" height="5" rx="1.2" fill="#dbe6ff"/><rect x="13" y="9.5" width="8" height="5" rx="1.2" fill="#b2c7f8"/>',
    pic:'<circle cx="12" cy="8" r="6" fill="#dfe6f4" stroke="#fff" stroke-width="1"/><circle cx="12" cy="6.6" r="2.1" fill="#9aa9c4"/><path d="M8.2 12.4c.8-2 2.2-2.8 3.8-2.8s3 .8 3.8 2.8" fill="#9aa9c4"/>'
  };
  const sw=t=>`<svg viewBox="0 0 24 16">${SW[t]||SW.dot}</svg>`;
  const G='<svg viewBox="0 0 24 24"><path d="M4.5 6.5A2.5 2.5 0 0 1 7 4h10a2.5 2.5 0 0 1 2.5 2.5v7A2.5 2.5 0 0 1 17 16h-6.5L6 19.5V16H7a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M8.5 9h7M8.5 12h4.5"/></svg>';
  const X='<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  const legend=g=>`<div class="gq"><small>이 그림이 답하는 질문</small><b>${g.q}</b></div><div><h5>표식의 뜻</h5><ul>${g.r.map(r=>`<li>${sw(r[0])}<span>${r[1]}</span></li>`).join('')}</ul></div>${g.f?`<div class="gf"><i>먼저 볼 곳</i><span>${g.f}</span></div>`:''}`;
  const body=g=>g.t?`<div class="gd"><div class="gt"><small>이 데이터는요</small><p class="g1">${g.t[0]}</p>${g.t.length>1?`<ul class="gl">${g.t.slice(1).map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div>${g.n?`<div class="gn"><i>그래서</i><span>${g.n}</span></div>`:''}${g.c?`<div class="gc"><i>주의</i><span>${g.c}</span></div>`:''}<details class="gr"><summary>그림 읽는 법</summary><div class="gd">${legend(g)}</div></details></div>`:`<div class="gd">${legend(g)}${g.c?`<div class="gc"><i>주의</i><span>${g.c}</span></div>`:''}</div>`;
  window.guideHTML=body;
  const FLIP='<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/></svg>';
  /* 카드 뒤집기: 반 바퀴 돌아 옆면이 된 순간 앞뒤를 바꾸고, 나머지 반 바퀴로 마저 돌아요 */
  function flip(pn,on){
    if(pn._fl||pn.classList.contains('gon')===on)return;pn._fl=1;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    if(reduce||!pn.animate){pn.classList.toggle('gon',on);pn._fl=0;return}
    const d=on?1:-1,P='perspective(1600px)';
    const a=pn.animate([{transform:P+' rotateY(0deg)'},{transform:P+` rotateY(${90*d}deg)`}],{duration:230,easing:'cubic-bezier(.55,0,.9,.4)',fill:'forwards'});
    a.onfinish=()=>{pn.classList.toggle('gon',on);
      const b=pn.animate([{transform:P+` rotateY(${-90*d}deg)`},{transform:P+' rotateY(0deg)'}],{duration:340,easing:'cubic-bezier(.15,.7,.25,1)',fill:'forwards'});
      b.onfinish=()=>{a.cancel();b.cancel();pn._fl=0}};
  }
  window.flipPanel=flip;
  function mount(){
    const GD=window.GUIDE||{};
    document.querySelectorAll('.pn[data-p]').forEach(pn=>{
      const g=GD[pn.dataset.p];if(!g||pn.querySelector(':scope>.gsh'))return;
      const h=pn.querySelector('.ph h3');if(!h)return;
      h.insertAdjacentHTML('afterend',`<button class="gbt" type="button" aria-label="데이터 해석" data-tip="<b>해석</b>이 그림이 말하는 것을 쉽게 풀어요">${G}</button>`);
      const ic=pn.querySelector('.ph>svg.ic');
      pn.insertAdjacentHTML('beforeend',`<div class="gsh" role="dialog" aria-label="데이터 해석"><div class="gbh">${ic?`<span class="gbi">${ic.outerHTML.replace(/class="[^"]*"/,'')}</span>`:''}<div><small>데이터 해석</small><b>${h.textContent}</b></div><button class="gx" type="button" aria-label="그래프로 돌아가기">${FLIP}그래프</button></div>${body(g)}</div>`);
    });
  }
  addEventListener('load',()=>setTimeout(mount,120));
  new MutationObserver(()=>setTimeout(mount,60)).observe(document.getElementById('lib'),{childList:true});
  document.addEventListener('click',e=>{
    const b=e.target.closest('.gbt,.gx');
    if(b){e.stopPropagation();e.preventDefault();const pn=b.closest('.pn');const on=b.classList.contains('gbt')&&!pn.classList.contains('gon');document.querySelectorAll('.pn.gon').forEach(p=>{if(p!==pn)flip(p,false)});flip(pn,on);return}
    if(e.target.closest('.gsh')){e.stopPropagation();return}
  },true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelectorAll('.pn.gon').forEach(p=>flip(p,false))});
  /* 상세 창: 머리 아이콘 + 본문 + 오른쪽 읽는 법 */
  const BOOK='<svg viewBox="0 0 24 24"><path d="M4 5.5h6.5a2 2 0 0 1 2 2V19a1.6 1.6 0 0 0-1.6-1.6H4z"/><path d="M20 5.5h-6.5a2 2 0 0 0-2 2V19a1.6 1.6 0 0 1 1.6-1.6H20z"/></svg>';
  const STEP='<svg viewBox="0 0 24 24"><path d="M4 7h10M4 12h16M4 17h7"/></svg>';
  window.openD=function(key){
    const [p,k]=key.split(':');const d=D[p](k);
    const pn=document.querySelector(`.pn[data-p="${p}"]`);
    const ic=pn&&pn.querySelector('.ph>svg.ic');
    const sec=pn&&pn.closest('[id^="s"],section');
    const setName=sec&&sec.querySelector('h2,.sh h2,.it h2');
    const title=pn&&pn.querySelector('.ph h3');
    const g=(window.GUIDE||{})[p];
    const hasPipe=/class="pipe"/.test(d.h);
    const side=g||hasPipe?`<aside class="dside">${g?`<div class="dcard"><h4>${BOOK}${g.t?'이 데이터 해석':'이 그림 읽는 법'}</h4>${body(g)}</div>`:''}${hasPipe?`<div class="dcard"><h4>${STEP}이 창 읽는 법</h4><ol class="dsteps"><li><i>1</i><span><b>원자료</b>어떤 기록에서 시작했는지</span></li><li><i>2</i><span><b>가공</b>그 기록을 어떻게 세거나 묶었는지</span></li><li><i>3</i><span><b>결과</b>패널에 보이는 숫자가 된 값</span></li></ol></div>`:''}</aside>`:'';
    document.getElementById('dbox').innerHTML=`<div class="dtop">${ic?`<span class="dic">${ic.outerHTML.replace(/class="[^"]*"/,'')}</span>`:''}<div><small>${title?title.textContent+' · ':''}${d.s}</small><h3>${d.t}</h3></div><button class="x" id="dx">${si(IC.x)}</button></div><div class="dbody${side?'':' solo'}"><div class="dmain">${VZ[p]?VZ[p](k):''}${d.h}</div>${side}</div>`;
    document.getElementById('dlg').classList.add('on');const t=document.getElementById('tip');t&&t.classList.remove('on');
  };
})();

/* ══ 톤 레이어: 타이포 위계 · 깊이 있는 블루 그라데이션 · 블루그레이 보조색 · 차분한 호버 ══ */
addCSS(`
.pn{font-variant-numeric:tabular-nums}
.ph h3{font-size:1.2em;font-weight:700;letter-spacing:-.042em;color:#16213a}
.pn .nxl{font-weight:720!important;letter-spacing:-.055em!important;color:#16213a;line-height:1.02}
.pn .nxl.cl{color:inherit}
.pn .nlg{font-weight:680!important;letter-spacing:-.04em!important}
/* 호버: 나머지는 하얗게 날리지 않고 채도만 빼고 한 톤 내려요 */
.pn:has(.hv:hover) .hv:not(:hover):not(:has(.hv:hover)){opacity:.5!important;filter:saturate(.25)!important;transition:opacity .22s,filter .22s}
.pn svg:has(.hv:hover) .hv:not(:hover):not(:has(.hv:hover)){opacity:.38!important}
.pn .hv{transition:opacity .22s,filter .22s,background-color .16s,box-shadow .16s,transform .16s}
`);
(function(){
  /* 그라데이션 정의 하나를 문서에 두고 모든 SVG가 같이 써요 */
  const G={R:['#4a7dff','#1f5eff','#8fb0fb','#2f66ff'],P:['#a9c1fb','#7ea3f5','#d6e2fd','#88aaf6'],I:['#7d7de6','#5b5bd6','#b9b9f1','#6565da'],S:['#4fbaf3','#22a7f0','#a9def9','#35b0f1'],N:['#2a4b9c','#0f2a66','#5f7cc4','#16346f']};
  // [진한 끝, 기준색, 옅은 끝, (미사용)]
  const HEX={'rgb(31, 94, 255)':'R','rgb(126, 163, 245)':'P','rgb(91, 91, 214)':'I','rgb(34, 167, 240)':'S','rgb(15, 42, 102)':'N','rgb(157, 184, 247)':'P','rgb(112, 152, 246)':'P'};
  let defs='';Object.entries(G).forEach(([k,c])=>{
    defs+=`<linearGradient id="d9${k}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`;
    defs+=`<linearGradient id="d9${k}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[0]}"/></linearGradient>`;
    defs+=`<linearGradient id="d9${k}a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}" stop-opacity=".42"/><stop offset="1" stop-color="${c[1]}" stop-opacity=".04"/></linearGradient>`;
  });
  const holder=document.createElement('div');holder.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  holder.innerHTML=`<svg width="0" height="0" aria-hidden="true"><defs>${defs}</defs></svg>`;document.body.appendChild(holder);
  const L=c=>{const m=c&&c.match(/[\d.]+/g);if(!m)return 1;return (0.2126*m[0]+0.7152*m[1]+0.0722*m[2])/255};
  const neutral=c=>{const m=c&&c.match(/[\d.]+/g);if(!m)return false;const [r,g,b]=m.map(Number);return Math.max(r,g,b)-Math.min(r,g,b)<14};
  function svgTone(sv){
    sv.querySelectorAll('rect,path,polygon').forEach(el=>{
      if(el.dataset.tn)return;const cs=getComputedStyle(el);const k=HEX[cs.fill];if(!k){el.dataset.tn=1;return}
      let bb;try{bb=el.getBBox()}catch(e){return}
      const w=bb.width,h=bb.height;if(Math.max(w,h)<12||Math.min(w,h)<2.2){el.dataset.tn=1;return}
      const op=+cs.fillOpacity;const isArea=el.tagName!=='rect'&&op<.6;
      el.style.fill=`url(#d9${k}${isArea?'a':w>h*1.6?'h':'v'})`;if(isArea)el.style.fillOpacity=1;el.dataset.tn=1;
    });
    sv.querySelectorAll('text').forEach(t=>{if(t.dataset.tn)return;t.dataset.tn=1;const c=getComputedStyle(t).fill;if(!neutral(c))return;const l=L(c);
      if(l>.38&&l<.8)t.style.fill='#8492ad';else if(l<=.38)t.style.fill='#16213a'});
    sv.querySelectorAll('line,path,polyline,rect,circle').forEach(el=>{if(el.dataset.ts)return;el.dataset.ts=1;const c=getComputedStyle(el).stroke;if(!c||c==='none'||!neutral(c))return;const l=L(c);
      if(l>.78&&l<.97)el.style.stroke='#dde4f1';else if(l>.5&&l<=.78)el.style.stroke='#a9b5cb'});
  }
  function htmlTone(pn){
    const fs=parseFloat(getComputedStyle(pn).fontSize)||16;
    pn.querySelectorAll('*').forEach(el=>{
      if(el.closest('svg')||el.dataset.tn)return;el.dataset.tn=1;const cs=getComputedStyle(el);
      // 막대: 팔레트 색 단색 막대 → 같은 색 그라데이션
      const k=HEX[cs.backgroundColor];
      if(k&&cs.backgroundImage==='none'){const w=el.offsetWidth,h=el.offsetHeight;
        if(w>=h*3&&h>=3&&w>=16)el.style.backgroundImage=`linear-gradient(90deg,${G[k][2]},${G[k][0]})`;
        else if(h>=w*2.5&&w>=3&&h>=16)el.style.backgroundImage=`linear-gradient(0deg,${G[k][2]},${G[k][0]})`;}
      // 어두운 칸 위 글자는 흰색
      const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim());
      if(own){
        const bg=cs.backgroundColor;if(bg&&!/rgba\(0, 0, 0, 0\)|transparent/.test(bg)&&L(bg)<.42&&!/a\(/.test(bg))el.style.color='#fff';
        const f=parseFloat(cs.fontSize),txt=el.textContent.trim();
        if(/^[−\-+]?[\d][\d.,]*/.test(txt)){if(f>=fs*2)el.classList.add('nxl');else if(f>=fs*1.35)el.classList.add('nlg');}
        else if(neutral(cs.color)){const l=L(cs.color);if(l>.32&&l<.75)el.style.color=l>.55?'#8a97b0':'#5d6b88';}
      }
    });
  }
  const q=new Set();let tm;
  function flush(){clearTimeout(tm);tm=setTimeout(()=>{q.forEach(pn=>{htmlTone(pn);pn.querySelectorAll('svg').forEach(sv=>{if(!sv.closest('.ph'))svgTone(sv)})});q.clear();
    const db=document.getElementById('dbox');if(db)db.querySelectorAll('svg').forEach(svgTone)},220)}
  function all(){document.querySelectorAll('.pn[data-p]').forEach(p=>q.add(p));flush()}
  addEventListener('load',()=>setTimeout(all,400));
  new MutationObserver(ms=>{ms.forEach(m=>{const pn=m.target.closest&&m.target.closest('.pn[data-p]');if(pn)q.add(pn)});flush()}).observe(document.getElementById('lib'),{childList:true,subtree:true});
  new MutationObserver(flush).observe(document.getElementById('dbox'),{childList:true});
})();

addCSS(`
.gd .gt small{display:block;font-size:.74em;font-weight:650;color:#1f5eff;margin-bottom:.4em;letter-spacing:-.01em}
.gd .g1{font-size:1.12em;font-weight:650;line-height:1.45;letter-spacing:-.03em;color:#16213a;margin:0}
.gd .g1 b,.gd .gl b{color:#1f5eff;font-weight:750}
.gd .gl{list-style:none;margin:.65em 0 0;padding:0;display:grid;gap:.4em}
.gd .gl li{position:relative;padding-left:.95em;font-size:.9em;line-height:1.5;color:#2b3852;display:block}
.gd .gl li::before{content:'';position:absolute;left:.15em;top:.66em;width:.32em;height:.32em;border-radius:50%;background:#7ea3f5}
.gd .gn{display:flex;gap:.55em;align-items:baseline;font-size:.88em;line-height:1.5;color:#16213a;font-weight:600;padding:.6em .75em;border-radius:.6em;background:linear-gradient(90deg,#eef3ff,#f4f7ff);box-shadow:inset 0 0 0 1px rgba(31,94,255,.16)}
.gd .gn i{font-style:normal;font-size:.86em;font-weight:750;color:#1f5eff;white-space:nowrap}
.gd details.gr{border-top:1px solid #e4eaf6;padding-top:.6em}
.gd details.gr summary{cursor:pointer;list-style:none;font-size:.78em;font-weight:650;color:#6a7894;display:flex;align-items:center;gap:.35em}
.gd details.gr summary::-webkit-details-marker{display:none}
.gd details.gr summary::before{content:'';width:.42em;height:.42em;border-right:1.2px solid currentColor;border-bottom:1.2px solid currentColor;transform:rotate(-45deg);transition:transform .2s}
.gd details.gr[open] summary::before{transform:rotate(45deg)}
.gd details.gr summary:hover{color:#1f5eff}
.gd details.gr>.gd{margin-top:.75em}
.dside .dcard .gd .g1{font-size:1.02rem}
`);

addCSS(`
/* 뒤집힌 카드: 해석이 카드 전체를 채워요 */
.pn.gon .gsh{inset:0;top:0;left:0;right:0;bottom:0;border-radius:inherit;padding:1.25em 1.45em 1.3em;background:linear-gradient(160deg,#ffffff 0%,#f6f9ff 55%,#eef3ff 100%);backdrop-filter:none;-webkit-backdrop-filter:none;box-shadow:inset 0 0 0 1px rgba(31,94,255,.14);transform:none;transition:none}
.gsh{transition:none}
.pn.gon>:not(.gsh){visibility:hidden;filter:none!important;opacity:1!important}
.gsh .gbh{display:flex;align-items:center;gap:.6em;margin:0 0 1.05em;padding-bottom:.85em;border-bottom:1px solid #e4eaf6}
.gsh .gbh>div{flex:1;min-width:0}
.gsh .gbh small{display:block;font-size:.72em;font-weight:650;color:#1f5eff;letter-spacing:-.01em}
.gsh .gbh b{display:block;font-size:1.12em;font-weight:700;letter-spacing:-.04em;color:#16213a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.gsh .gbi{width:2em;height:2em;border-radius:.6em;display:grid;place-items:center;flex:none;background:linear-gradient(160deg,#fff,#eef3ff);box-shadow:inset 0 0 0 1px rgba(31,94,255,.16)}
.gsh .gbi svg{width:1.1em;height:1.1em;stroke:#1f5eff;stroke-width:1.5;fill:none}
.gsh .gbi svg [fill="currentColor"]{fill:#22a7f0;stroke:none}
.gsh .gx{position:static;width:auto;height:1.9em;padding:0 .75em 0 .6em;border-radius:99px;display:inline-flex;align-items:center;gap:.35em;font-size:.78em;font-weight:650;color:#4a5a7a;background:#fff;box-shadow:inset 0 0 0 1px #dfe6f2}
.gsh .gx svg{width:1.05em;height:1.05em;stroke:currentColor;stroke-width:1.5;fill:none}
.gsh .gx:hover{color:#1f5eff;box-shadow:inset 0 0 0 1px rgba(31,94,255,.45)}
.gsh>.gd{gap:1em}
.gsh .g1{font-size:1.22em!important}
`);
