// ===== Mobile nav toggle =====
const navToggle = document.querySelector('.nav-toggle');
const headerInner = document.querySelector('.header-inner');

if (navToggle && headerInner) {
  navToggle.addEventListener('click', () => {
    const isOpen = headerInner.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile nav after a link is tapped
  headerInner.querySelectorAll('.main-nav a').forEach((link) => {
    link.addEventListener('click', () => {
      headerInner.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// ===== Accordion (FAQ) =====
document.querySelectorAll('.acc-trigger').forEach((trigger) => {
  const panel = trigger.nextElementSibling;

  trigger.addEventListener('click', () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    // Close any other open panel for a single-open accordion feel
    document.querySelectorAll('.acc-trigger[aria-expanded="true"]').forEach((openTrigger) => {
      if (openTrigger !== trigger) {
        openTrigger.setAttribute('aria-expanded', 'false');
        openTrigger.nextElementSibling.style.maxHeight = '0px';
      }
    });

    trigger.setAttribute('aria-expanded', String(!isOpen));
    panel.style.maxHeight = isOpen ? '0px' : panel.scrollHeight + 'px';
  });
});

// ===== Scroll reveal ("developing" effect on section content) =====
const revealEls = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window && revealEls.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: just show everything
  revealEls.forEach((el) => el.classList.add('in-view'));
}
