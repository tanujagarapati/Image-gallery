// 20 images. Put your photos in the images/ folder with the file names below (e.g. images/biryani.jpg).
// If a file is missing, an online sample photo (fallback) is shown instead.
const photos = [
  { src: 'images/biriyani.jpg', title: 'Biryani', cat: 'food' },
  { src: 'images/dosa.jpg', title: 'South Indian dosa', cat: 'food' },
  { src: 'images/diwali.jpg', title: 'Diwali lamps', cat: 'festivals' },
  { src: 'images/holi.jpg', title: 'Holi colours', cat: 'festivals' },
  { src: 'images/tajmahal.jpg', title: 'Taj Mahal', cat: 'culture' },
  { src: 'images/indianmarket.jpg', title: 'Indian market', cat: 'culture' },
];
const gallery = document.getElementById('gallery');
const lb = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbCap = document.getElementById('lb-cap');
let visible = [...photos.keys()];   // indexes of photos currently shown (after filtering)
let pos = 0;                        // position inside `visible`

// Build gallery
photos.forEach((p, i) => {
  const d = document.createElement('div');
  d.className = 'item'; d.dataset.cat = p.cat;
  d.innerHTML = `<img src="${p.src}" alt="${p.title}" loading="lazy"><span>${p.title}</span>`;
  const im = d.querySelector('img');
  im.onerror = () => { im.onerror = null; im.src = p.fallback; };   // local file missing -> online sample
  d.onclick = () => open(visible.indexOf(i));
  gallery.append(d);
});

// Lightbox
function open(p) { pos = p; render(); lb.hidden = false; }
function render() {
  const ph = photos[visible[pos]];
  lbImg.onerror = () => { lbImg.onerror = null; lbImg.src = ph.fallback; };
  lbImg.src = ph.src; lbImg.alt = ph.title; lbCap.textContent = ph.title;
}
const step = d => { pos = (pos + d + visible.length) % visible.length; render(); };
document.getElementById('next').onclick = () => step(1);
document.getElementById('prev').onclick = () => step(-1);
document.getElementById('close').onclick = () => lb.hidden = true;
lb.onclick = e => { if (e.target === lb) lb.hidden = true; };
document.addEventListener('keydown', e => {
  if (lb.hidden) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'Escape') lb.hidden = true;
});

// Category filter (bonus)
document.getElementById('filters').onclick = e => {
  const f = e.target.dataset.f; if (!f) return;
  document.querySelectorAll('#filters button').forEach(b => b.classList.toggle('active', b === e.target));
  visible = [];
  document.querySelectorAll('.item').forEach((el, i) => {
    const show = f === 'all' || el.dataset.cat === f;
    el.classList.toggle('hide', !show);
    if (show) visible.push(i);
  });
};
