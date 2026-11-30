'use strict';
const photos = window.MICHELLE_PHOTOS.filter(photo => photo.category !== 'Featured');
const categories = ['Weddings', 'Couples', 'Families', 'Maternity', 'Matric', 'Portraits', 'Pets'];
// Interleave the collections so the opening gallery represents Michelle's range.
const curated = Array.from({ length: 6 }, (_, i) => categories.map(category => photos.filter(photo => photo.category === category)[i])).flat().filter(Boolean);
const gallery = document.querySelector('#gallery');
const loadMore = document.querySelector('#load-more');
const status = document.querySelector('#gallery-status');
let currentFilter = 'All';
let shown = 6;
let filtered = curated;
let currentPhoto = 0;
let previousFocus;
const lightbox = document.querySelector('#lightbox');
const viewerImage = document.querySelector('#lightbox-image');

function renderGallery() {
  gallery.replaceChildren();
  filtered.slice(0, shown).forEach((photo, index) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'gallery-card';
    card.setAttribute('aria-label', `View ${photo.alt}`);
    const wrap = document.createElement('span');
    wrap.className = 'photo-wrap';
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    image.decoding = 'async';
    wrap.append(image);
    const meta = document.createElement('span');
    meta.className = 'photo-meta';
    const label = document.createElement('span');
    label.textContent = photo.category;
    const viewLabel = document.createElement('span');
    viewLabel.className = 'view-label';
    viewLabel.textContent = 'View photograph';
    meta.append(label, viewLabel);
    card.append(wrap, meta);
    card.addEventListener('click', () => openPhoto(index));
    gallery.append(card);
  });
  loadMore.hidden = shown >= filtered.length;
  status.textContent = `Showing ${Math.min(shown, filtered.length)} of ${filtered.length} photographs${currentFilter === 'All' ? '' : ` in ${currentFilter}`}.`;
}

document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    currentFilter = button.dataset.filter;
    filtered = currentFilter === 'All' ? curated : curated.filter(photo => photo.category === currentFilter);
    shown = 6;
    document.querySelectorAll('[data-filter]').forEach(filter => {
      const active = filter === button;
      filter.classList.toggle('active', active);
      filter.setAttribute('aria-pressed', String(active));
    });
    renderGallery();
  });
});
loadMore.addEventListener('click', () => {
  const firstNewIndex = Math.min(shown, filtered.length);
  shown += 9;
  renderGallery();
  gallery.children[firstNewIndex]?.focus({ preventScroll: true });
});

function updatePhoto() {
  const photo = filtered[currentPhoto];
  viewerImage.src = photo.src;
  viewerImage.alt = photo.alt;
  document.querySelector('#lightbox-count').textContent = `${currentPhoto + 1} / ${filtered.length}`;
  document.querySelector('#lightbox-caption').textContent = `${photo.category} · Michelle McCann Photography`;
}
function openPhoto(index) {
  previousFocus = document.activeElement;
  currentPhoto = index;
  updatePhoto();
  lightbox.showModal();
  document.body.classList.add('modal-open');
  document.querySelector('#lightbox-close').focus();
}
function stepPhoto(step) {
  currentPhoto = (currentPhoto + step + filtered.length) % filtered.length;
  updatePhoto();
}
document.querySelector('#lightbox-prev').addEventListener('click', () => stepPhoto(-1));
document.querySelector('#lightbox-next').addEventListener('click', () => stepPhoto(1));
document.querySelector('#lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
lightbox.addEventListener('close', () => { document.body.classList.remove('modal-open'); previousFocus?.focus({ preventScroll: true }); });
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') { event.preventDefault(); stepPhoto(1); }
  if (event.key === 'ArrowLeft') { event.preventDefault(); stepPhoto(-1); }
});
let touchStart = null;
viewerImage.addEventListener('touchstart', event => { touchStart = event.changedTouches[0].clientX; }, { passive: true });
viewerImage.addEventListener('touchend', event => {
  if (touchStart === null) return;
  const distance = event.changedTouches[0].clientX - touchStart;
  if (Math.abs(distance) > 55) stepPhoto(distance < 0 ? 1 : -1);
  touchStart = null;
}, { passive: true });

const menuToggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() { menuToggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open'); }
menuToggle.addEventListener('click', () => {
  const expanded = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(expanded));
  navigation.classList.toggle('is-open', expanded);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('is-open')) { closeMenu(); menuToggle.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.site-header')) closeMenu(); });
document.querySelectorAll('[data-session]').forEach(link => link.addEventListener('click', () => { document.querySelector('#session').value = link.dataset.session; }));
document.querySelectorAll('.session-list details').forEach(detail => detail.addEventListener('toggle', () => {
  if (detail.open) document.querySelectorAll('.session-list details').forEach(other => { if (other !== detail) other.open = false; });
}));

const form = document.querySelector('#enquiry-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const session = data.get('session') || 'Photography';
  const subject = `${session} enquiry from ${data.get('name').trim()}`;
  const body = `Hi Michelle,\n\n${data.get('message').trim()}\n\nName: ${data.get('name').trim()}\nEmail: ${data.get('email').trim()}\nSession: ${session}\nPreferred date: ${data.get('date') || 'To be discussed'}\n\nI look forward to hearing from you!`;
  const whatsapp = document.querySelector('#whatsapp-enquiry');
  whatsapp.href = `https://wa.me/27716865328?text=${encodeURIComponent(body)}`;
  whatsapp.hidden = false;
  const formStatus = document.querySelector('#form-status');
  formStatus.textContent = 'Your enquiry is ready in your email app. Please press Send there to send it. If your email app did not open, use WhatsApp below or email Michelle directly.';
  formStatus.hidden = false;
  window.location.href = `mailto:info@michellemccann.co.za?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('motion-ready');
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
renderGallery();
