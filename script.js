/**
 * Amanda Casagrande - Landing Page
 * Small, dependency-free interactions.
 */
(() => {
  'use strict';

  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  const yearEl = document.getElementById('currentYear');

  // Current year in footer
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Header shadow on scroll
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  const setMenu = (open) => {
    if (!toggle || !nav) return;
    toggle.classList.toggle('active', open);
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.classList.toggle('nav-open', open);
  };

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('open');
      setMenu(!isOpen);
    });

    // Close when clicking a nav link
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        setMenu(false);
        toggle.focus();
      }
    });

    // Reset menu state when resizing to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        if (window.innerWidth > 1020) {
          setMenu(false);
          document.body.classList.remove('nav-open');
        }
      }, 100);
    });
  }

  // Smooth scroll with header offset for in-page anchors
  const headerOffset = () => (header ? header.offsetHeight + 20 : 100);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isTopTarget = targetId === '#topo' || target === header || target === document.body;
      const top = isTopTarget
        ? 0
        : target.getBoundingClientRect().top + window.scrollY - headerOffset();
      window.scrollTo({
        top: Math.max(top, 0),
        behavior: prefersReduced ? 'auto' : 'smooth'
      });

      // Update hash without jumping
      history.pushState(null, '', targetId);
    });
  });

  // FAQ: allow only one open at a time for a cleaner feel
  const faqItems = Array.from(document.querySelectorAll('.faq-item'));
  faqItems.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (!item.open) return;
      faqItems.forEach((other) => {
        if (other !== item) other.open = false;
      });
    });
  });

  // Photo color effect on tap/click (especially helpful on mobile)
  const photoFrames = document.querySelectorAll('.portrait-frame, .about-photo-frame, .space-photo');
  photoFrames.forEach((frame) => {
    frame.addEventListener('click', () => {
      frame.classList.toggle('is-color');
    });
  });

  // Subtle reveal on scroll (respects reduced motion)
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealTargets = document.querySelectorAll(
    '.service-card, .step, .about-photo-frame, .about-content, .space-content, .space-photo, .format-item, .contact-card, .faq-item'
  );

  if (!prefersReduced && 'IntersectionObserver' in window) {
    revealTargets.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = 'opacity 0.6s ease, transform 0.6s ease, box-shadow 0.28s ease, border-color 0.28s ease';
    });

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealTargets.forEach((el) => revealObserver.observe(el));
  }

  // Contact Form - WhatsApp Integration
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    const WHATSAPP_NUMBER = '5551992592619';
    const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

    const showError = (field, message) => {
      const group = field.closest('.form-group');
      if (group) {
        group.classList.add('has-error');
        const errorEl = group.querySelector('.form-error');
        if (errorEl) errorEl.textContent = message;
      }
    };

    const clearError = (field) => {
      const group = field.closest('.form-group');
      if (group) {
        group.classList.remove('has-error');
        const errorEl = group.querySelector('.form-error');
        if (errorEl) errorEl.textContent = '';
      }
    };

    const validateEmail = (email) => {
      const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return re.test(email);
    };

    const validatePhone = (phone) => {
      // Remove non-digits
      const digits = phone.replace(/\D/g, '');
      // Check if it has DDD (2 digits) + 9 digits (mobile) or 8 digits (landline)
      return digits.length >= 10 && digits.length <= 11;
    };

    const formatPhoneForWhatsApp = (phone) => {
      // Return digits only for WhatsApp
      return phone.replace(/\D/g, '');
    };

    const applyPhoneMask = (input) => {
      let value = input.value.replace(/\D/g, '');
      
      if (value.length > 11) value = value.slice(0, 11);
      
      if (value.length > 2) {
        // (DD) XXXXX-XXXX or (DD) XXXX-XXXX
        if (value.length <= 6) {
          value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (value.length <= 10) {
          value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
        } else {
          value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
      } else if (value.length > 0) {
        value = `(${value}`;
      }
      
      input.value = value;
    };

    // Apply phone mask on input
    const phoneInput = contactForm.querySelector('#celular');
    if (phoneInput) {
      phoneInput.addEventListener('input', () => applyPhoneMask(phoneInput));
      phoneInput.addEventListener('blur', () => applyPhoneMask(phoneInput));
    }

    // Real-time validation on blur
    contactForm.querySelectorAll('.form-input, .form-textarea').forEach((field) => {
      field.addEventListener('blur', () => {
        if (field.hasAttribute('required') && !field.value.trim()) {
          showError(field, 'Este campo é obrigatório.');
        } else if (field.type === 'email' && field.value.trim() && !validateEmail(field.value.trim())) {
          showError(field, 'Por favor, insira um e-mail válido.');
        } else if (field.type === 'tel' && field.value.trim() && !validatePhone(field.value)) {
          showError(field, 'Informe o celular com DDD. Ex: (53) 99999-9999');
        } else {
          clearError(field);
        }
      });

      field.addEventListener('input', () => {
        if (field.closest('.form-group')?.classList.contains('has-error')) {
          if (field.type === 'email' && field.value.trim() && validateEmail(field.value.trim())) {
            clearError(field);
          } else if (field.type === 'tel' && field.value.trim() && validatePhone(field.value)) {
            clearError(field);
          } else if (field.value.trim() && field.type !== 'email' && field.type !== 'tel') {
            clearError(field);
          }
        }
      });
    });

    // Consent checkbox validation
    const consentCheckbox = contactForm.querySelector('#consent');
    if (consentCheckbox) {
      consentCheckbox.addEventListener('change', () => {
        if (consentCheckbox.checked) {
          clearError(consentCheckbox);
        }
      });
    }

    // Form submit
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      let isValid = true;

      // Validate required fields
      const nome = contactForm.querySelector('#nome');
      const email = contactForm.querySelector('#email');
      const celular = contactForm.querySelector('#celular');
      const consent = contactForm.querySelector('#consent');

      if (!nome.value.trim()) {
        showError(nome, 'Este campo é obrigatório.');
        isValid = false;
      } else {
        clearError(nome);
      }

      if (!email.value.trim()) {
        showError(email, 'Este campo é obrigatório.');
        isValid = false;
      } else if (!validateEmail(email.value.trim())) {
        showError(email, 'Por favor, insira um e-mail válido.');
        isValid = false;
      } else {
        clearError(email);
      }

      if (!celular.value.trim()) {
        showError(celular, 'Este campo é obrigatório.');
        isValid = false;
      } else if (!validatePhone(celular.value)) {
        showError(celular, 'Informe o celular com DDD. Ex: (53) 99999-9999');
        isValid = false;
      } else {
        clearError(celular);
      }

      if (!consent.checked) {
        const consentGroup = consent.closest('.form-consent');
        if (consentGroup) {
          consentGroup.classList.add('has-error');
          const errorEl = consentGroup.querySelector('.form-error');
          if (errorEl) errorEl.textContent = 'Você deve concordar com a Política de Privacidade para continuar.';
        }
        isValid = false;
      } else {
        const consentGroup = consent.closest('.form-consent');
        if (consentGroup) {
          consentGroup.classList.remove('has-error');
          const errorEl = consentGroup.querySelector('.form-error');
          if (errorEl) errorEl.textContent = '';
        }
      }

      if (!isValid) {
        // Focus first invalid field
        const firstInvalid = contactForm.querySelector('.form-group.has-error .form-input, .form-group.has-error .form-textarea, .form-group.has-error .form-checkbox');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      // Build message
      const messageLines = [
        'Olá! Gostaria de entrar em contato.',
        '',
        `*Nome:* ${nome.value.trim()}`,
        `*E-mail:* ${email.value.trim()}`,
        `*Celular:* ${celular.value.trim()}`,
        '',
        `*Mensagem:*`,
        `${contactForm.querySelector('#mensagem').value.trim() || '(não informada)'}`,
        '',
        'Vim pelo site e gostaria de mais informações.'
      ];

      const message = messageLines.join('\n');
      const encodedMessage = encodeURIComponent(message);
      const whatsappUrl = `${WHATSAPP_URL}?text=${encodedMessage}`;

      // Open WhatsApp in new tab
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

      // Optional: show confirmation toast (not clearing form immediately)
      // The user can decide to send or cancel in WhatsApp
    });
  }
})();