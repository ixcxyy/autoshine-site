// simple smooth reveal on scroll
const reveal = () => {
  document.querySelectorAll('.card, .panel, .price').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight - 80) el.style.transform = 'translateY(0)';
  });
};
window.addEventListener('scroll', reveal);
window.addEventListener('load', reveal);
