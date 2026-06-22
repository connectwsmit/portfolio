/**
 * =========================================
 *  SMIT KADIVAR — Portfolio Script
 * =========================================
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ————————————————————————————————
     1. PRELOADER — Fade in body
  ———————————————————————————————— */
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.6s ease';
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  /* ————————————————————————————————
     2. TYPED TEXT EFFECT
  ———————————————————————————————— */
  const typedElement = document.getElementById('typedText');
  const phrases = [
    'Full Stack Developer',
    'Software Engineer',
    'Building Scalable Applications',
    'React.js & TypeScript',
    'Node.js & NestJS',
    'Crafting Production-Grade APIs'
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 80;

  function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
      typedElement.textContent = currentPhrase.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 40;
    } else {
      typedElement.textContent = currentPhrase.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 80;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
      typingSpeed = 2000; // Pause at end
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      typingSpeed = 400; // Pause before new word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  /* ————————————————————————————————
     2B. ABOUT CODE BLOCK — Typed passion value
  ———————————————————————————————— */
  const aboutTypedEl = document.getElementById('aboutTypedText');
  if (aboutTypedEl) {
    const aboutPhrases = [
      'Scalable Systems',
      'Clean Architecture',
      'Production-Grade APIs',
      'Reliable Software',
      'Performance Optimization',
      'Developer Experience'
    ];
    let aboutPhraseIdx = 0;
    let aboutCharIdx = aboutPhrases[0].length; // start fully typed
    let aboutDeleting = true; // start by deleting the first phrase
    let aboutSpeed = 2000; // initial pause before first delete

    function aboutTypeEffect() {
      const current = aboutPhrases[aboutPhraseIdx];

      if (aboutDeleting) {
        aboutCharIdx--;
        aboutTypedEl.textContent = current.substring(0, aboutCharIdx);
        aboutSpeed = 35;
      } else {
        aboutCharIdx++;
        aboutTypedEl.textContent = current.substring(0, aboutCharIdx);
        aboutSpeed = 70;
      }

      if (!aboutDeleting && aboutCharIdx === current.length) {
        aboutSpeed = 2500;
        aboutDeleting = true;
      } else if (aboutDeleting && aboutCharIdx === 0) {
        aboutDeleting = false;
        aboutPhraseIdx = (aboutPhraseIdx + 1) % aboutPhrases.length;
        aboutSpeed = 300;
      }

      setTimeout(aboutTypeEffect, aboutSpeed);
    }

    setTimeout(aboutTypeEffect, 2000); // initial delay before cycling starts
  }

  /* ————————————————————————————————
     3. NAVBAR — Scroll & Active link
  ———————————————————————————————— */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('.section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function highlightActiveNav() {
    let current = '';
    const scrollY = window.scrollY + 120;

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('data-section') === current) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    highlightActiveNav();
  }, { passive: true });

  handleNavbarScroll();
  highlightActiveNav();

  /* ————————————————————————————————
     4. MOBILE NAV TOGGLE
  ———————————————————————————————— */
  const navToggle = document.getElementById('navToggle');
  const navLinksEl = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  function toggleMobileNav() {
    const isOpen = navLinksEl.classList.toggle('active');
    navToggle.classList.toggle('active');
    navOverlay.classList.toggle('active');
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  function closeMobileNav() {
    navLinksEl.classList.remove('active');
    navToggle.classList.remove('active');
    navOverlay.classList.remove('active');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  navToggle.addEventListener('click', toggleMobileNav);
  navOverlay.addEventListener('click', closeMobileNav);

  // Close nav when clicking a link
  navLinksEl.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMobileNav);
  });

  /* ————————————————————————————————
     5. SCROLL REVEAL — Intersection Observer
  ———————————————————————————————— */
  const revealClasses = ['.reveal', '.reveal-left', '.reveal-right', '.reveal-scale', '.stagger-children'];
  const revealElements = document.querySelectorAll(revealClasses.join(', '));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -60px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));

  /* ————————————————————————————————
     6. STAT COUNTER ANIMATION
  ———————————————————————————————— */
  const statNumbers = document.querySelectorAll('.stat-number[data-count]');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(el => statObserver.observe(el));

  function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-count'));
    const isFloat = target % 1 !== 0;
    const duration = 1800;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = eased * target;

      if (isFloat) {
        element.textContent = currentValue.toFixed(1) + '+';
      } else {
        element.textContent = Math.floor(currentValue) + '+';
      }

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  }

  /* ————————————————————————————————
     7. BACK TO TOP BUTTON
  ———————————————————————————————— */
  const backToTop = document.getElementById('backToTop');

  function handleBackToTop() {
    if (window.scrollY > 500) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  window.addEventListener('scroll', handleBackToTop, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ————————————————————————————————
     8. SMOOTH SCROLL — Anchor links
  ———————————————————————————————— */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ————————————————————————————————
     9. CONTACT FORM (Client-side feedback)
  ———————————————————————————————— */
  const contactForm = document.getElementById('contactFormEl');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('formName').value.trim();
    const email = document.getElementById('formEmail').value.trim();
    const message = document.getElementById('formMessage').value.trim();
    const submitBtn = document.getElementById('formSubmitBtn');

    if (!name || !email || !message) {
      shakeButton(submitBtn);
      return;
    }

    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      shakeButton(submitBtn);
      return;
    }

    // Simulate send
    submitBtn.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation: spin 1s linear infinite"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
      Sending...
    `;
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Message Sent!
      `;
      submitBtn.style.background = '#22c55e';

      // Construct mailto link
      const subject = document.getElementById('formSubject').value.trim() || 'Portfolio Contact';
      const mailtoLink = `mailto:connectwsmit@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\n${message}`)}`;
      window.open(mailtoLink, '_blank');

      setTimeout(() => {
        submitBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          Send Message
        `;
        submitBtn.style.background = '';
        submitBtn.disabled = false;
        contactForm.reset();
      }, 2500);
    }, 1200);
  });

  function shakeButton(btn) {
    btn.style.animation = 'shake 0.5s ease';
    btn.addEventListener('animationend', () => {
      btn.style.animation = '';
    }, { once: true });
  }

  /* ————————————————————————————————
     10. FOOTER YEAR
  ———————————————————————————————— */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ————————————————————————————————
     11. TILT EFFECT ON CARDS (Desktop only)
  ———————————————————————————————— */
  if (window.matchMedia('(pointer: fine)').matches) {
    const tiltCards = document.querySelectorAll('.skill-card, .project-card, .achievement-card');

    tiltCards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -4;
        const rotateY = ((x - centerX) / centerX) * 4;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        card.style.transition = 'transform 0.4s ease';
        setTimeout(() => { card.style.transition = ''; }, 400);
      });
    });
  }

  /* ————————————————————————————————
     12. PARALLAX GLOW — Hero background
  ———————————————————————————————— */
  const heroGlows = document.querySelectorAll('.hero-glow');

  window.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 2;
    const y = (e.clientY / window.innerHeight - 0.5) * 2;

    heroGlows.forEach((glow, i) => {
      const factor = (i + 1) * 15;
      glow.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
    });
  }, { passive: true });

  /* ————————————————————————————————
     13. KEYBOARD ACCESSIBILITY
  ———————————————————————————————— */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
    }
  });

});

/* ————————————————————————————————
   14. CSS KEYFRAME INJECTION (shake, spin)
———————————————————————————————— */
const dynamicStyles = document.createElement('style');
dynamicStyles.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }
`;
document.head.appendChild(dynamicStyles);
