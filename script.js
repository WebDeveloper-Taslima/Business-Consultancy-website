
// JituXpress site script
(function(){
  // Navbar scroll
  var nav=document.getElementById('navbar');
  function onScroll(){if(!nav)return;nav.classList.toggle('scrolled',window.scrollY>20);}
  window.addEventListener('scroll',onScroll,{passive:true});onScroll();

  // Mobile nav
  var hamb=document.getElementById('hamb'),mob=document.getElementById('mobile');
  if(hamb&&mob)hamb.addEventListener('click',function(){mob.classList.toggle('open');});

  // Reveal on scroll
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('show');io.unobserve(e.target);}});},{threshold:.12,rootMargin:'0px 0px -50px 0px'});
  document.querySelectorAll('.reveal, .card, .t-card, .why-card, .stat-block').forEach(function(el){el.classList.add('reveal');io.observe(el);});

  // Counter
  function startCount(el){
    var to=parseFloat(el.getAttribute('data-count'))||0,suf=el.getAttribute('data-suffix')||'',start=performance.now(),dur=1800;
    function tick(now){var p=Math.min((now-start)/dur,1),eased=1-Math.pow(1-p,3),v=to*eased;
      el.textContent=(to>=1000?Math.floor(v).toLocaleString():Math.floor(v))+suf;
      if(p<1)requestAnimationFrame(tick);else el.textContent=(to>=1000?to.toLocaleString():to)+suf;}
    requestAnimationFrame(tick);
  }
  var cio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){startCount(e.target);cio.unobserve(e.target);}});},{threshold:.3});
  document.querySelectorAll('[data-count]').forEach(function(el){cio.observe(el);});

  // Dynamic auto-rotate for service & industry grids
  function rotate(sel,interval){
    var grid=document.querySelector(sel);if(!grid)return;
    var cards=grid.querySelectorAll('.dyn-card');if(!cards.length)return;
    var i=0;cards[0].classList.add('is-active');
    setInterval(function(){
      cards[i].classList.remove('is-active');
      i=(i+1)%cards.length;
      cards[i].classList.add('is-active');
    },interval);
  }
  rotate('#serviceGrid',2200);
  rotate('#industryGrid',1800);
  rotate('#processGrid',1600);

  // Language switcher + Google Translate
  var langBtn=document.getElementById('langBtn'),langMenu=document.getElementById('langMenu'),langLabel=document.getElementById('langLabel');
  if(langBtn&&langMenu){
    langBtn.addEventListener('click',function(e){e.stopPropagation();langMenu.classList.toggle('open');});
    document.addEventListener('click',function(){langMenu.classList.remove('open');});
    langMenu.querySelectorAll('.lang-opt').forEach(function(btn){
      btn.addEventListener('click',function(e){
        e.stopPropagation();
        var code=btn.getAttribute('data-lang');
        langLabel.innerHTML=btn.innerHTML;
        langMenu.classList.remove('open');
        var tries=0;function trySet(){var sel=document.querySelector('.goog-te-combo');
          if(sel){sel.value=code;sel.dispatchEvent(new Event('change'));}
          else if(tries++<25)setTimeout(trySet,200);}
        trySet();
      });
    });
  }
  // Google Translate init
  window.googleTranslateElementInit=function(){
    if(window.google&&window.google.translate){
      new google.translate.TranslateElement({pageLanguage:'en',autoDisplay:false},'google_translate_hidden');
    }
  };
  var s=document.createElement('script');
  s.src='//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  s.async=true;document.body.appendChild(s);
})();
