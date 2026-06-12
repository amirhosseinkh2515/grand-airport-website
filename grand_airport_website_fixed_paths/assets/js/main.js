
(function(){
  const menuButton=document.querySelector('.menu-toggle');
  const mobileMenu=document.querySelector('#mobile-menu');
  if(menuButton&&mobileMenu){
    menuButton.addEventListener('click',()=>{const isOpen=mobileMenu.classList.toggle('is-open');menuButton.setAttribute('aria-expanded',String(isOpen));});
    mobileMenu.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mobileMenu.classList.remove('is-open');menuButton.setAttribute('aria-expanded','false');}));
  }
  const year=document.querySelector('#year'); if(year) year.textContent=new Date().getFullYear();
  const arrival=document.querySelector('input[name="arrival"]');
  const departure=document.querySelector('input[name="departure"]');
  if(arrival&&departure){
    const today=new Date(); const tomorrow=new Date(today); tomorrow.setDate(today.getDate()+1);
    const fmt=d=>d.toISOString().slice(0,10);
    if(!arrival.value) arrival.value=fmt(today); if(!departure.value) departure.value=fmt(tomorrow);
    arrival.addEventListener('change',()=>{ if(departure.value<=arrival.value){ const d=new Date(arrival.value); d.setDate(d.getDate()+1); departure.value=fmt(d); } });
  }
})();
