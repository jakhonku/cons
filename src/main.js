document.addEventListener('DOMContentLoaded', () => {
  // Navigation Background Change on Scroll
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Intersection Observer for Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Select elements to reveal
  const elementsToReveal = document.querySelectorAll('.faculty-card, .dept-item, .section-header, .about-text, .about-img-group, .news-card, .quote-box');
  
  elementsToReveal.forEach((el, index) => {
    el.classList.add('reveal-init');
    // Stagger effect for grid items
    if (el.classList.contains('faculty-card') || el.classList.contains('dept-item')) {
      el.style.transitionDelay = `${(index % 4) * 0.1}s`;
    }
    revealObserver.observe(el);
  });

  // Inject animation styles
  document.head.insertAdjacentHTML('beforeend', `
    <style>
      .reveal-init {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
      }
      .revealed {
        opacity: 1;
        transform: translateY(0);
      }
    </style>
  `);

  console.log('O\'zbekiston Davlat Konservatoriyasi site initialized');
});

