/* =============================================
   PORTFOLIO - Main JavaScript
   ============================================= */

"use strict";

// ===== PRELOADER =====
window.addEventListener('load', () => {
  document.body.classList.add('loading');
  const bar = document.querySelector('.preloader-bar');
  const pct = document.querySelector('.preloader-pct');
  const preloader = document.getElementById('preloader');

  let p = 0;
  const interval = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) {
      p = 100;
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('loading');
        initAnimations();
      }, 400);
    }
    bar.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
  }, 60);
});

function initAnimations() {
  // Init AOS
  if (typeof AOS !== 'undefined') {
    AOS.init({ duration: 700, easing: 'ease-out-cubic', once: true, offset: 60 });
  }
  // Init Typed
  if (typeof Typed !== 'undefined') {
    new Typed('#typed-text', {
      strings: [
        'BS Information Technology Student',
        'Aspiring Full-stack Developer',
        'Future Software Engineer'
      ],
      typeSpeed: 60,
      backSpeed: 35,
      backDelay: 1800,
      loop: true,
    });
  }
  // Hero counters
  startCounters();
  // Init skill bars
  initSkillBars();
  // Particles
  initParticles();
  // VanillaTilt on cards
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
      max: 8,
      speed: 400,
      glare: true,
      'max-glare': 0.08,
    });
  }
}

// ===== CURSOR =====
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');
let followerX = 0, followerY = 0, cursorX = 0, cursorY = 0;

document.addEventListener('mousemove', e => {
  cursorX = e.clientX;
  cursorY = e.clientY;
  cursor.style.left = cursorX + 'px';
  cursor.style.top = cursorY + 'px';
});

function animateFollower() {
  followerX += (cursorX - followerX) * 0.12;
  followerY += (cursorY - followerY) * 0.12;
  follower.style.left = followerX + 'px';
  follower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .filter-btn, .gallery-item, .project-card, .cert-card, .skill-card, .overlay-btn, .social-link, .hamburger, .back-to-top, .lightbox-close, .modal-close').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.classList.add('expanded');
    follower.classList.add('expanded');
  });
  el.addEventListener('mouseleave', () => {
    cursor.classList.remove('expanded');
    follower.classList.remove('expanded');
  });
});

// ===== SCROLL PROGRESS =====
const progressBar = document.getElementById('scroll-progress');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  progressBar.style.width = (scrollTop / scrollHeight * 100) + '%';
}, { passive: true });

// ===== NAVBAR =====
const navbar = document.getElementById('navbar');
const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  // Sticky style
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Active link
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 140) {
      current = s.id;
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === '#' + current) {
      link.classList.add('active');
    }
  });

  // Back to top
  const btt = document.querySelector('.back-to-top');
  if (window.scrollY > 400) {
    btt.classList.add('show');
  } else {
    btt.classList.remove('show');
  }
}, { passive: true });

// Smooth scroll on nav click
navLinks.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      closeMobileMenu();
    }
  });
});

// Back to top
document.querySelector('.back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== HAMBURGER MENU =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

function closeMobileMenu() {
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobileMenu.addEventListener('click', e => {
  if (e.target === mobileMenu) closeMobileMenu();
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeMobileMenu();
    closeLightbox();
    closeAllModals();
  }
});

// ===== RIPPLE EFFECT =====
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', e => {
    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${e.clientX - rect.left - size/2}px;
      top: ${e.clientY - rect.top - size/2}px;
    `;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 700);
  });
});

// ===== HERO PARTICLES =====
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H, particles;

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W;
      this.y = Math.random() * H;
      this.r = Math.random() * 1.5 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = (Math.random() - 0.5) * 0.3;
      this.alpha = Math.random() * 0.5 + 0.1;
    }
    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(99,102,241,${this.alpha})`;
      ctx.fill();
    }
  }

  particles = Array.from({ length: 80 }, () => new Particle());

  function drawConnections() {
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx*dx + dy*dy);
        if (dist < 100) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(99,102,241,${0.08 * (1 - dist/100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animate() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(animate);
  }
  animate();
}

// ===== MOUSE PARALLAX (HERO) =====
document.addEventListener('mousemove', e => {
  const hero = document.getElementById('home');
  if (!hero) return;
  const heroRect = hero.getBoundingClientRect();
  if (e.clientY < heroRect.bottom) {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    const grad1 = hero.querySelector('.hero-gradient');
    const grad2 = hero.querySelector('.hero-gradient-2');
    if (grad1) grad1.style.transform = `translate(${x * 0.5}px, ${y * 0.5}px)`;
    if (grad2) grad2.style.transform = `translate(${-x * 0.3}px, ${-y * 0.3}px)`;
  }
});

// ===== COUNTERS =====
function startCounters() {
  const counters = document.querySelectorAll('[data-count]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => observer.observe(c));
}

function animateCount(el) {
  const target = parseInt(el.dataset.count);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const start = performance.now();
  function update(now) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = Math.round(eased * target) + suffix;
    if (t < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

// ===== SKILL BARS =====
function initSkillBars() {
  const bars = document.querySelectorAll('.skill-bar');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.width + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.4 });
  bars.forEach(b => observer.observe(b));
}

// ===== PROJECT FILTERING =====
const projectFilters = document.querySelectorAll('.projects-filter .filter-btn');
const projectCards = document.querySelectorAll('.project-card');

projectFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    projectFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      if (filter === 'all' || card.dataset.cat === filter) {
        card.style.display = '';
        setTimeout(() => card.style.opacity = '1', 10);
      } else {
        card.style.opacity = '0';
        setTimeout(() => card.style.display = 'none', 300);
      }
    });
  });
});

// ===== GALLERY FILTERING =====
const galleryFilters = document.querySelectorAll('.gallery-filter .filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

galleryFilters.forEach(btn => {
  btn.addEventListener('click', () => {
    galleryFilters.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.cat === filter) {
        item.style.display = '';
        setTimeout(() => { item.style.opacity = '1'; }, 10);
      } else {
        item.style.opacity = '0';
        setTimeout(() => item.style.display = 'none', 300);
      }
    });
  });
});

// ===== LIGHTBOX =====
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('.lightbox-img');

document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const placeholder = item.querySelector('.gallery-placeholder-img');
    if (img) {
      lightboxImg.src = img.src;
      lightboxImg.style.display = 'block';
    }
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
});

function closeLightbox() {
  lightbox.classList.remove('open');
  document.body.style.overflow = '';
}

lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLightbox(); });

// ===== PROJECT MODAL =====
function openModal(data) {
  const modal = document.getElementById('project-modal');
  modal.querySelector('.modal-title').textContent = data.title;
  modal.querySelector('.modal-desc').textContent = data.desc;
  modal.querySelector('.modal-tech').innerHTML = data.tech.map(t => `<span class="tech-badge">${t}</span>`).join('');
  modal.querySelector('.modal-status').textContent = data.status;

  // Update icon
  const iconEl = modal.querySelector('.modal-icon');
  iconEl.className = 'fas fa-' + (data.icon || 'code') + ' modal-icon';

  // Update image
  const imgEl = modal.querySelector('.modal-img img');
  if (data.imgSrc) {
    imgEl.src = data.imgSrc;
    imgEl.alt = data.title;
    imgEl.style.display = 'block';
    iconEl.style.display = 'none';
  } else {
    imgEl.style.display = 'none';
    iconEl.style.display = 'block';
  }

  // Update action links
  const linksWrap = modal.querySelector('.modal-links');
  linksWrap.innerHTML = '';
  if (data.liveUrl) {
    linksWrap.innerHTML += `<a href="${data.liveUrl}" class="btn btn-primary btn-sm" target="_blank" rel="noopener" style="padding:8px 18px; font-size:0.85rem;"><i class="fas fa-external-link-alt"></i> Live Demo</a>`;
  }
  if (data.githubUrl && data.githubUrl !== '#') {
    linksWrap.innerHTML += `<a href="${data.githubUrl}" class="btn btn-ghost btn-sm" target="_blank" rel="noopener" style="padding:8px 18px; font-size:0.85rem;"><i class="fab fa-github"></i> GitHub</a>`;
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeAllModals() {
  document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

document.querySelectorAll('.modal-close, .modal').forEach(el => {
  el.addEventListener('click', e => {
    if (e.target === el) closeAllModals();
  });
});

document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.project-card');
    if (!card) return;
    const cardImg = card.querySelector('.project-img img');
    const liveLink = card.querySelector('.overlay-actions a[href]');
    const githubLink = card.querySelector('.project-links a');
    const descEl = card.querySelector('.project-desc');
    openModal({
      title: card.dataset.title || '',
      desc: descEl ? descEl.textContent.trim() : (card.dataset.desc || ''),
      tech: (card.dataset.tech || '').split(',').filter(Boolean),
      status: card.dataset.status || '',
      icon: card.dataset.icon || 'code',
      imgSrc: cardImg ? cardImg.src : '',
      liveUrl: liveLink ? liveLink.href : '',
      githubUrl: githubLink ? githubLink.href : '',
    });
  });
});

// ===== CONTACT FORM VALIDATION =====
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async e => {
    e.preventDefault();
    let valid = true;
    const fields = contactForm.querySelectorAll('[required]');
    fields.forEach(field => {
      const err = field.parentElement.querySelector('.field-error');
      if (!field.value.trim()) {
        field.classList.add('error');
        if (err) err.classList.add('show');
        valid = false;
      } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
        field.classList.add('error');
        if (err) { err.textContent = 'Enter a valid email address.'; err.classList.add('show'); }
        valid = false;
      } else {
        field.classList.remove('error');
        if (err) err.classList.remove('show');
      }
    });

    if (!valid) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    const btn = contactForm.querySelector('.btn-submit');
    btn.classList.add('loading');
    btn.disabled = true;

    await new Promise(r => setTimeout(r, 1800));

    btn.classList.remove('loading');
    btn.disabled = false;
    contactForm.reset();
    showToast('Message sent! I\'ll get back to you soon.', 'success');
  });

  contactForm.querySelectorAll('[required]').forEach(field => {
    field.addEventListener('input', () => {
      field.classList.remove('error');
      const err = field.parentElement.querySelector('.field-error');
      if (err) err.classList.remove('show');
    });
  });
}

// ===== TOAST =====
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i> <span>${msg}</span>`;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 4000);
}

// ===== DYNAMIC DATE =====
const yearEl = document.getElementById('current-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const updatedEl = document.getElementById('last-updated');
if (updatedEl) {
  const d = new Date();
  updatedEl.textContent = d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

// ===== SCROLL REVEAL OBSERVER (fallback if AOS not loaded) =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('[data-aos]').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  revealObserver.observe(el);
});