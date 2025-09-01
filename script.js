// ---------- Mobile nav toggle ----------
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if(toggle){
  toggle.addEventListener('click', ()=>{
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  });
}

// ---------- Lightbox ----------
const images = [
  'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1503264116251-35a269479413?auto=format&fit=crop&w=1600&q=80',
  'https://images.unsplash.com/photo-1493244040629-496f6d136cc3?auto=format&fit=crop&w=1600&q=80'
];

const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbClose = document.getElementById('lb-close');

function openLightbox(i){
  lbImg.src = images[i];
  lb.style.display = 'flex';
}
function closeLightbox(){
  lb.style.display = 'none';
  lbImg.src = '';
}
lbClose.addEventListener('click', closeLightbox);
lb.addEventListener('click', (e)=>{
  if(e.target===lb) closeLightbox();
});
document.addEventListener('keydown',(e)=>{
  if(e.key==='Escape') closeLightbox();
});