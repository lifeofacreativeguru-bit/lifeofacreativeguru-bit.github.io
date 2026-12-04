(function(){
  var sels=['.intro .wrap > *','.sh','.grid > .card','.tri > .box','.wbox','.cbox','.marq'];
  var els=[];
  sels.forEach(function(s){document.querySelectorAll(s).forEach(function(e,i){
    if(e.classList.contains('rv')) return;
    e.classList.add('rv'); if(s.indexOf('card')>-1||s.indexOf('box')>-1) e.classList.add('d'+(i%3+1)); els.push(e);});});
  var wbox=document.querySelector('.wbox');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in')});if(wbox)wbox.classList.add('in');return;}
  var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  els.forEach(function(e){io.observe(e)});
  // nav pill highlight on scroll
  var links=[].slice.call(document.querySelectorAll('.npill a[href^="#"]:not(.fill):not(.hamb)'));
  var secs=links.map(function(a){return document.querySelector(a.getAttribute('href'))});
  window.addEventListener('scroll',function(){var y=window.scrollY+160;var cur=-1;secs.forEach(function(s,i){if(s&&s.offsetTop<=y)cur=i});
    links.forEach(function(a,i){a.style.background=i===cur?'#F3F7F8':''})},{passive:true});
})();
