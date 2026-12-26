(function(){
 var d=document,b=[].slice.call(d.querySelectorAll('.chip2')),p=[].slice.call(d.querySelectorAll('.carpanel'));
 b.forEach(function(x){x.addEventListener('click',function(){
  b.forEach(function(y){y.setAttribute('aria-pressed',y===x?'true':'false')});
  p.forEach(function(q){q.classList.toggle('on',q.dataset.panel===x.dataset.car)});
 })});
 if(p[0]){p[0].classList.add('on')}
 var bar=d.querySelector('.getbar'),hero=d.querySelector('.hero2 #get'),dl=d.getElementById('download');
 if(!bar||!hero||!dl||!('IntersectionObserver' in window))return;
 var a=bar.querySelector('a'),c=d.documentElement.classList,
  st=c.contains('os-ios')?'.ios':c.contains('os-android')?'.android':null,l=st&&d.querySelector('#get '+st);
 if(l)a.href=l.href;
 bar.hidden=false;var h=true,o=false;
 function s(){var on=!h&&!o;bar.classList.toggle('on',on);bar.toggleAttribute('inert',!on)}
 new IntersectionObserver(function(e){var r=e[e.length-1];h=r.isIntersecting||r.boundingClientRect.top>0;s()}).observe(hero);
 new IntersectionObserver(function(e){var r=e[e.length-1];o=r.isIntersecting||r.boundingClientRect.top<0;s()}).observe(dl);
})();
