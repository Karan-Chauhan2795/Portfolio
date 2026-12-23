/**
 * Karan Chauhan — Portfolio
 * Lightweight vanilla JS: navigation, scroll progress, live IST clock,
 * project category filter, native <dialog> case study view, copy & mailto form
 */

document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  // --- Footer Year ---
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // --- Live IST Clock (Ahmedabad) ---
  const localTimeEl = document.getElementById('local-time');
  const updateClock = () => {
    if (!localTimeEl) return;
    try {
      const formatted = new Intl.DateTimeFormat('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      localTimeEl.textContent = `${formatted} IST`;
    } catch {
      localTimeEl.textContent = 'IST';
    }
  };
  updateClock();
  setInterval(updateClock, 30000);

  // --- Sticky Header & Scroll Progress Bar ---
  const header = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');

  const onScrollUI = () => {
    const scrollTop = window.scrollY;
    if (header) {
      header.classList.toggle('scrolled', scrollTop > 24);
    }
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      progressBar.style.width = `${progress}%`;
    }
  };
  window.addEventListener('scroll', onScrollUI, { passive: true });
  onScrollUI();

  // --- Mobile Navigation ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileNav || !mobileBackdrop) return;
    menuToggle.classList.toggle('active', isOpen);
    mobileNav.classList.toggle('open', isOpen);
    mobileBackdrop.classList.toggle('active', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  if (menuToggle && mobileNav && mobileBackdrop) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(!mobileNav.classList.contains('open'));
    });

    mobileBackdrop.addEventListener('click', () => setMenuOpen(false));
    mobileLinks.forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  // --- Active Nav Link on Scroll ---
  const sections = document.querySelectorAll('main section[id]');
  const desktopLinks = document.querySelectorAll('.nav-desktop .nav-link');

  const updateActiveLink = () => {
    const pos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (pos >= top && pos < top + height) {
        desktopLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
        mobileLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();

  // --- Project Category Filter Tabs ---
  const filterTabs = document.querySelectorAll('.filter-tab');
  const caseRows = document.querySelectorAll('.case-row');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.getAttribute('data-filter');

      filterTabs.forEach((t) => {
        const isActive = t === tab;
        t.classList.toggle('active', isActive);
        t.setAttribute('aria-selected', String(isActive));
      });

      caseRows.forEach((row) => {
        const cat = row.getAttribute('data-category');
        const show = filter === 'all' || cat === filter;
        row.classList.toggle('is-hidden', !show);
      });
    });
  });

  // --- Native <dialog> Architecture Overview ---
  const projectData = {
    autoverse: {
      kicker: '01 / Full-Stack Platform',
      title: 'AutoVerse',
      subtitle: 'Automobile E-Commerce & Admin System',
      image: './assets/images/project-autoverse.svg',
      alt: 'AutoVerse automobile spare parts e-commerce and admin dashboard preview',
      summary:
        'A full-stack automobile spare-parts marketplace unifying a responsive customer storefront with a complete admin operations suite and Chart.js sales analytics.',
      points: [
        'React.js & Vite storefront featuring customer authentication, catalog browsing, wishlists, and saved profiles.',
        'Custom PHP RESTful API backend integrated with structured MySQL relational schemas and validation.',
        'Admin dashboard for managing users, inventory, vendor metrics, and incoming customer inquiries.',
        'Real-time sales volume and query visualization powered by Chart.js.'
      ],
      tags: ['React.js', 'Vite', 'PHP', 'MySQL', 'Chart.js', 'REST APIs'],
      github: 'https://github.com/KronVault/AutoVerse'
    },
    aura: {
      kicker: '02 / Mobile Application',
      title: 'Aura Attire',
      subtitle: 'Your Wardrobe Companion',
      image: './assets/images/project-aura-attire.svg',
      alt: 'Aura Attire Flutter mobile application mockup',
      summary:
        'A cross-platform Flutter & Dart wardrobe management app delivering real-time cloud synchronization, authentication, and personalized styling concepts.',
      points: [
        'Cross-platform Flutter & Dart interface with guest access, remember-me authentication, and theme switching.',
        'Firebase Authentication, Cloud Firestore real-time database, and Firebase Storage for media assets.',
        'Supabase integration for extended backend services and structured user profile management.',
        'Conceptual AI styling workflow ("Aura") including virtual try-on curation flows.'
      ],
      tags: ['Flutter', 'Dart', 'Firebase', 'Firestore', 'Firebase Storage', 'Supabase'],
      github: 'https://github.com/KronVault/AuraAttire'
    },
    petinsta: {
      kicker: '03 / CEC Project',
      title: 'Pet-Insta',
      subtitle: 'Community Showcase & Profile Platform',
      image: './assets/images/project-pet-insta.svg',
      alt: 'Pet-Insta CEC web application preview',
      summary:
        'A completed community web application built for CEC, focused on intuitive pet profiles, feed browsing, and structured database-driven media presentation.',
      points: [
        'Delivered and verified as a complete CEC web application.',
        'Responsive cross-device layout supporting both mobile and desktop screens.',
        'Database-backed user feed, profile organization, and clean media rendering.'
      ],
      tags: ['Full-Stack', 'Responsive UI', 'Database', 'CEC'],
      github: 'https://github.com/KronVault/Pet-Insta'
    },
    flash: {
      kicker: '04 / Web Engineering',
      title: 'FlashCrayogenics',
      subtitle: 'Responsive Web Presence',
      image: './assets/images/project-flash-crayogenics.svg',
      alt: 'FlashCrayogenics web engineering preview',
      summary:
        'A clean, lightweight web application built around semantic HTML structure, responsive CSS architecture, and high visual clarity across all viewport sizes.',
      points: [
        'Standards-based markup and modular stylesheet organization for long-term maintainability.',
        'Fluid grid layout tuned for compact mobile devices through widescreen displays.',
        'Performance-conscious asset footprint with fast client-side rendering.'
      ],
      tags: ['Web App', 'Frontend Architecture', 'Responsive CSS', 'Clean Code'],
      github: 'https://github.com/Karan-Chauhan2795/Flashcryogenics'
    }
  };

  const dialog = document.getElementById('project-dialog');
  const dialogClose = document.getElementById('dialog-close');
  const dialogDismiss = document.getElementById('dialog-dismiss');
  const detailBtns = document.querySelectorAll('[data-project-detail]');

  const openProjectDialog = (key) => {
    const data = projectData[key];
    if (!data || !dialog) return;

    document.getElementById('dialog-kicker').textContent = data.kicker;
    document.getElementById('dialog-title').textContent = data.title;
    document.getElementById('dialog-subtitle').textContent = data.subtitle;
    const img = document.getElementById('dialog-image');
    img.src = data.image;
    img.alt = data.alt;
    document.getElementById('dialog-summary').textContent = data.summary;

    const pointsList = document.getElementById('dialog-points');
    pointsList.innerHTML = '';
    data.points.forEach((pt) => {
      const li = document.createElement('li');
      li.textContent = pt;
      pointsList.appendChild(li);
    });

    const tagsWrap = document.getElementById('dialog-tags');
    tagsWrap.innerHTML = '';
    data.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.textContent = tag;
      tagsWrap.appendChild(span);
    });

    document.getElementById('dialog-github-link').href = data.github;

    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      window.open(data.github, '_blank', 'noopener,noreferrer');
    }
  };

  detailBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectDialog(btn.getAttribute('data-project-detail'));
    });
  });

  if (dialog) {
    const closeDialog = () => dialog.close();
    if (dialogClose) dialogClose.addEventListener('click', closeDialog);
    if (dialogDismiss) dialogDismiss.addEventListener('click', closeDialog);
    dialog.addEventListener('click', (e) => {
      const rect = dialog.getBoundingClientRect();
      const clickedOutside =
        e.clientX < rect.left ||
        e.clientX > rect.right ||
        e.clientY < rect.top ||
        e.clientY > rect.bottom;
      if (clickedOutside) closeDialog();
    });
  }

  // --- Scroll Reveal ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('active'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  // --- Copy Email ---
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      const email = copyBtn.getAttribute('data-email') || 'chauhankaran2795@gmail.com';
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(email).then(() => {
        copyBtn.textContent = 'Copied';
        copyBtn.classList.add('copied');
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
          copyBtn.classList.remove('copied');
        }, 2200);
      }).catch(() => {
        copyBtn.textContent = 'Failed';
        setTimeout(() => {
          copyBtn.textContent = 'Copy';
        }, 2000);
      });
    });
  }

  // --- Contact Form (mailto) ---
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('form-status');

  if (form && statusEl) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('form-name').value.trim();
      const email = document.getElementById('form-email').value.trim();
      const subject = document.getElementById('form-subject').value.trim() || 'Portfolio Inquiry';
      const message = document.getElementById('form-message').value.trim();

      if (!name || !email || !message) {
        statusEl.textContent = 'Please complete all required fields.';
        statusEl.className = 'form-status error';
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = 'Please enter a valid email address.';
        statusEl.className = 'form-status error';
        return;
      }

      const recipient = 'chauhankaran2795@gmail.com';
      const body = `Hello Karan,\n\n${message}\n\nFrom: ${name} (${email})`;
      window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      statusEl.textContent = 'Opening your email client with the message pre-filled.';
      statusEl.className = 'form-status success';

      setTimeout(() => {
        form.reset();
      }, 1500);
    });
  }

  // --- Back to Top ---
  const backToTop = document.getElementById('back-to-top');
  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }
});
