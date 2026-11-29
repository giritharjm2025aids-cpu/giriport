/* ==========================================================================
   GIRITHAR JM – Portfolio JavaScript
   Handles: typing animation, scroll reveals, navigation, theme toggle,
   background particles, counters, form validation, and interactions.
   ========================================================================== */

(function () {
  'use strict';

  // =========================================================================
  // 1. ANIMATED BACKGROUND – Particle Grid
  // =========================================================================
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animFrameId;

  /**
   * Resize the canvas to fill the viewport.
   */
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  /**
   * Create a set of particles for the animated background.
   */
  function createParticles() {
    particles = [];
    const count = Math.floor((canvas.width * canvas.height) / 18000);
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 1.5 + 0.5,
        opacity: Math.random() * 0.4 + 0.1,
      });
    }
  }

  /**
   * Draw and animate particles, connecting nearby ones with lines.
   */
  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const dotColor = isLight ? '59,130,246' : '59,130,246';
    const lineColor = isLight ? '59,130,246' : '59,130,246';

    particles.forEach((p, i) => {
      // Move
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around edges
      if (p.x < 0) p.x = canvas.width;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0) p.y = canvas.height;
      if (p.y > canvas.height) p.y = 0;

      // Draw dot
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dotColor}, ${p.opacity})`;
      ctx.fill();

      // Connect nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(${lineColor}, ${0.06 * (1 - dist / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    animFrameId = requestAnimationFrame(animateParticles);
  }

  /** Respect reduced motion preference. */
  function initBackground() {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    resizeCanvas();
    createParticles();
    if (!prefersReduced) {
      animateParticles();
    } else {
      // Draw a single static frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(59,130,246, ${p.opacity})`;
        ctx.fill();
      });
    }
  }

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animFrameId);
    resizeCanvas();
    createParticles();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) animateParticles();
  });

  initBackground();

  // =========================================================================
  // 2. TYPING ANIMATION
  // =========================================================================
  const roles = [
    'AI & Data Science Student',
    'Aspiring AI Engineer',
    'Machine Learning Enthusiast',
    'Computer Vision Developer',
    'Full Stack Developer',
  ];

  const typedEl = document.getElementById('typed-text');
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeRole() {
    const current = roles[roleIndex];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      // Just show the first role statically
      typedEl.textContent = roles[0];
      return;
    }

    if (!isDeleting) {
      typedEl.textContent = current.substring(0, charIndex + 1);
      charIndex++;
      if (charIndex === current.length) {
        isDeleting = true;
        setTimeout(typeRole, 2000); // Pause before deleting
        return;
      }
      setTimeout(typeRole, 70);
    } else {
      typedEl.textContent = current.substring(0, charIndex - 1);
      charIndex--;
      if (charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(typeRole, 400);
        return;
      }
      setTimeout(typeRole, 40);
    }
  }

  typeRole();

  // =========================================================================
  // 3. NAVIGATION
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const navLinks = document.getElementById('nav-links');
  const hamburger = document.getElementById('hamburger');
  const allNavLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close mobile menu on link click
  allNavLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Close mobile menu on outside click
  document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // Navbar scroll effect + active section highlighting
  function onScroll() {
    const scrollY = window.scrollY;

    // Blurred navbar
    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active section
    let current = '';
    sections.forEach((section) => {
      const top = section.offsetTop - 120;
      if (scrollY >= top) {
        current = section.getAttribute('id');
      }
    });

    allNavLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });

    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Run once on load

  // Back to top
  document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // =========================================================================
  // 4. SCROLL REVEAL
  // =========================================================================
  function setupReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || 0;
            setTimeout(() => {
              entry.target.classList.add('visible');
            }, parseInt(delay, 10));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  setupReveal();

  // =========================================================================
  // 5. ANIMATED COUNTERS (Education Section)
  // =========================================================================
  function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.getAttribute('data-target'));
            const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
            const duration = 2000;
            const start = performance.now();

            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              // Ease out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              const value = eased * target;
              el.textContent = value.toFixed(decimals);
              if (progress < 1) {
                requestAnimationFrame(update);
              } else {
                el.textContent = target.toFixed(decimals);
              }
            }

            requestAnimationFrame(update);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  animateCounters();

  // =========================================================================
  // 6. THEME TOGGLE
  // =========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');

  // Load saved theme or default to dark
  const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    updateThemeIcon(next);
  });

  function updateThemeIcon(theme) {
    if (theme === 'light') {
      themeIcon.className = 'fas fa-sun';
    } else {
      themeIcon.className = 'fas fa-moon';
    }
  }

  // =========================================================================
  // 7. RESUME BUTTON – Direct download from assets/resume.pdf
  // =========================================================================
  // The resume PDF is at assets/resume.pdf. The HTML <a> tag with the
  // "download" attribute handles the download natively — no extra JS needed.

  // =========================================================================
  // 8. CONTACT FORM VALIDATION
  // =========================================================================
  const contactForm = document.getElementById('contact-form');

  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    let isValid = true;

    // Name
    const name = document.getElementById('form-name');
    const nameErr = document.getElementById('error-name');
    if (!name.value.trim()) {
      setError(name, nameErr, 'Please enter your name.');
      isValid = false;
    } else {
      clearError(name, nameErr);
    }

    // Email
    const email = document.getElementById('form-email');
    const emailErr = document.getElementById('error-email');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.value.trim()) {
      setError(email, emailErr, 'Please enter your email.');
      isValid = false;
    } else if (!emailRegex.test(email.value.trim())) {
      setError(email, emailErr, 'Please enter a valid email address.');
      isValid = false;
    } else {
      clearError(email, emailErr);
    }

    // Subject
    const subject = document.getElementById('form-subject');
    const subjectErr = document.getElementById('error-subject');
    if (!subject.value.trim()) {
      setError(subject, subjectErr, 'Please enter a subject.');
      isValid = false;
    } else {
      clearError(subject, subjectErr);
    }

    // Message
    const message = document.getElementById('form-message');
    const messageErr = document.getElementById('error-message');
    if (!message.value.trim()) {
      setError(message, messageErr, 'Please enter your message.');
      isValid = false;
    } else {
      clearError(message, messageErr);
    }

    if (isValid) {
      showToast(
        'Form validated successfully! To enable sending, connect a backend service (e.g., Formspree, EmailJS).',
        'info'
      );
    }
  });

  function setError(input, errorEl, msg) {
    input.classList.add('error');
    errorEl.textContent = msg;
  }

  function clearError(input, errorEl) {
    input.classList.remove('error');
    errorEl.textContent = '';
  }

  // =========================================================================
  // 9. TOAST NOTIFICATION
  // =========================================================================

  /**
   * Show a lightweight toast message.
   * @param {string} message  – text to display
   * @param {'info'|'warning'|'success'} type
   */
  function showToast(message, type) {
    // Remove existing toast
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'alert');

    const icons = { info: 'fa-info-circle', warning: 'fa-exclamation-triangle', success: 'fa-check-circle' };
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i> <span>${message}</span>`;

    // Styles
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '32px',
      left: '50%',
      transform: 'translateX(-50%) translateY(20px)',
      padding: '14px 28px',
      borderRadius: '12px',
      fontSize: '0.9rem',
      fontFamily: 'var(--font-main)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      zIndex: '9999',
      opacity: '0',
      transition: 'all 0.3s ease',
      maxWidth: '90vw',
      backdropFilter: 'blur(12px)',
      boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
    });

    const colors = {
      info: { bg: 'rgba(59,130,246,0.15)', border: 'rgba(59,130,246,0.3)', color: '#93C5FD' },
      warning: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', color: '#FCD34D' },
      success: { bg: 'rgba(16,185,129,0.15)', border: 'rgba(16,185,129,0.3)', color: '#6EE7B7' },
    };
    const c = colors[type] || colors.info;
    toast.style.background = c.bg;
    toast.style.border = `1px solid ${c.border}`;
    toast.style.color = c.color;

    document.body.appendChild(toast);

    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateX(-50%) translateY(0)';
    });

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(20px)';
      setTimeout(() => toast.remove(), 300);
    }, 5000);
  }

  // =========================================================================
  // 10. BUTTON RIPPLE EFFECT
  // =========================================================================
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position: absolute;
        top: ${e.clientY - rect.top - size / 2}px;
        left: ${e.clientX - rect.left - size / 2}px;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255,255,255,0.2);
        transform: scale(0);
        animation: ripple-anim 0.6s ease-out;
        pointer-events: none;
      `;
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple keyframes dynamically
  const rippleStyle = document.createElement('style');
  rippleStyle.textContent = `
    @keyframes ripple-anim {
      to { transform: scale(4); opacity: 0; }
    }
  `;
  document.head.appendChild(rippleStyle);

})();
