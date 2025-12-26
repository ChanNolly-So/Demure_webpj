// js/home.js - Only for Homepage (carousel + shared features)

// Add this at the top of each script.js
document.querySelectorAll('.nav-item').forEach(link => {
  link.classList.remove('active');

  const href = link.getAttribute('href');
  if (!href) return; // Skip if no href

  const linkPath = href.toLowerCase().replace('..', '').replace('/', '');

  const currentPath = (window.location.pathname || '/').toLowerCase();

  if (currentPath.includes(linkPath) || currentPath.endsWith(linkPath)) {
    link.classList.add('active');
  }
});
  // Hero Banner Carousel
  const carouselTrack = document.querySelector('.carousel-track');
  const slides = document.querySelectorAll('.carousel-slide');
  const leftArrow = document.querySelector('.carousel-arrow-left');
  const rightArrow = document.querySelector('.carousel-arrow-right');
  const dotsContainer = document.querySelector('.carousel-dots');

  if (carouselTrack && slides.length > 0) {
    let currentSlide = 0;
    const totalSlides = slides.length;
    let autoplayInterval;

    // Create dots dynamically if needed
    if (dotsContainer && dotsContainer.children.length === 0) {
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('carousel-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }

    const dots = document.querySelectorAll('.carousel-dot');

    function updateCarousel(direction = 'right') {
      slides.forEach(slide => slide.classList.remove('active', 'slide-in-left', 'slide-in-right'));
      dots.forEach(dot => dot.classList.remove('active'));

      slides[currentSlide].classList.add('active');
      slides[currentSlide].classList.add(direction === 'right' ? 'slide-in-right' : 'slide-in-left');
      dots[currentSlide].classList.add('active');

      carouselTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % totalSlides;
      updateCarousel('right');
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
      updateCarousel('left');
    }

    function goToSlide(index) {
      const direction = index > currentSlide ? 'right' : 'left';
      currentSlide = index;
      updateCarousel(direction);
    }

    // Events
    if (rightArrow) rightArrow.addEventListener('click', nextSlide);
    if (leftArrow) leftArrow.addEventListener('click', prevSlide);

    // Keyboard
    document.addEventListener('keydown', (e) => {
      const heroBanner = document.querySelector('.hero-banner');
      if (!heroBanner) return;
      const rect = heroBanner.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); prevSlide(); }
        if (e.key === 'ArrowRight') { e.preventDefault(); nextSlide(); }
      }
    });

    // Swipe
    let touchStartX = 0;
    carouselTrack.addEventListener('touchstart', (e) => touchStartX = e.changedTouches[0].screenX, { passive: true });
    carouselTrack.addEventListener('touchend', (e) => {
      const diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
    }, { passive: true });

    // Auto-play
    autoplayInterval = setInterval(nextSlide, 5000);
    const heroBanner = document.querySelector('.hero-banner');
    if (heroBanner) {
      heroBanner.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
      heroBanner.addEventListener('mouseleave', () => autoplayInterval = setInterval(nextSlide, 5000));
    }

    updateCarousel();
  }

  // Smooth scroll for # links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
