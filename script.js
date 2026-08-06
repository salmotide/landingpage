document.addEventListener('DOMContentLoaded', () => {
  const nav = document.querySelector('.navbar');
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.mobile-menu');
  const closeMenu = () => { toggle.classList.remove('active'); toggle.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); };
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 60), { passive: true });
  toggle.addEventListener('click', () => { const open = toggle.classList.toggle('active'); toggle.setAttribute('aria-expanded', String(open)); menu.classList.toggle('open', open); });
  menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
  const hero = document.querySelector('.hero');
  hero.style.setProperty('--blue-scale', '1');
  hero.addEventListener('pointermove', event => {
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    hero.style.setProperty('--blue-left', `${event.clientX - bounds.left - 315}px`);
    hero.style.setProperty('--blue-top', `${event.clientY - bounds.top - 315}px`);
    hero.style.setProperty('--blue-scale', (1 + Math.min(1, Math.hypot(x - .5, y - .5) * 1.4) * .06).toFixed(3));
  }, { passive: true });
  hero.addEventListener('pointerleave', () => {
    hero.style.setProperty('--blue-left', '-10%');
    hero.style.setProperty('--blue-top', '5%');
    hero.style.setProperty('--blue-scale', '1');
  });
});

