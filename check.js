
    (()=>{
      const nav=document.getElementById('nav'),menu=document.getElementById('menu'),progress=document.getElementById('progress');
      document.getElementById('year').textContent=new Date().getFullYear();
      menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.textContent=open?'×':'☰'});
      nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='☰'}));
      const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
      const reveal=document.querySelectorAll('.reveal');
      if('IntersectionObserver'in window&&!reduced){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -35px 0px'});reveal.forEach(el=>io.observe(el));document.documentElement.classList.add('animations-ready')}else reveal.forEach(el=>el.classList.add('is-visible'));
      const sections=[...document.querySelectorAll('main section[id]')];const links=[...nav.querySelectorAll('a[href^="#"]')];
      if('IntersectionObserver'in window){const si=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-35% 0px -55% 0px'});sections.forEach(s=>si.observe(s))}
      const update=()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?(scrollY/max)*100:0)+'%'};addEventListener('scroll',update,{passive:true});update();
    })();
  