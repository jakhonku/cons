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

  // Mobile & Desktop Menu Toggle
  const menuBtn = document.getElementById('menuBtn');
  const navCloseBtn = document.getElementById('navCloseBtn');

  if (menuBtn && header) {
    menuBtn.addEventListener('click', () => {
      header.classList.add('nav-open');
    });
  }

  if (navCloseBtn && header) {
    navCloseBtn.addEventListener('click', (e) => {
      e.preventDefault();
      header.classList.remove('nav-open');
    });
  }

  // Hero Image Slider
  const slides = document.querySelectorAll('.hero-slider .slide');
  let currentSlide = 0;

  function nextSlide() {
    if (slides.length === 0) return;
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
  }

  // Change slide every 5 seconds
  if (slides.length > 0) {
    setInterval(nextSlide, 5000);
  }

  console.log('O‘zbekiston Davlat Konservatoriyasi site initialized');

  // --- Stats Animation ---
  const stats = document.querySelectorAll('.stat-num');
  const speed = 200;

  const animateStats = () => {
    stats.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText;
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 1);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
    });
  };

  const statsSection = document.querySelector('.stats-section');
  if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateStats();
        observer.unobserve(statsSection);
      }
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // --- News Filtering Logic ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const newsItems = document.querySelectorAll('.filter-item');

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle button active class
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.style.background = 'transparent';
          b.style.color = '#333';
          b.style.borderColor = '#ddd';
        });

        btn.classList.add('active');
        btn.style.background = '#202745';
        btn.style.color = 'white';
        btn.style.borderColor = '#202745';

        const filter = btn.getAttribute('data-filter');

        newsItems.forEach(item => {
          if (filter === 'all' || item.classList.contains(filter)) {
            item.style.display = 'block';
            item.style.opacity = '0';
            setTimeout(() => {
              item.style.transition = 'opacity 0.4s ease';
              item.style.opacity = '1';
            }, 10);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }
});

