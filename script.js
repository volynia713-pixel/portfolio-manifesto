const revealNodes = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.16 });

revealNodes.forEach((node) => revealObserver.observe(node));

const navLinks = [...document.querySelectorAll('.topnav a')];
const observedSections = [...document.querySelectorAll('main section[id]')];

const syncNavState = (id) => {
  navLinks.forEach((link) => {
    const active = link.getAttribute('href') === `#${id}`;
    link.style.color = active ? '#f5f7fb' : 'rgba(245,247,251,0.68)';
  });
};

const sectionObserver = new IntersectionObserver((entries) => {
  const visibleEntries = entries.filter((entry) => entry.isIntersecting);
  if (!visibleEntries.length) return;

  visibleEntries
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
    .slice(0, 1)
    .forEach((entry) => syncNavState(entry.target.id));
}, {
  threshold: [0.2, 0.35, 0.55],
  rootMargin: '-10% 0px -35% 0px'
});

observedSections.forEach((section) => sectionObserver.observe(section));

const topbar = document.querySelector('.topbar');
window.addEventListener('scroll', () => {
  if (!topbar) return;
  topbar.style.borderBottom = window.scrollY > 16 ? '1px solid rgba(255,255,255,0.08)' : '1px solid transparent';
});
