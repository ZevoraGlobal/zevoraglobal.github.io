(function(){
  var nav=document.getElementById('nav');
  var ham=document.getElementById('hamburger');
  var links=document.getElementById('navLinks');
  window.addEventListener('scroll',function(){
    nav.classList.toggle('scrolled', window.scrollY>20);
  });
  ham.addEventListener('click',function(){
    var open=links.classList.toggle('open');
    ham.innerHTML = open ? '<i class="fa-solid fa-xmark"></i>' : '<i class="fa-solid fa-bars"></i>';
  });
  document.querySelectorAll('#navLinks a').forEach(function(a){
    a.addEventListener('click',function(){
      links.classList.remove('open');
      ham.innerHTML='<i class="fa-solid fa-bars"></i>';
    });
  });

  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  },{threshold:.14});
  document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

  var form=document.getElementById('contactForm');
  var btn=document.getElementById('submit-btn');
  form.addEventListener('submit',function(ev){
    ev.preventDefault();
    var n=document.getElementById('f-name').value.trim();
    var e=document.getElementById('f-email').value.trim();
    var m=document.getElementById('f-msg').value.trim();
    if(!n||!e||!m){ btn.innerHTML='<i class="fa-solid fa-triangle-exclamation"></i> Fill all fields'; return; }
    btn.classList.add('sent');
    btn.innerHTML='<i class="fa-solid fa-check"></i> Message Sent';
    form.reset();
    setTimeout(function(){ btn.classList.remove('sent'); btn.innerHTML='<i class="fa-solid fa-paper-plane"></i> Send Message'; },2800);
  });

  document.getElementById('yr').textContent=new Date().getFullYear();
})();
