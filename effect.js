/* Grid Switch v1.0.0 - sq-assets/grid-switch */
(function(){
const need=[['gsap','https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js'],['Flip','https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/Flip.min.js']];
const load=([g,u])=>window[g]?Promise.resolve():new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=r;document.head.appendChild(s)});
const run=()=>(()=>{
gsap.registerPlugin(Flip);
const btnCls='sqs-block-button-element sqs-block-button-element--medium sqs-button-element--primary';
document.querySelectorAll('.kv-gs-block').forEach(host=>{
  const d=host.dataset, sec=host.closest('.page-section');
  if(!sec)return;
  if(document.body.classList.contains('sqs-edit-mode-active')){host.innerHTML='<p style="padding:20px;opacity:.6">Grid Switch (shows when you exit Edit)</p>';return}
  const speed=+(d.speed||1.2), par=+(d.parallax||80), rows=+(d.rows||4);
  const vars={'--gs-ratio':d.ratio,'--gs-gap':d.gap&&d.gap+'px','--gs-thumb':d.thumb&&d.thumb+'px','--gs-accent':d.accent,'--gs-bg':d.bg,'--gs-w':d.width&&d.width+'%','--gs-shade':d.shade};
  const mk=(t,c,p)=>{const e=document.createElement(t);e.className=c;p&&p.appendChild(e);return e};
  const gs=mk('div','kv-gs'), stage=mk('div','kv-gs-stage',document.body);
  for(const k in vars) if(vars[k]){gs.style.setProperty(k,vars[k]);stage.style.setProperty(k,vars[k])}
  sec.classList.add('kv-gs-section');
  host.closest('.fe-block')?.classList.add('kv-gs-host');
  const cw=sec.querySelector(':scope > .content-wrapper'); cw?cw.before(gs):sec.prepend(gs);
  const open=mk('button','kv-gs-open '+btnCls); open.textContent=d.button||'Click me';
  mk('div','kv-gs-dim',stage);
  const heroes=[mk('div','kv-gs-hero',stage),mk('div','kv-gs-hero',stage)];
  const ta=mk('a','',mk('div','kv-gs-title',stage));
  const close=mk('button','kv-gs-close '+btnCls,stage); close.textContent=d.close||'Close me';
  const strip=mk('div','kv-gs-strip',stage);
  let items=[],list=[],imgs=[],slots=[],thumbs=[],colEls=[],cur=0,h=0,isOpen=0,busy=0,nCols=0;
  const cols=()=>innerWidth<768?+(d.colsMobile||3):+(d.cols||6);

  function build(){
    nCols=cols(); gs.innerHTML=''; strip.innerHTML='';
    const wrap=mk('div','kv-gs-cols',gs); gs.appendChild(open);
    list=Array.from({length:nCols*rows},(_,i)=>items[i%items.length]);
    imgs=[];slots=[];thumbs=[];colEls=[];
    for(let c=0;c<nCols;c++) colEls.push(mk('div','kv-gs-col',wrap));
    list.forEach((it,i)=>{
      const s=mk('figure','kv-gs-item',colEls[i%nCols]); s.style.margin=0;
      const im=mk('div','kv-gs-img',s); im.style.backgroundImage=`url(${it.img}?format=750w)`;
      const t=mk('button','kv-gs-thumb',strip); t.setAttribute('aria-label',it.title||'');
      s.onclick=()=>show(i); t.onclick=()=>show(i);
      imgs.push(im);slots.push(s);thumbs.push(t);
    });
    tick();
  }
  function tick(){
    if(isOpen)return;
    const r=sec.getBoundingClientRect(); if(r.bottom<0||r.top>innerHeight)return;
    const p=(r.top+r.height/2-innerHeight/2)/innerHeight;
    colEls.forEach((c,k)=>c.style.transform=`translateY(${(k%2?1:-1)*p*par}px)`);
  }
  function fly(to,done){
    const st=Flip.getState(imgs);
    imgs.forEach((im,k)=>to[k].appendChild(im));
    Flip.from(st,{duration:speed,ease:'expo.inOut',absolute:true,stagger:{amount:.25,from:'random'},onComplete:done});
  }
  function show(i){
    if(busy)return;
    if(!isOpen){
      busy=isOpen=1; stage.classList.add('on'); document.documentElement.style.overflow='hidden';
      gsap.to(open,{opacity:0,duration:.3}); gsap.to(stage.firstChild,{opacity:1,duration:.6});
      fly(thumbs,()=>{busy=0;hero(i);gsap.to(close,{opacity:1,duration:.4})});
      return;
    }
    if(i!==cur) hero(i);
  }
  function hero(i){
    cur=i; thumbs.forEach((t,k)=>t.classList.toggle('active',k===i));
    const a=heroes[h],b=heroes[h^=1], it=list[i];
    b.style.backgroundImage=`url(${it.img}?format=2500w)`;
    gsap.set(b,{zIndex:1});gsap.set(a,{zIndex:0});
    gsap.fromTo(b,{opacity:0,scale:1.08},{opacity:1,scale:1,duration:.9,ease:'power2.out'});
    gsap.to(a,{opacity:0,duration:.9});
    ta.textContent=d.title==='off'?'':it.title||'';
    d.link==='off'?ta.removeAttribute('href'):ta.href=it.link;
    gsap.fromTo(ta,{opacity:0,y:30},{opacity:1,y:0,duration:.7,delay:.2,ease:'power3.out'});
  }
  function shut(){
    if(busy||!isOpen)return; busy=1; thumbs.forEach(t=>t.classList.remove('active'));
    gsap.to([...heroes,ta,close],{opacity:0,duration:.4}); gsap.to(stage.firstChild,{opacity:0,duration:.5});
    fly(slots,()=>{stage.classList.remove('on');document.documentElement.style.overflow='';isOpen=busy=0;gsap.to(open,{opacity:1,duration:.4});if(cols()!==nCols)build()});
  }
  open.onclick=()=>show(0); close.onclick=shut;
  addEventListener('keydown',e=>{if(!isOpen||busy)return;
    if(e.key==='Escape')shut();
    if(e.key==='ArrowRight')hero((cur+1)%list.length);
    if(e.key==='ArrowLeft')hero((cur-1+list.length)%list.length)});
  addEventListener('scroll',()=>requestAnimationFrame(tick),{passive:true});
  addEventListener('resize',()=>{if(!isOpen&&cols()!==nCols)build();tick()});

  fetch((d.collection||'/portfolio').replace(/\/$/,'')+'?format=json').then(r=>r.json()).then(j=>{
    items=(j.items||[]).filter(i=>i.assetUrl).slice(0,+(d.max||99)).map(i=>({img:i.assetUrl,title:i.title,link:i.fullUrl}));
    if(items.length)build();
  });
});
})();
load(need[0]).then(()=>load(need[1])).then(()=>document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run());
})();
