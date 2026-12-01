const menu=document.getElementById('menu'),nav=document.querySelector('header nav');
if(menu&&nav)menu.addEventListener('click',()=>{nav.classList.toggle('open');menu.textContent=nav.classList.contains('open')?'×':'☰';});
document.querySelectorAll('[data-copy]').forEach(b=>b.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='COPIED ✓';}catch{b.textContent='COPY MANUALLY';}}));
// Scroll reveal, progress indicator and subtle interactive card tilt.
const progress=document.createElement('div');progress.className='scroll-progress';document.body.appendChild(progress);
const updateProgress=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%';};addEventListener('scroll',updateProgress,{passive:true});updateProgress();
const revealTargets=document.querySelectorAll('main section, main article, .cards article, .insight-card, .skills>div, .contactgrid article, .projectgrid');
revealTargets.forEach((el,i)=>{el.classList.add('reveal');if(i%4===1)el.classList.add('reveal-delay-1');if(i%4===2)el.classList.add('reveal-delay-2');if(i%4===3)el.classList.add('reveal-delay-3');});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.12});revealTargets.forEach(el=>observer.observe(el));}else revealTargets.forEach(el=>el.classList.add('is-visible'));
// Gentle pointer tilt on larger screens; disabled for touch and reduced-motion users.
if(matchMedia('(hover:hover) and (pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.querySelectorAll('.cards article,.insight-card,.contactgrid article,.exp').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`perspective(900px) rotateX(${-y*3}deg) rotateY(${x*3}deg) translateY(-4px)`;});card.addEventListener('pointerleave',()=>card.style.transform='');});}

// Ambient aurora background: lightweight CSS-driven decorative layers.
if(!document.querySelector('.ambient-backdrop')){
  const ambient=document.createElement('div');ambient.className='ambient-backdrop';ambient.setAttribute('aria-hidden','true');
  ['one','two','three'].forEach(name=>{const blob=document.createElement('i');blob.className='ambient-blob '+name;ambient.appendChild(blob);});
  document.body.prepend(ambient);
}
// Pointer spotlight and per-card radial highlight, with no work on touch devices.
const finePointer=matchMedia('(hover:hover) and (pointer:fine)').matches;
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
if(finePointer&&!reducedMotion){
  let pointerFrame=0,lastX=innerWidth/2,lastY=innerHeight/3;
  addEventListener('pointermove',e=>{lastX=e.clientX;lastY=e.clientY;if(pointerFrame)return;pointerFrame=requestAnimationFrame(()=>{document.documentElement.style.setProperty('--glow-x',lastX+'px');document.documentElement.style.setProperty('--glow-y',lastY+'px');pointerFrame=0;});},{passive:true});
  document.querySelectorAll('.cards article,.insight-card,.contactgrid article,.exp').forEach(card=>{
    card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--card-x',((e.clientX-r.left)/r.width*100)+'%');card.style.setProperty('--card-y',((e.clientY-r.top)/r.height*100)+'%');},{passive:true});
  });
  // Magnetic pull for primary calls to action.
  document.querySelectorAll('.button,.navbtn').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);el.style.transform=`translate(${dx*.07}px,${dy*.12-3}px)`;});
    el.addEventListener('pointerleave',()=>{el.style.transform='';});
  });
}
// Staggered entrance for infographic cards and project rows.
document.querySelectorAll('.insight-card,.projects article,.skills>div,.contactgrid article').forEach((el,i)=>{el.style.transitionDelay=Math.min(i%5,4)*75+'ms';});
