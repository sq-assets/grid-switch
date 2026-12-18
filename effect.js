/* Grid Switch v1.3.0 - sq-assets/grid-switch */
(function(){
const GSAP='https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js';
const BTN='sqs-block-button-element sqs-block-button-element--medium sqs-button-element--primary';
const mk=(t,c,p)=>{const e=document.createElement(t);e.className=c;p&&p.appendChild(e);return e};

function init(host){
  const d=host.dataset, sec=host.closest('.page-section');
  if(!sec)return;
  if(document.body.classList.contains('sqs-edit-mode-active')){host.innerHTML='<p style="padding:20px;opacity:.6">Grid Switch (shows when you exit Edit)</p>';return}
  const speed=+(d.speed||1.6), par=+(d.parallax||60), across=+(d.across||5), acrossM=+(d.acrossMobile||2.5);
  const gs=mk('div','kv-gs'), stage=mk('div','kv-gs-stage',document.body);
  const vars={'--gs-gap':d.gap&&d.gap+'px','--gs-thumb':d.thumb&&d.thumb+'px','--gs-accent':d.accent,'--gs-bg':d.bg,'--gs-shade':d.shade};
  for(const k in vars) if(vars[k]){gs.style.setProperty(k,vars[k]);stage.style.setProperty(k,vars[k])}
  sec.classList.add('kv-gs-section');
  host.closest('.fe-block')?.classList.add('kv-gs-host');
  const cw=sec.querySelector(':scope > .content-wrapper'); cw?cw.before(gs):sec.prepend(gs);
  const wrap=mk('div','kv-gs-cols',gs);
  const open=mk('button','kv-gs-open '+BTN,gs); open.textContent=d.button||'Click me';
  const heroes=[mk('div','kv-gs-hero',stage),mk('div','kv-gs-hero',stage)];
  const ta=mk('a','',mk('div','kv-gs-title',stage)), tspan=mk('span','',ta);
  const close=mk('button','kv-gs-close '+BTN,stage); close.textContent=d.close||'Close me';
  const strip=mk('div','kv-gs-strip',stage);
  // hold the section's own blocks (e.g. a title) and the button in the middle of the screen
  const holdOn=d.hold!=='off', gap=+(d.holdGap||24);
  const held=holdOn?[...sec.querySelectorAll('.fe-block')].filter(b=>b!==host.closest('.fe-block')):[];
  function hold(){
    const R=sec.getBoundingClientRect(), bh=open.offsetHeight, m=24;
    // the screen area below a fixed or sticky header
    const hd=document.querySelector('#header');
    const y0=hd&&/fixed|sticky/.test(getComputedStyle(hd).position)?Math.max(0,hd.getBoundingClientRect().bottom):0;
    const vh=innerHeight-y0;
    let top=Infinity,bot=-Infinity;
    held.forEach(b=>{const r=b.getBoundingClientRect(),y=r.top-(b._gy||0);top=Math.min(top,y);bot=Math.max(bot,y+r.height)});
    const tH=top<Infinity?bot-top:0;
    let want,bc;
    if(!holdOn){want=R.top+(R.height-bh)/2;bc=bh/2}
    else if(tH+gap+bh<=vh-2*m){want=y0+(vh-tH-gap-bh)/2;bc=tH+(tH?gap:0)+bh/2}
    // too tall to stack: centre the title and keep the button near the bottom of the screen
    else{want=y0+(vh-tH)/2;bc=Math.min(tH+gap+bh/2,innerHeight-m-bh/2-want)}
    const gh=Math.max(tH,bc+bh/2);
    want=Math.max(R.top,Math.min(want,R.bottom-gh));
    if(tH){const dy=want-top;held.forEach(b=>{b._gy=dy;b.style.transform=`translateY(${dy}px)`})}
    open.style.top=(want-R.top+bc)+'px';
  }

  let items=[],thumbs=[],cols=[],tiles=[],nC,nR,tw,th,S,mob,cur=0,h=0,target=null,isOpen=0,busy=0;
  const big=i=>items[i].img+'?format=2500w';

  function build(){
    mob=innerWidth<768;
    nC=+(mob?(d.colsMobile||3):(d.cols||6))+2; // +1 spare column each side
    // phones: tiles a bit smaller than the screen, so the neighbours show as you zoom in
    tw=mob?innerWidth*.75:innerWidth/2; th=mob?innerHeight*.6:innerHeight;
    S=(innerWidth/(mob?acrossM:across))/tw;
    // enough rows to cover the section at rest and to fly through
    nR=Math.max(+(d.rows||7),Math.ceil((sec.offsetHeight+2*par)/(th*S))+4);
    wrap.innerHTML='';cols=[];tiles=[];
    wrap.style.setProperty('--tw',tw+'px');wrap.style.setProperty('--th',th+'px');
    for(let c=0;c<nC;c++) cols.push(mk('div','kv-gs-col',wrap));
    for(let r=0;r<nR;r++) for(let c=0;c<nC;c++){
      const k=(r*nC+c+r*2)%items.length, el=mk('div','kv-gs-tile',cols[c]), im=mk('div','kv-gs-img',el);
      im.style.backgroundImage=`url(${items[k].img}?format=1000w)`;
      const t={el,im,c,r,k}; el.onclick=()=>go(t); tiles.push(t);
    }
    gsap.set(wrap,{xPercent:-50,yPercent:-50,x:0,scale:S});
    rest(true);hold();
  }
  const restY=k=>{const R=sec.getBoundingClientRect();return (k%2?1:-1)*((R.top+R.height/2-innerHeight/2)/innerHeight)*par};
  function rest(now){ if(isOpen)return; cols.forEach((c,k)=>now?gsap.set(c,{y:restY(k)}):0) }

  function go(t){
    if(busy||isOpen||!items.length)return;
    busy=isOpen=1;
    target=t||null; // the button picks its tile in dive()
    // only scroll if the section doesn't already cover the screen
    const R=sec.getBoundingClientRect();
    if(R.top>2||R.bottom<innerHeight-2){scrollTo({top:scrollY+R.top,behavior:'smooth'});setTimeout(dive,650)}else dive();
  }
  function dive(){
    document.documentElement.style.overflow='hidden';
    const R=sec.getBoundingClientRect(), Cx=R.left+R.width/2, Cy=R.top+R.height/2;
    // the row sitting in the middle of the screen right now
    const mid=(innerHeight/2-Cy)/th+(nR-1)/2, ok=r=>r>=1&&r<=nR-2;
    // the button dives two rows past the middle column's centre, so the columns travel but never run out
    if(!target){const c=Math.floor((nC-1)/2);let r=Math.round(mid)+2;if(!ok(r))r=Math.round(mid)-2;r=Math.max(1,Math.min(nR-2,r));target=tiles.find(x=>x.c===c&&x.r===r)}
    const t=target;
    const x=innerWidth/2-Cx-(t.c-(nC-1)/2)*tw, T=innerHeight/2-Cy-(t.r-(nR-1)/2)*th;
    // neighbouring columns slide the other way, unless that would run past their last image
    const T2=ok(2*mid-t.r)?-T:T;
    cur=t.k; thumbs.forEach((b,k)=>b.classList.toggle('active',k===cur));
    // the overlay sits outside the section, so give the close button the open button's exact look
    const th0=sec.getAttribute('data-section-theme'); th0&&stage.setAttribute('data-section-theme',th0);
    const cs=getComputedStyle(open);
    ['color','backgroundColor','borderTopColor','borderRightColor','borderBottomColor','borderLeftColor','borderTopWidth','borderRightWidth','borderBottomWidth','borderLeftWidth','borderTopStyle','borderRightStyle','borderBottomStyle','borderLeftStyle','borderRadius','fontFamily','fontSize','fontWeight','fontStyle','letterSpacing','textTransform','lineHeight','paddingTop','paddingRight','paddingBottom','paddingLeft','boxShadow'].forEach(p=>close.style[p]=cs[p]);
    const hero=heroes[h]; hero.style.backgroundImage=`url(${big(cur)})`; gsap.set(heroes[h^1],{autoAlpha:0}); gsap.set(hero,{autoAlpha:1,zIndex:1,scale:1,clipPath:'none'});
    setTitle(cur);
    gsap.set(tspan,{yPercent:110}); gsap.set(close,{autoAlpha:0}); gsap.set(thumbs,{autoAlpha:0,y:40});
    gsap.timeline({onComplete:()=>busy=0})
      .to([open,...held],{autoAlpha:0,duration:.4},0)
      .to(wrap,{scale:1,x,duration:speed,ease:'power3.inOut'},0)
      .to(cols,{y:k=>k%2===t.c%2?T:T2,duration:speed,ease:'power3.inOut'},0)
      .add(()=>stage.classList.add('on'))
      .fromTo(hero,tile(),{left:0,top:0,width:innerWidth,height:innerHeight,duration:1,ease:'power3.inOut'})
      .to(tspan,{yPercent:0,duration:1,ease:'expo.out'},'-=.35')
      .to(thumbs,{autoAlpha:1,y:0,duration:.8,ease:'expo.out',stagger:.025},'<.1')
      .to(close,{autoAlpha:1,duration:.5},'<');
  }
  // the chosen tile's box once it is zoomed in, centred on the screen
  const tile=()=>({left:(innerWidth-tw)/2,top:(innerHeight-th)/2,width:tw,height:th});
  function setTitle(i){
    tspan.textContent=d.title==='off'?'':items[i].title||'';
    d.link==='off'?ta.removeAttribute('href'):ta.href=items[i].link;
  }
  function pick(i){
    if(busy||!isOpen||i===cur)return; busy=1;
    const down=i>cur; cur=i; thumbs.forEach((b,k)=>b.classList.toggle('active',k===cur));
    const a=heroes[h], b=heroes[h^=1];
    b.style.backgroundImage=`url(${big(i)})`;
    gsap.set(a,{zIndex:0}); gsap.set(b,{zIndex:1,autoAlpha:1,left:0,top:0,width:'100%',height:'100%'});
    gsap.timeline({onComplete:()=>{gsap.set(a,{autoAlpha:0});busy=0}})
      .to(tspan,{yPercent:down?-110:110,duration:.5,ease:'power3.in'},0)
      .fromTo(b,{clipPath:down?'inset(100% 0% 0% 0%)':'inset(0% 0% 100% 0%)',scale:1.15},{clipPath:'inset(0% 0% 0% 0%)',scale:1,duration:1.1,ease:'power3.inOut'},0)
      .to(a,{scale:1.1,duration:1.1,ease:'power3.inOut'},0)
      .add(()=>setTitle(i),.5)
      .fromTo(tspan,{yPercent:down?110:-110},{yPercent:0,duration:.9,ease:'expo.out'},.55);
  }
  function shut(){
    if(busy||!isOpen)return; busy=1;
    const t=target, hero=heroes[h];
    t.im.style.backgroundImage=hero.style.backgroundImage;
    gsap.timeline({onComplete:()=>{document.documentElement.style.overflow='';isOpen=busy=0;gsap.to([open,...held],{autoAlpha:1,duration:.5})}})
      .to(tspan,{yPercent:110,duration:.5,ease:'power3.in'},0)
      .to(thumbs,{autoAlpha:0,y:40,duration:.4,stagger:.015},0)
      .to(close,{autoAlpha:0,duration:.3},0)
      .to(hero,{...tile(),scale:1,duration:.9,ease:'power3.inOut'},.3)
      .add(()=>stage.classList.remove('on'))
      .to(wrap,{scale:S,x:0,duration:speed,ease:'power3.inOut'})
      .to(cols,{y:restY,duration:speed,ease:'power3.inOut'},'<');
  }

  open.onclick=()=>go(); close.onclick=shut;
  addEventListener('keydown',e=>{if(!isOpen)return;
    if(e.key==='Escape')shut();
    if(e.key==='ArrowRight')pick((cur+1)%items.length);
    if(e.key==='ArrowLeft')pick((cur-1+items.length)%items.length)});
  addEventListener('scroll',()=>requestAnimationFrame(()=>{rest(true);hold()}),{passive:true});
  let rw=innerWidth; addEventListener('resize',()=>{if(!isOpen&&innerWidth!==rw){rw=innerWidth;build()}hold()});
  document.fonts&&document.fonts.ready.then(hold);

  fetch((d.collection||'/portfolio').replace(/\/$/,'')+'?format=json').then(r=>r.json()).then(j=>{
    items=(j.items||[]).filter(i=>i.assetUrl).slice(0,+(d.max||99)).map(i=>({img:i.assetUrl,title:i.title,link:i.fullUrl}));
    if(!items.length)return;
    items.forEach((it,i)=>{const b=mk('button','kv-gs-thumb',strip);b.style.backgroundImage=`url(${it.img}?format=300w)`;b.setAttribute('aria-label',it.title||'');b.onclick=()=>pick(i);thumbs.push(b)});
    build();
  });
}

const start=()=>document.querySelectorAll('.kv-gs-block').forEach(init);
const ready=()=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',start):start();
if(window.gsap)ready();else{const s=document.createElement('script');s.src=GSAP;s.onload=ready;document.head.appendChild(s)}
})();
