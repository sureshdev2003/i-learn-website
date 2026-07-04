/* ===========================
   iLearn - Main JavaScript
   =========================== */

document.addEventListener('DOMContentLoaded', () => {

  // ===== NAVBAR SCROLL =====
  const navbar = document.querySelector('.navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
  }, { passive: true });

  // ===== MOBILE MENU =====
  const hamburger = document.querySelector('.nav-hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');
  const mobileClose = document.querySelector('.mobile-close');

  hamburger?.addEventListener('click', () => {
    mobileMenu.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  const closeMobile = () => {
    mobileMenu?.classList.remove('open');
    document.body.style.overflow = '';
  };
  mobileClose?.addEventListener('click', closeMobile);
  mobileMenu?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMobile));

  // Hamburger animation
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
  });

  // ===== SCROLL ANIMATIONS =====
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.animate-in, .roadmap-item').forEach(el => observer.observe(el));

  // ===== ROADMAP PROGRESS LINE =====
  const roadmapProgress = document.querySelector('.roadmap-progress');
  const roadmap = document.querySelector('.roadmap');

  if (roadmapProgress && roadmap) {
    const roadmapObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const ratio = entry.intersectionRatio;
          const roadmapRect = roadmap.getBoundingClientRect();
          const viewportH = window.innerHeight;
          const progress = Math.max(0, Math.min(1, (viewportH - roadmapRect.top) / (roadmapRect.height + viewportH)));
          roadmapProgress.style.height = (progress * 100) + '%';
        }
      });
    }, { threshold: Array.from({length: 100}, (_,i) => i/100) });

    roadmapObserver.observe(roadmap);

    window.addEventListener('scroll', () => {
      const rect = roadmap.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (rect.height + window.innerHeight * 0.5)));
      roadmapProgress.style.height = (progress * 100) + '%';
    }, { passive: true });
  }

  // ===== COUNTER ANIMATION =====
  const counters = document.querySelectorAll('[data-counter]');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.counted) {
        entry.target.dataset.counted = 'true';
        animateCounter(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseFloat(el.dataset.counter);
    const suffix = el.dataset.suffix || '';
    const prefix = el.dataset.prefix || '';
    const duration = 2000;
    const start = performance.now();
    const isDecimal = target % 1 !== 0;

    const update = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = target * eased;
      el.textContent = prefix + (isDecimal ? value.toFixed(1) : Math.round(value)) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }

  // ===== PRICING TOGGLE =====
  const pricingToggle = document.getElementById('pricingToggle');
  const monthlyLabel = document.querySelector('.monthly-label');
  const yearlyLabel = document.querySelector('.yearly-label');

  pricingToggle?.addEventListener('change', () => {
    const isYearly = pricingToggle.checked;
    monthlyLabel?.classList.toggle('active', !isYearly);
    yearlyLabel?.classList.toggle('active', isYearly);

    document.querySelectorAll('[data-monthly]').forEach(el => {
      el.textContent = isYearly ? el.dataset.yearly : el.dataset.monthly;
    });
    document.querySelectorAll('.pricing-yearly').forEach(el => {
      el.classList.toggle('active', isYearly);
    });
  });

  // ===== AUTH MODAL =====
  const modalOverlay = document.getElementById('authModal');
  const openLoginBtns = document.querySelectorAll('[data-open-auth]');
  const closeModalBtn = document.querySelector('.modal-close');
  const authTabs = document.querySelectorAll('.auth-tab');
  const authPanels = document.querySelectorAll('.auth-panel');

  openLoginBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const tab = btn.dataset.openAuth || 'signin';
      modalOverlay?.classList.add('active');
      document.body.style.overflow = 'hidden';
      // Activate correct tab
      authTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
      authPanels.forEach(p => p.classList.toggle('active', p.dataset.panel === tab));
    });
  });

  const closeModal = () => {
    modalOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  };
  closeModalBtn?.addEventListener('click', closeModal);
  modalOverlay?.addEventListener('click', (e) => { if (e.target === modalOverlay) closeModal(); });

  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      authTabs.forEach(t => t.classList.remove('active'));
      authPanels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.querySelector(`.auth-panel[data-panel="${tab.dataset.tab}"]`)?.classList.add('active');
    });
  });

  // ===== RIPPLE EFFECT =====
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (e.clientX - rect.left - size/2) + 'px';
      ripple.style.top = (e.clientY - rect.top - size/2) + 'px';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
    });
  });

  // ===== FORM SUBMIT =====
  const contactForm = document.getElementById('contactForm');
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message Sent!', 'We\'ll get back to you within 24 hours.');
    contactForm.reset();
  });

  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Subscribed!', 'You\'ll receive our latest updates.');
    newsletterForm.reset();
  });

  const authForms = document.querySelectorAll('.auth-form');
  authForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Welcome to iLearn!', 'Your account is ready.');
      closeModal();
    });
  });

  // ===== TOAST =====
  function showToast(title, message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.querySelector('.toast-text strong').textContent = title;
    toast.querySelector('.toast-text span').textContent = message;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 4000);
  }

  // ===== SMOOTH NAV LINKS =====
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // ===== ACTIVE NAV LINK =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 100) current = s.id;
    });
    navLinks.forEach(l => {
      l.classList.toggle('active', l.getAttribute('href') === '#' + current);
    });
  }, { passive: true });

  // ===== GENERATE STARS =====
  const starsContainer = document.querySelector('.gamification-stars');
  if (starsContainer) {
    for (let i = 0; i < 80; i++) {
      const star = document.createElement('div');
      star.className = 'star';
      star.style.cssText = `
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        animation-delay: ${Math.random() * 3}s;
        animation-duration: ${2 + Math.random() * 3}s;
        width: ${1 + Math.random() * 3}px;
        height: ${1 + Math.random() * 3}px;
        opacity: ${0.1 + Math.random() * 0.5};
      `;
      starsContainer.appendChild(star);
    }
  }

  // ===== FREE TRIAL BUTTON =====
  document.querySelectorAll('[data-free-trial]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      const modal = document.getElementById('authModal');
      modal?.classList.add('active');
      document.body.style.overflow = 'hidden';
      document.querySelector('.auth-tab[data-tab="signup"]')?.click();
    });
  });

});


  // ===== Handle Form Submit =====
async function handleFormSubmit(event) {
  event.preventDefault();

  console.log('Form submission initiated');

  const contactPersonName = document.querySelector('.contact-person-name').value.trim();
  const role = document.querySelector('.role').value.trim();
  const institutionName = document.querySelector('.institution-name').value.trim();
  const instType = document.querySelector('.inst_type').value.trim();
  const address = document.querySelector('.address').value.trim();
  const city = document.querySelector('.city').value.trim();
  const state = document.querySelector('.state').value.trim();
  const pin = document.querySelector('.pin').value.trim();
  const email = document.querySelector('.email').value.trim();
  const phone = document.querySelector('.phone').value.trim();
  const strength = document.querySelector('.strength').value.trim();
  const subject = document.querySelector('.subject').value.trim();
  const message = document.querySelector('.message')?.value?.trim();
  const formMessageEl = document.querySelector('.form-message');

  if (!contactPersonName || !role || !institutionName || !instType || !city || !state || !email || !phone) {
    alert('Please fill in all required fields and agree to be contacted.');
    return;
  }

  const response = await fetch('http://localhost:3000/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contactPersonName,
      role,
      institutionName,
      instType,
      address,
      city,
      state,
      pin,
      email,
      phone,
      strength,
      product: "ILEARN",
      message: subject + (message ? ` - ${message}` : ''),
      agree: true
    })
  });

  const result = await response.json();
  if (result.success) {
    formMessageEl.style.color = '#10b981';
    formMessageEl.textContent = result.message || 'Thank you for your interest! We will reach out to you within 24 hours.';
    setTimeout(() => formMessageEl.textContent = '', 5000);
    document.getElementById('contactForm').reset();
  } else {
    formMessageEl.style.color = '#ef4444';
    formMessageEl.textContent = result.message || 'An error occurred while submitting your request. Please try again later.';
    setTimeout(() => formMessageEl.textContent = '', 5000);
  }

}