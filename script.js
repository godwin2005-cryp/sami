// Mark active nav link
(function(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a=>{
    const isActive = a.getAttribute('href') === path || (path === '' && a.getAttribute('href')==='index.html');
    if(isActive) a.classList.add('active');
  });
})();

// Floating hearts
(function(){
  const colors = ['#ff4d6d','#ff6b81','#ff8fa3','#ffb3c1'];
  function spawnHeart(x,y){
    const d = document.createElement('div');
    const size = 10 + Math.random()*18;
    d.className = 'fh';
    d.style.left = x+'px';
    d.style.top = y+'px';
    d.style.width = size+'px';
    d.style.height = size+'px';
    d.style.background = colors[Math.floor(Math.random()*colors.length)];
    d.style.clipPath = 'polygon(50% 80%, 0 35%, 20% 0, 50% 20%, 80% 0, 100% 35%)';
    d.style.borderRadius = '6px';
    document.body.appendChild(d);
    const dx = (Math.random()-0.5)*60; const dy = -80 - Math.random()*60; const rot = (Math.random()-0.5)*60;
    d.animate([
      {transform:`translate(0,0) rotate(0deg)`, opacity:0.95},
      {transform:`translate(${dx/2}px, ${dy/2}px) rotate(${rot/2}deg)`, opacity:.9},
      {transform:`translate(${dx}px, ${dy}px) rotate(${rot}deg)`, opacity:0}
    ],{duration:1200+Math.random()*800, easing:'ease-out'}).onfinish = ()=> d.remove();
  }
  document.addEventListener('click', e=> spawnHeart(e.clientX, e.clientY));
  setInterval(()=>{
    const x = Math.random()*window.innerWidth;
    const y = window.innerHeight - 20;
    spawnHeart(x,y);
  }, 1200);
})();

// Simple form handler (no backend)
(function(){
  const form = document.querySelector('form[data-kind="apology"]');
  if(!form) return;
  form.addEventListener('submit', e=>{
    e.preventDefault();
    const msg = form.querySelector('textarea')?.value?.trim();
    alert(msg ? "Merci, Samira lira ce message." : "Message vide. Essaie d'y mettre ton cœur.");
    form.reset();
  });
})();
