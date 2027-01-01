const navbar=document.getElementById('navbar'),menuToggle=document.getElementById('menuToggle'),navLinks=document.getElementById('navLinks'),navItems=navLinks.querySelectorAll('a');
function updateNavbar(){navbar.classList.toggle('scrolled',window.scrollY>30)}updateNavbar();window.addEventListener('scroll',updateNavbar,{passive:true});
menuToggle.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Tutup menu navigasi':'Buka menu navigasi')});
navItems.forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','Buka menu navigasi')}));
const revealElements=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    // Toggle on entry and exit so the reveal animation can replay on every scroll.
    entry.target.classList.toggle('visible',entry.isIntersecting);
  }),{threshold:.14,rootMargin:'0px 0px -35px 0px'});
  revealElements.forEach(el=>observer.observe(el));
}else revealElements.forEach(el=>el.classList.add('visible'));
if(document.getElementById('lightbox')){
const lightbox=document.getElementById('lightbox'),lightboxImage=document.getElementById('lightboxImage'),lightboxCaption=document.getElementById('lightboxCaption'),lightboxClose=document.getElementById('lightboxClose');let previousFocus=null;
function openLightbox(button){previousFocus=button;lightboxImage.src=button.dataset.image;lightboxImage.alt=button.querySelector('img').alt;lightboxCaption.textContent=button.dataset.caption||'';lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';lightboxClose.focus()}
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');lightboxImage.src='';document.body.style.overflow='';if(previousFocus)previousFocus.focus()}
document.querySelectorAll('.gallery-item').forEach(button=>button.addEventListener('click',()=>openLightbox(button)));lightboxClose.addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&lightbox.classList.contains('open'))closeLightbox()});
}
document.getElementById('year').textContent=new Date().getFullYear();
