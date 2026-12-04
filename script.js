'use strict';
const message = 'السلام عليكم، تواصلت معكم عبر الموقع الإلكتروني لشركة الجنوب للبناء والعقارات، وأرغب في الاستفسار عن خدماتكم والمشاريع العقارية المتوفرة بالوطية – طانطان. شكراً.';
document.querySelectorAll('[data-whatsapp], [data-service]').forEach(link => {
  const text = link.dataset.service ? `السلام عليكم، تواصلت معكم عبر موقع شركة الجنوب للبناء والعقارات، وأرغب في الاستفسار عن خدمة ${link.dataset.service} بالوطية – طانطان. شكراً.` : message;
  link.href = `https://wa.me/212620602679?text=${encodeURIComponent(text)}`;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
});
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'فتح القائمة'); }
menu.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'إغلاق القائمة' : 'فتح القائمة'); });
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if(event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') { closeMenu(); menu.focus(); } });
document.addEventListener('click', event => { if (!event.target.closest('.header')) closeMenu(); });
window.matchMedia('(min-width: 768px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('reveal'); observer.unobserve(entry.target); } }), { threshold: .08 });
  document.querySelectorAll('.service-card, .gallery figure, .values > div').forEach(el => observer.observe(el));
}
