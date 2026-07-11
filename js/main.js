/**
 * SELECT ROOFING + GUTTERING
 * Main JavaScript - Interactions & Animations
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ===============================
     1. LOADING SCREEN
     =============================== */

  const loadingScreen = document.querySelector('.loading-screen');
  if (loadingScreen) {
    setTimeout(() => {
      loadingScreen.classList.add('loading-screen--hidden');
      setTimeout(() => {
        loadingScreen.style.display = 'none';
      }, 800);
    }, 2000);
  }

  /* ===============================
     2. NAVIGATION
     =============================== */

  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('.menu-toggle');
  const mobileMenu = document.querySelector('.mobile-menu');
  let lastScroll = 0;
  let scrollTimer = null;

  // Scroll behavior
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // Add scrolled class
    if (currentScroll > 50) {
      header.classList.add('site-header--scrolled');
    } else {
      header.classList.remove('site-header--scrolled');
    }

    // Hide/show on scroll direction
    if (currentScroll > lastScroll && currentScroll > 200) {
      header.classList.add('site-header--hidden');
    } else {
      header.classList.remove('site-header--hidden');
    }

    lastScroll = currentScroll;
  }, { passive: true });

  // Mobile menu toggle
  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('mobile-menu--open');
      mobileMenu.classList.toggle('mobile-menu--open');
      menuToggle.classList.toggle('menu-toggle--active');
      document.body.style.overflow = isOpen ? '' : 'hidden';
    });

    // Close on link click
    mobileMenu.querySelectorAll('.mobile-menu__link').forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.remove('mobile-menu--open');
        menuToggle.classList.remove('menu-toggle--active');
        document.body.style.overflow = '';
      });
    });
  }

  /* ===============================
     3. SCROLL REVEAL
     =============================== */

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal--visible');

        if (entry.target.classList.contains('stagger-children')) {
          entry.target.classList.add('stagger-children--visible');
        }

        if (entry.target.classList.contains('image-reveal')) {
          entry.target.classList.add('image-reveal--visible');
        }
      }
    });
  }, {
    threshold: 0.05,
    rootMargin: '0px'
  });

  // Observe elements immediately - already visible ones will trigger
  document.querySelectorAll('.reveal, .stagger-children, .image-reveal').forEach(el => {
    revealObserver.observe(el);
  });

  // Fallback: after loading screen, force-reveal any elements still hidden
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.reveal--visible)').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('reveal--visible');
        if (el.classList.contains('stagger-children')) {
          el.classList.add('stagger-children--visible');
        }
        if (el.classList.contains('image-reveal')) {
          el.classList.add('image-reveal--visible');
        }
      }
    });
  }, 2500);

  /* ===============================
     4. HERO ANIMATIONS
     =============================== */

  const heroReveals = document.querySelectorAll('.hero-reveal');
  if (heroReveals.length) {
    setTimeout(() => {
      heroReveals.forEach((el, i) => {
        el.classList.add('hero-reveal--visible');
        el.style.animationDelay = `${0.1 + (i * 0.2)}s`;
      });
    }, 2200); // After loading screen
  }

  /* ===============================
     5. SMOOTH SCROLL
     =============================== */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ===============================
     6. FAQ ACCORDION
     =============================== */

  document.querySelectorAll('.faq__question').forEach(question => {
    question.addEventListener('click', () => {
      const item = question.closest('.faq__item');
      const isOpen = item.classList.contains('faq__item--open');

      // Close all other items
      const parent = item.closest('.faq');
      if (parent) {
        parent.querySelectorAll('.faq__item--open').forEach(openItem => {
          if (openItem !== item) {
            openItem.classList.remove('faq__item--open');
          }
        });
      }

      item.classList.toggle('faq__item--open');
    });
  });

  /* ===============================
     7. TESTIMONIAL CAROUSEL
     =============================== */

  const testimonialTrack = document.querySelector('.testimonials-track');
  if (testimonialTrack) {
    const container = testimonialTrack.closest('.testimonials__container');
    const prevBtn = container?.querySelector('.testimonials-btn--prev');
    const nextBtn = container?.querySelector('.testimonials-btn--next');
    const dots = container?.querySelectorAll('.testimonials-dot');
    const cards = testimonialTrack.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    let posGap = 32; // matches CSS --space-lg (2rem = 32px)

    const getVisibleCount = () => window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;

    const getMaxIndex = () => Math.max(0, cards.length - getVisibleCount());

    const getCardWidth = () => cards.length ? cards[0].getBoundingClientRect().width : 0;

    const slideTo = (index) => {
      currentIndex = Math.max(0, Math.min(index, getMaxIndex()));
      const cardW = getCardWidth();
      const offset = -(currentIndex * (cardW + posGap));
      testimonialTrack.style.transform = `translateX(${offset}px)`;
      dots?.forEach((dot, i) => {
        dot.classList.toggle('testimonials-dot--active', i === currentIndex);
      });
    };

    const nextSlide = () => {
      if (currentIndex < getMaxIndex()) slideTo(currentIndex + 1);
      else slideTo(0);
    };

    const prevSlide = () => {
      if (currentIndex > 0) slideTo(currentIndex - 1);
      else slideTo(getMaxIndex());
    };

    nextBtn?.addEventListener('click', nextSlide);
    prevBtn?.addEventListener('click', prevSlide);

    dots?.forEach(dot => {
      dot.addEventListener('click', () => slideTo(parseInt(dot.dataset.index)));
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => slideTo(currentIndex), 150);
    });

    setTimeout(() => slideTo(0), 300);
    setTimeout(() => slideTo(0), 800);

    let autoPlay = setInterval(nextSlide, 5000);
    const restartAutoPlay = () => {
      clearInterval(autoPlay);
      autoPlay = setInterval(nextSlide, 5000);
    };

    container?.addEventListener('mouseenter', () => clearInterval(autoPlay));
    container?.addEventListener('mouseleave', restartAutoPlay);

    // Touch swipe
    let touchX = 0;
    testimonialTrack.addEventListener('touchstart', (e) => {
      touchX = e.changedTouches[0].screenX;
      clearInterval(autoPlay);
    }, { passive: true });
    testimonialTrack.addEventListener('touchend', (e) => {
      const diff = touchX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 50) {
        diff > 0 ? nextSlide() : prevSlide();
      }
      restartAutoPlay();
    }, { passive: true });
  }

  /* ===============================
     8. TIMELINE SCROLL ANIMATION
     =============================== */

  const timeline = document.querySelector('.timeline');
  if (timeline) {
    const steps = timeline.querySelectorAll('.timeline__step');
    const progress = timeline.querySelector('.timeline__progress');

    const timelineObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          steps.forEach((step, i) => {
            setTimeout(() => {
              step.classList.add('timeline__step--active');
              if (progress) {
                const pct = ((i + 1) / steps.length) * 100;
                progress.style.width = `${pct}%`;
              }
            }, i * 300);
          });
        } else {
          steps.forEach(step => step.classList.remove('timeline__step--active'));
          if (progress) progress.style.width = '0%';
        }
      });
    }, { threshold: 0.3 });

    // Also activate on individual step hover
    steps.forEach((step, i) => {
      step.addEventListener('mouseenter', () => {
        steps.forEach(s => s.classList.remove('timeline__step--active'));
        for (let j = 0; j <= i; j++) {
          steps[j].classList.add('timeline__step--active');
        }
        if (progress) {
          const pct = ((i + 1) / steps.length) * 100;
          progress.style.width = `${pct}%`;
        }
      });
    });

    timelineObserver.observe(timeline);
  }

  /* ===============================
     9. COUNTER ANIMATION
     =============================== */

  const counters = document.querySelectorAll('.stat-number');
  if (counters.length) {
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const targetValue = parseInt(target.dataset.target) || 0;
          const duration = parseInt(target.dataset.duration) || 2000;
          const startTime = performance.now();

          const updateCounter = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentValue = Math.floor(eased * targetValue);

            target.textContent = currentValue.toLocaleString();

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            }
          };

          requestAnimationFrame(updateCounter);
          counterObserver.unobserve(target);
        }
      });
    }, { threshold: 0.5 });

    counters.forEach(counter => counterObserver.observe(counter));
  }

  /* ===============================
     10. BEFORE/AFTER SLIDER
     =============================== */

  const beforeAfterSliders = document.querySelectorAll('.before-after');
  beforeAfterSliders.forEach(slider => {
    const overlay = slider.querySelector('.before-after__overlay');
    const handle = slider.querySelector('.before-after__handle');
    let isDragging = false;

    const updateSlider = (x) => {
      const rect = slider.getBoundingClientRect();
      let pct = ((x - rect.left) / rect.width) * 100;
      pct = Math.max(0, Math.min(100, pct));
      if (overlay) overlay.style.width = `${pct}%`;
      if (handle) handle.style.left = `${pct}%`;
    };

    const onMouseDown = (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    };

    const onMouseMove = (e) => {
      if (!isDragging) return;
      updateSlider(e.clientX);
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onTouchMove = (e) => {
      const touch = e.touches[0];
      updateSlider(touch.clientX);
    };

    if (handle) {
      handle.addEventListener('mousedown', onMouseDown);
      slider.addEventListener('touchstart', (e) => {
        const touch = e.touches[0];
        updateSlider(touch.clientX);
      });
    }

    slider.addEventListener('mousemove', onMouseMove);
    slider.addEventListener('mouseleave', onMouseUp);
    window.addEventListener('mouseup', onMouseUp);
    slider.addEventListener('touchmove', onTouchMove);
    slider.addEventListener('touchend', () => { isDragging = false; });
  });

  /* ===============================
     11. FORM VALIDATION
     =============================== */

  document.querySelectorAll('.needs-validation').forEach(form => {
    const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');

    const validateField = (input) => {
      const errorEl = input.parentElement.querySelector('.form-error');
      if (!input.value.trim()) {
        input.classList.add('form-input--error');
        if (errorEl) errorEl.textContent = 'This field is required';
        return false;
      }

      if (input.type === 'email' && input.value.trim()) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          input.classList.add('form-input--error');
          if (errorEl) errorEl.textContent = 'Please enter a valid email';
          return false;
        }
      }

      if (input.type === 'tel' && input.value.trim()) {
        const phoneRegex = /^[0-9\s\+\-\(\)]{8,20}$/;
        if (!phoneRegex.test(input.value.trim())) {
          input.classList.add('form-input--error');
          if (errorEl) errorEl.textContent = 'Please enter a valid phone number';
          return false;
        }
      }

      input.classList.remove('form-input--error');
      return true;
    };

    inputs.forEach(input => {
      input.addEventListener('blur', () => validateField(input));
      input.addEventListener('input', () => {
        if (input.classList.contains('form-input--error')) {
          validateField(input);
        }
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let isValid = true;

      inputs.forEach(input => {
        if (!validateField(input)) {
          isValid = false;
        }
      });

      if (isValid) {
        // Show success
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
          const originalText = submitBtn.textContent;
          submitBtn.textContent = 'Sending...';
          submitBtn.disabled = true;

          setTimeout(() => {
            const successMsg = form.querySelector('.form-success') || document.createElement('div');
            successMsg.className = 'form-success';
            successMsg.textContent = 'Thank you! We will be in touch shortly.';
            successMsg.style.cssText = 'padding: 1rem; background: rgba(16, 185, 129, 0.1); border: 1px solid #10B981; border-radius: 8px; color: #10B981; margin-top: 1rem; font-weight: 500;';

            if (!form.querySelector('.form-success')) {
              form.appendChild(successMsg);
            }

            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
            form.reset();
          }, 1500);
        }
      }
    });
  });

  /* ===============================
     12. PARALLAX IMAGES
     =============================== */

  const parallaxImages = document.querySelectorAll('.parallax');
  if (parallaxImages.length && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('scroll', () => {
      parallaxImages.forEach(img => {
        const rect = img.getBoundingClientRect();
        const speed = parseFloat(img.dataset.speed || 0.15);
        const yPos = -(rect.top * speed);
        img.style.transform = `translateY(${yPos}px)`;
      });
    }, { passive: true });
  }

  /* ===============================
     13. COLOUR SWATCH INTERACTION
     =============================== */

  document.querySelectorAll('.colour-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
      const swatch = card.querySelector('.colour-card__swatch');
      if (swatch) {
        swatch.style.transform = 'scale(1.08)';
      }
    });

    card.addEventListener('mouseleave', () => {
      const swatch = card.querySelector('.colour-card__swatch');
      if (swatch) {
        swatch.style.transform = 'scale(1)';
      }
    });
  });

  /* ===============================
     14. SERVICE CARD HOVER
     =============================== */

  document.querySelectorAll('.service-card').forEach(card => {
    const cta = card.querySelector('.service-card__cta');
    if (cta) {
      card.addEventListener('mouseenter', () => {
        cta.style.gap = '0.75rem';
      });
      card.addEventListener('mouseleave', () => {
        cta.style.gap = '0.375rem';
      });
    }
  });

  /* ===============================
     15. BUTTON RIPPLE EFFECT
     =============================== */

  document.querySelectorAll('.btn--ripple').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const rect = this.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('span');
      ripple.style.cssText = `
        position: absolute;
        width: 20px;
        height: 20px;
        background: rgba(255,255,255,0.3);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        transform: translate(-50%, -50%) scale(0);
        animation: rippleAnim 0.6s ease-out forwards;
        pointer-events: none;
      `;

      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  /* Inject ripple keyframes if not present */
  if (!document.querySelector('#ripple-style')) {
    const style = document.createElement('style');
    style.id = 'ripple-style';
    style.textContent = `
      @keyframes rippleAnim {
        to { transform: translate(-50%, -50%) scale(20); opacity: 0; }
      }
    `;
    document.head.appendChild(style);
  }

  /* ===============================
     16. TOUCH DEVICE DETECTION
     =============================== */

  if ('ontouchstart' in window) {
    document.documentElement.classList.add('is-touch');
  }

  /* ===============================
     17. PAGE TRANSITIONS (simple)
     =============================== */

  document.querySelectorAll('a:not([target="_blank"]):not([href^="#"]):not([href^="tel:"]):not([href^="mailto:"])').forEach(link => {
    const href = link.getAttribute('href');
    if (href && !href.startsWith('http') && !href.startsWith('//') && href !== window.location.pathname) {
      link.addEventListener('click', (e) => {
        if (e.ctrlKey || e.metaKey) return;
        const transition = document.querySelector('.page-transition');
        if (transition) {
          e.preventDefault();
          transition.classList.add('page-transition--active');
          setTimeout(() => {
            window.location.href = href;
          }, 400);
        }
      });
    }
  });

  /* ===============================
     18. HERO CANVAS (Topology Background)
     =============================== */

  const heroCanvas = document.getElementById('heroCanvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let animationId;
    let nodes = [];
    const NODE_COUNT = 50;
    const CONNECTION_DIST = 150;

    const resize = () => {
      heroCanvas.width = heroCanvas.offsetWidth;
      heroCanvas.height = heroCanvas.offsetHeight;
    };

    class Node {
      constructor() {
        this.reset();
      }

      reset() {
        this.x = Math.random() * heroCanvas.width;
        this.y = Math.random() * heroCanvas.height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.radius = Math.random() * 1.5 + 0.5;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > heroCanvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > heroCanvas.height) this.vy *= -1;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(246, 135, 31, 0.15)';
        ctx.fill();
      }
    }

    const init = () => {
      resize();
      nodes = [];
      for (let i = 0; i < NODE_COUNT; i++) {
        nodes.push(new Node());
      }
    };

    const drawConnections = () => {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < CONNECTION_DIST) {
            const alpha = (1 - dist / CONNECTION_DIST) * 0.08;
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.strokeStyle = `rgba(246, 135, 31, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);

      nodes.forEach(node => {
        node.update();
        node.draw();
      });

      drawConnections();
      animationId = requestAnimationFrame(animate);
    };

    init();
    animate();

    window.addEventListener('resize', () => {
      resize();
      nodes.forEach(node => {
        node.x = Math.min(node.x, heroCanvas.width);
        node.y = Math.min(node.y, heroCanvas.height);
      });
    });
  }

});
