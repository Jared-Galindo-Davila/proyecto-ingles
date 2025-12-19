/* =================================================
   UTILIDADES
================================================= */
const exists = (selector) => document.querySelector(selector);


/* =================================================
   PAGE LOAD – FADE IN
================================================= */
anime({
  targets: 'body',
  opacity: [0, 1],
  duration: 600,
  easing: 'easeOutQuad'
});


/* =================================================
   PAGE TRANSITION – LINKS
================================================= */
document.querySelectorAll('a[href]').forEach(link => {
  const url = link.getAttribute('href');

  if (url.startsWith('http') || url.startsWith('#')) return;

  link.addEventListener('click', e => {
    e.preventDefault();

    anime({
      targets: 'body',
      opacity: [1, 0],
      duration: 450,
      easing: 'easeInQuad',
      complete: () => {
        window.location.href = url;
      }
    });
  });
});


/* =================================================
   HOME – HERO
================================================= */
if (exists('.title')) {
  anime({
    targets: '.title',
    translateY: [-60, 0],
    opacity: [0, 1],
    duration: 1300,
    easing: 'easeOutExpo'
  });
}

if (exists('.subtitle')) {
  anime({
    targets: '.subtitle',
    translateY: [30, 0],
    opacity: [0, 1],
    delay: 400,
    duration: 1100,
    easing: 'easeOutExpo'
  });
}


/* =================================================
   ABOUT ME – TIMELINE SUAVE
================================================= */
if (exists('.about-title')) {
  anime.timeline()
    .add({
      targets: '.about-title',
      translateY: [-40, 0],
      opacity: [0, 1],
      duration: 900,
      easing: 'easeOutExpo'
    })
    .add({
      targets: '.about-text',
      translateY: [25, 0],
      opacity: [0, 1],
      duration: 1100,
      easing: 'easeOutExpo'
    }, '-=500');
}


/* =================================================
   HOME – ALBUM
================================================= */
if (exists('.card')) {
  anime({
    targets: '.card',
    opacity: [0, 1],
    translateY: [60, 0],
    scale: [0.9, 1],
    delay: anime.stagger(160, { start: 300 }),
    duration: 900,
    easing: 'easeOutCubic'
  });
}


/* =================================================
   ROOMS – CARTELERA CINE
================================================= */
if (exists('.poster')) {
  anime({
    targets: '.poster',
    opacity: [0, 1],
    translateY: [40, 0],
    scale: [0.85, 1],
    rotateY: ['20deg', '0deg'],
    delay: anime.stagger(200),
    duration: 1100,
    easing: 'easeOutExpo'
  });

  document.querySelectorAll('.poster').forEach(poster => {
    poster.addEventListener('mouseenter', () => {
      anime({
        targets: poster,
        scale: 1.1,
        translateY: -20,
        duration: 400,
        easing: 'easeOutQuad'
      });
    });

    poster.addEventListener('mouseleave', () => {
      anime({
        targets: poster,
        scale: 1,
        translateY: 0,
        duration: 400,
        easing: 'easeOutQuad'
      });
    });
  });
}


/* =================================================
   JOBS – SLIDER CINEMÁTICO + FLECHAS
================================================= */
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.arrow.right');
const prevBtn = document.querySelector('.arrow.left');

if (slides.length > 0) {
  let current = 0;
  let isAnimating = false;

  slides[current].classList.add('active');

  const changeSlide = (nextIndex) => {
    if (isAnimating) return;
    isAnimating = true;

    anime({
      targets: slides[current],
      opacity: [1, 0],
      scale: [1, 0.92],
      duration: 600,
      easing: 'easeInCubic',
      complete: () => {
        slides[current].classList.remove('active');
        current = nextIndex;
        slides[current].classList.add('active');

        anime({
          targets: slides[current],
          opacity: [0, 1],
          scale: [0.92, 1],
          duration: 800,
          easing: 'easeOutExpo',
          complete: () => isAnimating = false
        });
      }
    });
  };

  /* Flechas */
  if (nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      changeSlide((current + 1) % slides.length);
    });

    prevBtn.addEventListener('click', () => {
      changeSlide((current - 1 + slides.length) % slides.length);
    });
  }

  /* Automático */
  setInterval(() => {
    changeSlide((current + 1) % slides.length);
  }, 4000);
}
/* =================================================
   MODO CLARO / OSCURO
================================================= */
const toggle = document.getElementById('theme-toggle');

if (toggle) {
  toggle.addEventListener('click', () => {
    document.body.classList.toggle('light');

    if (document.body.classList.contains('light')) {
      toggle.textContent = '☀️';
      localStorage.setItem('theme', 'light');
    } else {
      toggle.textContent = '🌙';
      localStorage.setItem('theme', 'dark');
    }
  });

  // Mantener tema al recargar
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light');
    toggle.textContent = '☀️';
  }
}

/* =================================================
   FUTURE JOB – ANIMACIÓN ENTRADA
================================================= */
if (exists('.future-card')) {
  anime({
    targets: '.future-card',
    opacity: [0, 1],
    translateY: [60, 0],
    scale: [0.9, 1],
    duration: 1200,
    easing: 'easeOutExpo'
  });
}
