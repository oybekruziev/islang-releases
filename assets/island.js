// the whole island: scale the stage to fit, a live menu-bar clock, and a background picker over real screenshots
(()=>{
  const ix=document.getElementById('ix'),st=document.getElementById('ixStage');if(!ix)return;
  const fit=()=>{const n=ix.clientWidth<640,W=n?712:900,s=ix.clientWidth/W;st.style.transform='scale('+s+')'+(n?' translateX(-94px)':'');ix.style.height=(st.offsetHeight*s)+'px'};
  new ResizeObserver(fit).observe(ix);fit();
  const clk=ix.querySelector('[data-ix-clock]');
  const hm=x=>String(x.getHours()).padStart(2,'0')+':'+String(x.getMinutes()).padStart(2,'0');
  const tick=()=>{const n=new Date();clk.innerHTML=n.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'}).replace(',','')+'&nbsp;&nbsp;'+hm(n)};tick();setInterval(tick,30000);
  const a=ix.querySelector('[data-ix-a]'),b=ix.querySelector('[data-ix-b]'),btns=[...document.querySelectorAll('.ix-themes button')];
  const src=k=>'/img/isl/home-'+k+'.webp';
  let cur='glow',job=0;
  const set=k=>{if(k===cur)return;cur=k;const me=++job;
    btns.forEach(x=>x.setAttribute('aria-pressed',x.dataset.bg===k));
    const img=new Image();img.src=src(k);
    (img.decode?img.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(me!==job)return;
      b.src=src(k);b.style.opacity=1;
      setTimeout(()=>{if(me!==job)return;a.src=src(k);b.style.opacity=0},480)})};
  btns.forEach(x=>x.addEventListener('click',()=>set(x.dataset.bg)));
  // fetch the other backgrounds once the section is close, so switching is instant
  new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){btns.forEach(x=>{const i=new Image();i.src=src(x.dataset.bg)});o.disconnect()}},{rootMargin:'400px'}).observe(ix);
})();
