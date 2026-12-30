{
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// project demo player
for(const d of document.querySelectorAll('.demo')){
  const svg=d.querySelector('svg.scr'),bs=[...d.querySelectorAll('.steps button')],play=d.querySelector('.play');let n=0,t=null,seen=false;
  const show=i=>{n=i;svg.innerHTML=scene(d.dataset.id,i);bs.forEach((b,j)=>b.setAttribute('aria-pressed',j===i))};
  const stop=()=>{clearInterval(t);t=null;play.textContent='Play the tape';document.body.classList.remove('on')};
  const start=()=>{if(n===bs.length-1)show(0);play.textContent='Pause';document.body.classList.add('on');t=setInterval(()=>{show(n+1);if(n===bs.length-1)stop()},3200)};
  bs.forEach((b,i)=>b.onclick=()=>{stop();show(i)});
  play.onclick=()=>t?stop():start();
  show(0);
  if(!calm){const io=new IntersectionObserver(e=>{if(e[0].isIntersecting&&!seen){seen=true;start();io.disconnect()}},{threshold:.5});io.observe(d.querySelector('.crt'))}
}
// open an ad full size
const zoom=document.querySelector('.zoom');
if(zoom?.showModal){const big=zoom.querySelector('img');for(const a of document.querySelectorAll('.pic'))a.onclick=e=>{if(e.ctrlKey||e.metaKey)return;e.preventDefault();big.src=a.href;big.alt=a.querySelector('img').alt;zoom.showModal()};zoom.onclick=e=>{if(e.target===zoom)zoom.close()}}
// mark the current section in the side column
const links=[...document.querySelectorAll('.side nav a[data-s]')],secs=links.map(a=>document.getElementById(a.dataset.s));
if(secs[0]){const mark=()=>{let k=0;secs.forEach((s,i)=>{if(s.getBoundingClientRect().top<innerHeight*.45)k=i});if(innerHeight+scrollY>=document.documentElement.scrollHeight-4)k=secs.length-1;links.forEach((a,i)=>i===k?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'))};addEventListener('scroll',mark,{passive:true});mark()}
if(location.hash)document.fonts.ready.then(()=>document.querySelector(location.hash)?.scrollIntoView({behavior:'instant'}));
}
