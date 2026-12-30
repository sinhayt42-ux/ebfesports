(function(){
  var root=document.documentElement;
  try{ if(sessionStorage.getItem('ebfIntro')) root.classList.add('seen'); else sessionStorage.setItem('ebfIntro','1'); }catch(e){}
  if(!('IntersectionObserver' in window)) return;
  var bar=document.querySelector('.bar'), cta=document.querySelector('.hero .cta');
  if(bar&&cta) new IntersectionObserver(function(e){ bar.classList.toggle('off', e[0].isIntersecting); }).observe(cta);
  root.classList.add('js');
  var io=new IntersectionObserver(function(list){ list.forEach(function(x){ if(x.isIntersecting){ x.target.classList.add('on'); io.unobserve(x.target); } }); });
  document.querySelectorAll('.card,.gold,.end').forEach(function(el){ el.classList.add('rv'); io.observe(el); });
})();
addEventListener('scroll',function(){var d=document.documentElement;d.style.setProperty('--p',d.scrollTop/(d.scrollHeight-d.clientHeight||1))},{passive:true});
(function(){
  var el=document.getElementById('intro'), p=document.getElementById('pct'); if(!el||!p) return;
  document.getElementById('skip').onclick=function(){ el.classList.add('done'); };
  var t0=null; function step(t){ if(t0===null) t0=t; var v=Math.min(100,Math.round((t-t0)/27)); p.textContent=v+'%'; if(v<100) requestAnimationFrame(step); }
  requestAnimationFrame(step);
})();
