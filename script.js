/* ==========================================================================
<<<<<<< HEAD
   GIRITHAR JM — Modern Portfolio Interactions (Vanilla JS)
   Zero dependencies | Reduced-motion safe | Accessible
=======
   GIRITHAR JM – Portfolio JavaScript
   Handles: typing animation, scroll reveals, navigation, theme toggle,
   background particles, counters, form validation, and interactions.
>>>>>>> 91eef4f4cd990ef0a4ebe3b3f477ac3e2632e429
   ========================================================================== */

(function () {
  'use strict';

<<<<<<< HEAD
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EMAIL = 'girithar.jm2025aids@sece.ac.in';

  // Project Case-Study Data (edit repoUrl / liveUrl when published)
  const PROJECTS = {
    healsoon: {
      eyebrow: '2026 · AI & Healthcare · HackXelerate’26 Finalist',
      title: 'Healsoon',
      subtitle: 'AI-Driven Emergency Orchestration & Predictive Resource Management System for Smart Hospitals',
      description:
        'An intelligent healthcare platform designed to support emergency orchestration and predictive hospital resource management using AI-driven insights. Built for HackXelerate’26, where it earned Finalist recognition.',
      highlights: [
        'Optimizes patient triage prioritization during high-load critical situations.',
        'Supports predictive allocation of beds, equipment, and emergency resources.',
        'Streamlines inter-department coordination to reduce critical response time.',
        'Focused on decision-making clarity through intelligent automation and analytics.',
      ],
      tags: ['AI', 'Machine Learning', 'Python', 'Data Analytics'],
      repoUrl: '', // Paste your GitHub repository URL here
      liveUrl: '', // Paste your live demo URL here
    },
    petcare: {
      eyebrow: '2025 · Full-Stack Web Application',
      title: 'Petcare',
      subtitle: 'Pet Shop Management System',
      description:
        'A web-based pet shop management system that digitizes pets, products, stock tracking, customer records, and billing transactions in one cohesive workflow.',
      highlights: [
        'Tracks pet inventory, accessories, and live stock levels efficiently.',
        'Maintains organized customer records and transaction history.',
        'Generates GST-based invoices automatically for shop operations.',
        'Supports multiple payment methods including UPI, card, and cash.',
      ],
      tags: ['Python', 'Flask', 'SQLite', 'HTML5', 'CSS3', 'JavaScript'],
      repoUrl: '',
      liveUrl: '',
    },
    coursebloom: {
      eyebrow: '2025 · Frontend Learning Platform',
      title: 'Course Bloom',
      subtitle: 'Centralized Online Learning Resource Platform',
      description:
        'A centralized platform that simplifies discovering and organizing online courses and educational resources, giving learners a clean, distraction-free interface.',
      highlights: [
        'Centralized listing module for curated online learning resources.',
        'Intuitive filtering and quick-access navigation to find topics faster.',
        'Clean, responsive layout built purely with HTML5, CSS3, and JavaScript.',
      ],
      tags: ['HTML5', 'CSS3', 'JavaScript'],
      repoUrl: '',
      liveUrl: '',
    },
  };

  // =========================================================================
  // 1. THEME TOGGLE (Dark Default + Crisp Light Mode)
  // =========================================================================
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('gjm-theme', theme);
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#05070D' : '#F5F7FB');
    }
  }

  const savedTheme = localStorage.getItem('gjm-theme') || 'dark';
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // =========================================================================
  // 2. FLOATING NAV, SLIDING ACTIVE INDICATOR, SCROLL PROGRESS & BACK TO TOP
  // =========================================================================
  const navbar = document.getElementById('navbar');
  const progressBar = document.getElementById('scroll-progress');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const navIndicator = document.getElementById('nav-indicator');
  const sections = Array.from(document.querySelectorAll('main section[id]'));
  const backToTop = document.getElementById('back-to-top');
  const bttRing = document.getElementById('btt-ring');
  const RING_CIRCUMFERENCE = 2 * Math.PI * 21;

  if (bttRing) {
    bttRing.style.strokeDasharray = `${RING_CIRCUMFERENCE}`;
    bttRing.style.strokeDashoffset = `${RING_CIRCUMFERENCE}`;
  }

  function moveIndicator(activeLink) {
    if (!navIndicator || !activeLink) {
      if (navIndicator) navIndicator.style.opacity = '0';
      return;
    }
    const parentRect = activeLink.parentElement.parentElement.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (parentRect.width === 0) return;
    navIndicator.style.width = `${linkRect.width}px`;
    navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left - 4}px)`;
    navIndicator.style.opacity = '1';
  }

  function updateScrollState() {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(Math.max(scrollY / docHeight, 0), 1) : 0;

    if (navbar) navbar.classList.toggle('scrolled', scrollY > 36);
    if (progressBar) progressBar.style.width = `${progress * 100}%`;

    if (backToTop) backToTop.classList.toggle('visible', scrollY > 420);
    if (bttRing) {
      bttRing.style.strokeDashoffset = `${RING_CIRCUMFERENCE * (1 - progress)}`;
    }

    // Active section highlight
    let currentId = '';
    const offset = 150;
    sections.forEach((sec) => {
      if (scrollY >= sec.offsetTop - offset) {
        currentId = sec.id;
      }
    });

    let activeLink = null;
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-section') === currentId;
      link.classList.toggle('active', isMatch);
      if (isMatch) activeLink = link;
    });
    moveIndicator(activeLink);
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  window.addEventListener('resize', () => {
    const active = document.querySelector('.nav-link.active');
    moveIndicator(active);
  });
  updateScrollState();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
    });
  }

  // =========================================================================
  // 3. MOBILE DRAWER MENU
  // =========================================================================
  const hamburger = document.getElementById('hamburger');
  const drawer = document.getElementById('mobile-drawer');
  const drawerClose = document.getElementById('drawer-close');
  const drawerBackdrop = document.getElementById('drawer-backdrop');

  function setDrawer(open) {
    if (!drawer || !drawerBackdrop || !hamburger) return;
    hamburger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));

    if (open) {
      drawerBackdrop.hidden = false;
      requestAnimationFrame(() => {
        drawerBackdrop.classList.add('open');
        drawer.classList.add('open');
      });
      document.body.style.overflow = 'hidden';
    } else {
      drawerBackdrop.classList.remove('open');
      drawer.classList.remove('open');
      document.body.style.overflow = '';
      setTimeout(() => {
        if (!drawer.classList.contains('open')) drawerBackdrop.hidden = true;
      }, 280);
    }
  }

  if (hamburger) hamburger.addEventListener('click', () => setDrawer(true));
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawer(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawer(false));
  document.querySelectorAll('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // =========================================================================
  // 4. HERO ROLE TYPING ANIMATION
  // =========================================================================
  const typedEl = document.getElementById('typed-text');
  const roles = [
    'AI & Data Science Student',
    'Aspiring AI Engineer',
    'Computer Vision Developer',
    'Machine Learning Enthusiast',
    'Full-Stack Developer',
  ];

  if (typedEl && !prefersReduced) {
    let rIdx = 0;
    let cIdx = roles[0].length;
    let deleting = true;

    const tick = () => {
      const word = roles[rIdx];
      if (!deleting) {
        cIdx++;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx === word.length) {
          deleting = true;
          setTimeout(tick, 1900);
          return;
        }
        setTimeout(tick, 62);
      } else {
        cIdx--;
        typedEl.textContent = word.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          rIdx = (rIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 34);
      }
    };
    setTimeout(tick, 1600);
  }

  // =========================================================================
  // 5. HERO CONSOLE TABS
  // =========================================================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      tabPanels.forEach((panel) => {
        const match = panel.getAttribute('data-panel') === target;
        panel.classList.toggle('active', match);
        panel.hidden = !match;
      });
    });
  });

  // =========================================================================
  // 6. CURSOR-TRACKING SPOTLIGHT GLOW ON CARDS
  // =========================================================================
  if (!prefersReduced && window.matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.spotlight-card').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
      });
    });
  }

  // =========================================================================
  // 7. SCROLL REVEAL & ANIMATED ACADEMIC COUNTERS
  // =========================================================================
  const revealEls = document.querySelectorAll('.reveal');
  function revealVisibleNow() {
    const triggerY = window.innerHeight + 80;
    revealEls.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < triggerY && rect.bottom > -80) {
        el.classList.add('visible');
      }
    });
  }

  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = Number(entry.target.getAttribute('data-delay') || 0);
            setTimeout(() => entry.target.classList.add('visible'), delay);
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
    // Immediately reveal elements already in view (handles #hash jumps & reloads)
    revealVisibleNow();
    window.addEventListener('hashchange', () => setTimeout(revealVisibleNow, 120));
    window.addEventListener('scroll', revealVisibleNow, { passive: true });
    window.addEventListener('load', revealVisibleNow);
  }

  // Counters
  const counters = document.querySelectorAll('.counter');
  function runCounter(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    if (prefersReduced) {
      el.textContent = target.toFixed(decimals);
      return;
    }
    const duration = 1400;
    const start = performance.now();
    function step(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = (eased * target).toFixed(decimals);
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = target.toFixed(decimals);
    }
    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((c) => counterObs.observe(c));
  } else {
    counters.forEach(runCounter);
  }

  // =========================================================================
  // 8. PROJECT FILTERING & CASE STUDY MODAL
  // =========================================================================
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));

      projectCards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Editable GitHub placeholder links — honest notification until real URL is set
  document.querySelectorAll('.github-placeholder').forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') {
        e.preventDefault();
        const name = link.getAttribute('data-repo-name') || 'this project';
        showToast(`Add the GitHub URL for ${name} inside index.html / script.js.`, 'info');
      }
    });
  });

  // Modal
  const modal = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalContent = document.getElementById('modal-content');
  const modalClose = document.getElementById('modal-close');
  let lastFocused = null;

  function openProjectModal(key) {
    const p = PROJECTS[key];
    if (!p || !modal || !modalBackdrop || !modalContent) return;

    lastFocused = document.activeElement;
    const tagsHtml = p.tags.map((t) => `<span>${t}</span>`).join('');
    const highlightsHtml = p.highlights
      .map((h) => `<li><i class="fas fa-check"></i><span>${h}</span></li>`)
      .join('');

    const repoBtn = p.repoUrl
      ? `<a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fab fa-github"></i> View Repository</a>`
      : `<button type="button" class="btn btn-secondary btn-sm" id="modal-no-repo"><i class="fab fa-github"></i> Repo URL Not Added Yet</button>`;

    const liveBtn = p.liveUrl
      ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><i class="fas fa-arrow-up-right-from-square"></i> Live Demo</a>`
      : '';

    modalContent.innerHTML = `
      <div class="modal-eyebrow">${p.eyebrow}</div>
      <h3 id="modal-title">${p.title}</h3>
      <p class="modal-subtitle">${p.subtitle}</p>
      <p class="modal-desc">${p.description}</p>
      <div class="modal-list-title">Key Highlights</div>
      <ul class="modal-highlights">${highlightsHtml}</ul>
      <div class="project-tags">${tagsHtml}</div>
      <div class="modal-footer">
        ${liveBtn}
        ${repoBtn}
      </div>
    `;

    const noRepoBtn = document.getElementById('modal-no-repo');
    if (noRepoBtn) {
      noRepoBtn.addEventListener('click', () => {
        showToast(`Edit PROJECTS.${key}.repoUrl in script.js to link your GitHub repo.`, 'info');
      });
    }

    modal.hidden = false;
    modalBackdrop.hidden = false;
    requestAnimationFrame(() => {
      modal.classList.add('open');
      modalBackdrop.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
    if (modalClose) modalClose.focus();
  }

  function closeProjectModal() {
    if (!modal || !modalBackdrop) return;
    modal.classList.remove('open');
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (!modal.classList.contains('open')) {
        modal.hidden = true;
        modalBackdrop.hidden = true;
      }
    }, 260);
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  document.querySelectorAll('.open-modal').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.getAttribute('data-project')));
  });
  if (modalClose) modalClose.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal && !modal.hidden) closeProjectModal();
      if (drawer && drawer.classList.contains('open')) setDrawer(false);
    }
  });

  // =========================================================================
  // 9. ONE-CLICK COPY EMAIL
  // =========================================================================
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyEmailLabel = document.getElementById('copy-email-label');

  if (copyEmailBtn && copyEmailLabel) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(EMAIL);
        copyEmailLabel.textContent = 'Copied!';
        showToast('Email address copied to clipboard.', 'success');
      } catch {
        // Fallback for non-HTTPS contexts
        const tmp = document.createElement('textarea');
        tmp.value = EMAIL;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
        copyEmailLabel.textContent = 'Copied!';
        showToast('Email address copied to clipboard.', 'success');
      }
      setTimeout(() => {
        copyEmailLabel.textContent = 'Copy';
      }, 2200);
    });
  }

  // =========================================================================
  // 10. CONTACT FORM VALIDATION + HONEST MAILTO DRAFT
  // =========================================================================
  const contactForm = document.getElementById('contact-form');
  const mailtoFallback = document.getElementById('mailto-fallback');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const fields = [
        { el: document.getElementById('form-name'), err: document.getElementById('error-name'), msg: 'Please enter your name.' },
        { el: document.getElementById('form-email'), err: document.getElementById('error-email'), msg: 'Please enter a valid email address.', email: true },
        { el: document.getElementById('form-subject'), err: document.getElementById('error-subject'), msg: 'Please enter a subject.' },
        { el: document.getElementById('form-message'), err: document.getElementById('error-message'), msg: 'Please write a short message.' },
      ];

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      let valid = true;

      fields.forEach(({ el, err, msg, email }) => {
        const val = el.value.trim();
        const ok = email ? emailRegex.test(val) : val.length > 0;
        el.classList.toggle('is-error', !ok);
        err.textContent = ok ? '' : msg;
        if (!ok) valid = false;
      });

      if (!valid) {
        if (mailtoFallback) mailtoFallback.hidden = true;
        showToast('Please fix the highlighted fields.', 'warning');
        return;
      }

      const name = fields[0].el.value.trim();
      const email = fields[1].el.value.trim();
      const subject = fields[2].el.value.trim();
      const message = fields[3].el.value.trim();

      if (mailtoFallback) {
        const body = `Hi Girithar,\n\n${message}\n\n— ${name} (${email})`;
        mailtoFallback.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        mailtoFallback.hidden = false;
      }

      showToast('Validation passed! No backend is connected—use "Open Draft in Mail App" below to send.', 'info');
    });

    // Clear error on typing
    contactForm.querySelectorAll('input, textarea').forEach((input) => {
      input.addEventListener('input', () => {
        input.classList.remove('is-error');
        const errId = 'error-' + input.id.replace('form-', '');
        const errEl = document.getElementById(errId);
        if (errEl) errEl.textContent = '';
      });
    });
  }

  // =========================================================================
  // 11. TOAST NOTIFICATIONS
  // =========================================================================
  const toastRoot = document.getElementById('toast-root');
  let toastTimer;

  function showToast(message, type = 'info') {
    if (!toastRoot) return;
    toastRoot.innerHTML = '';

    const icons = {
      success: 'fa-circle-check',
      info: 'fa-circle-info',
      warning: 'fa-triangle-exclamation',
    };

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.setAttribute('role', 'status');
    toast.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${message}</span>`;
    toastRoot.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4500);
  }
=======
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

>>>>>>> 91eef4f4cd990ef0a4ebe3b3f477ac3e2632e429
})();
