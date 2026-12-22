const el=s=>document.querySelector(s);
const menu=el('#menu'),nav=el('nav');
function toggle(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',String(open));
}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header'))toggle(false)});
const vid=el('video');
if(vid){
 const control=el('.pause'), reduce=matchMedia('(prefers-reduced-motion: reduce)');
 function sync(){
 control.hidden=false;
 control.setAttribute('aria-label',vid.paused?'Play animation':'Pause animation');
 control.innerHTML=vid.paused?'&#9654;':'&#10074;&#10074;';
 }
 function play(){
 if(!vid.hasAttribute('src'))vid.src=innerWidth<=900?'motion.mp4':'form.mp4';
 vid.play().catch(sync)
 }
 control.onclick=()=>vid.paused?play():vid.pause();
 vid.onplay=vid.onpause=sync;
 sync();
 if(!reduce.matches&&!navigator.connection?.saveData)play();
 reduce.onchange=()=>{if(reduce.matches)vid.pause()};
 if(matchMedia('(pointer:fine)').matches){
 el('.hero').onpointermove=e=>{
 if(!vid.paused&&!reduce.matches)vid.style.transform='rotateY('+(e.clientX/innerWidth-.5)*15+'deg) rotateX('+(0.5-e.clientY/innerHeight)*10+'deg)';
 };
 el('.hero').onpointerleave=()=>vid.style.transform='';
 }
}
const form=el('#brief');
if(form){
 const fields=form.elements,service=fields.service,status=el('#status'),out=el('#result');
 const source=new URLSearchParams(location.search).get('service');
 if(Array.from(service.options).some(o=>o.value===source))service.value=source;
 form.oninput=()=>{fields.details.setCustomValidity('');status.textContent='';out.hidden=true};
 form.onsubmit=async e=>{
 e.preventDefault();
 const details=fields.details.value.trim();
 if(!details){fields.details.setCustomValidity('Please describe your project.');fields.details.reportValidity();return}
 const topic=service.selectedOptions[0].textContent;
 const brief='Hi Zevora Global, I’m '+fields.person.value.trim()+'.\nProject: '+topic+'\n'+details;
 const message=encodeURIComponent(brief);
 const method=e.submitter?.value||'copy';
 status.textContent='';out.hidden=true;
 if(method==='wa'){window.open('https://wa.me/923243190828?text='+message,'_blank','noopener');return}
 if(method==='email'){location.href='mailto:zevoraglobal@gmail.com?subject='+encodeURIComponent('Project enquiry — '+topic)+'&body='+message;return}
 try{await navigator.clipboard.writeText(brief);status.textContent='Brief copied. You can paste it into a message.'}
 catch{out.hidden=false;out.value=brief;out.select();status.textContent='Select and copy your brief below.'}
 };
}

const motion=matchMedia('(prefers-reduced-motion: reduce)');
const links=[...nav.querySelectorAll('a')];
const chapters=links.map(link=>el(link.hash));
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',()=>{
 toggle(false);
 if(link.dataset.service) {
  form.elements.service.value=link.dataset.service;
  form.dispatchEvent(new Event('input'));
 }
}));
const targets=document.querySelectorAll('.row,.pageIntro,.card,.process h2,.aboutArt .wrap,.contact,form');
if('IntersectionObserver' in window){
 const reveal=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
   if(entry.isIntersecting){
    entry.target.classList.remove('waiting');
    reveal.unobserve(entry.target);
   }
  });
 },{rootMargin:'0px 0px -3% 0px'});
 for(const item of targets){
  if(item.getBoundingClientRect().top>innerHeight){
   item.classList.add('reveal','waiting');
   reveal.observe(item);
  }
 }
}
const hero=el('.hero'),portrait=el('.portrait'),cards=[...document.querySelectorAll('.mock')],bar=el('.progress');
const clamp=x=>Math.max(0,Math.min(1,x));
const phase=node=>{
 const r=node.getBoundingClientRect();
 return clamp((innerHeight-r.top)/(innerHeight+r.height));
};
let queued=false,active=-1;
function paint(){
 queued=false;
 const max=document.documentElement.scrollHeight-innerHeight;
 bar.style.transform='scaleX('+clamp(scrollY/Math.max(1,max))+')';
 let visible=0;
 chapters.forEach((chapter,i)=>{if(chapter.getBoundingClientRect().top<innerHeight*.36)visible=i});
 if(scrollY>=max-3)visible=4;
 if(visible!==active){
  links.forEach((link,i)=>i===visible?link.setAttribute('aria-current','location'):link.removeAttribute('aria-current'));
  active=visible;
 }
 const y=motion.matches?0:clamp(scrollY/hero.offsetHeight);
 hero.style.setProperty('--zoom',1+.25*y);
 hero.style.setProperty('--turn',(y*27)+'deg');
 hero.style.setProperty('--drift',y*17+'%');
 hero.style.setProperty('--lift',y*-55+'px');
 hero.style.setProperty('--fade',1-clamp((y-.33)*1.5));
 cards.forEach(card=>{
  const p=motion.matches?.5:phase(card.parentNode);
  card.style.setProperty('--rise',Math.max(0,.43-p)*59+'px');
  card.style.setProperty('--tilt',Math.max(0,.45-p)*38+'deg');
  card.style.setProperty('--shine',motion.matches?'-110%':(p*355-130)+'%');
 });
 const t=motion.matches?.5:phase(portrait);
 portrait.style.setProperty('--spin',(t-.5)*115+'deg');
 portrait.style.setProperty('--size',1-.55*Math.abs(t-.5));
 portrait.style.setProperty('--shine',motion.matches?'-110%':(t*360-180)+'%');
}
function schedule(){if(!queued){queued=true;requestAnimationFrame(paint)}}
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule);
motion.addEventListener('change',schedule);
paint();
