/* ==========================================================================
   NovaPulse Digital Agency — Interactive Vanilla JavaScript
   Handles: Navbar scroll state, active link tracking, mobile menu,
            smooth scrolling, counter animations, scroll reveals,
            contact form validation, and back-to-top button.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  const backToTopBtn = document.getElementById('backToTop');
  const revealElements = document.querySelectorAll('.reveal');
  const statNumbers = document.querySelectorAll('.stat-number');
  const contactForm = document.getElementById('contactForm');

  /* ------------------------------------------------------------------------
     1. Navbar Scroll Effect (Background, Text Color, Shadow & Shrink)
        + Back-to-Top Button Visibility
     ------------------------------------------------------------------------ */
  const handleScroll = () => {
    const scrollY = window.scrollY;

    if (scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollY > 420) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }

    updateActiveNavLink(scrollY);
  };

  /* ------------------------------------------------------------------------
     2. Active Navigation Link Highlighting on Scroll
     ------------------------------------------------------------------------ */
  const updateActiveNavLink = (scrollY) => {
    const offset = 130;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - offset;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     3. Mobile Hamburger Menu Toggle & Close on Click
     ------------------------------------------------------------------------ */
  const closeMobileMenu = () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // Close mobile menu when clicking any nav link or CTA inside the menu
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close mobile menu when pressing Escape
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* ------------------------------------------------------------------------
     4. Smooth Scrolling for Internal Anchor Links
     ------------------------------------------------------------------------ */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        event.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  /* ------------------------------------------------------------------------
     5. Back-to-Top Button Action
     ------------------------------------------------------------------------ */
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Animations (IntersectionObserver)
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     7. Animated Statistics Counters
     ------------------------------------------------------------------------ */
  const animateCounter = (counter) => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || '';
    const duration = 1600;
    const startTime = performance.now();

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.floor(eased * target)}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        counter.textContent = `${target}${suffix}`;
      }
    };

    requestAnimationFrame(step);
  };

  const statsSection = document.getElementById('stats');
  let statsAnimated = false;

  if (statsSection) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !statsAnimated) {
            statsAnimated = true;
            statNumbers.forEach(animateCounter);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    statsObserver.observe(statsSection);
  }

  /* ------------------------------------------------------------------------
     8. Contact Form Validation & Submission Feedback
     ------------------------------------------------------------------------ */
  if (contactForm) {
    const nameInput = document.getElementById('fullName');
    const emailInput = document.getElementById('email');
    const subjectInput = document.getElementById('subject');
    const messageInput = document.getElementById('message');
    const formSuccess = document.getElementById('formSuccess');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const subjectError = document.getElementById('subjectError');
    const messageError = document.getElementById('messageError');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    const setFieldState = (input, errorEl, message) => {
      const group = input.closest('.form-group');
      if (message) {
        group.classList.add('invalid');
        errorEl.textContent = message;
        return false;
      }
      group.classList.remove('invalid');
      errorEl.textContent = '';
      return true;
    };

    const validateForm = () => {
      const isNameValid = setFieldState(
        nameInput,
        nameError,
        nameInput.value.trim().length < 2 ? 'Please enter your full name.' : ''
      );

      const emailVal = emailInput.value.trim();
      let emailMsg = '';
      if (!emailVal) {
        emailMsg = 'Please enter your email address.';
      } else if (!emailRegex.test(emailVal)) {
        emailMsg = 'Please enter a valid email address.';
      }
      const isEmailValid = setFieldState(emailInput, emailError, emailMsg);

      const isSubjectValid = setFieldState(
        subjectInput,
        subjectError,
        subjectInput.value.trim().length < 3 ? 'Please enter a subject.' : ''
      );

      const isMessageValid = setFieldState(
        messageInput,
        messageError,
        messageInput.value.trim().length < 10
          ? 'Please enter a message (at least 10 characters).'
          : ''
      );

      return isNameValid && isEmailValid && isSubjectValid && isMessageValid;
    };

    // Clear inline error as user types
    [
      [nameInput, nameError],
      [emailInput, emailError],
      [subjectInput, subjectError],
      [messageInput, messageError],
    ].forEach(([input, errorEl]) => {
      input.addEventListener('input', () => {
        if (input.closest('.form-group').classList.contains('invalid')) {
          setFieldState(input, errorEl, '');
        }
      });
    });

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      formSuccess.classList.remove('visible');

      if (validateForm()) {
        formSuccess.classList.add('visible');
        contactForm.reset();

        setTimeout(() => {
          formSuccess.classList.remove('visible');
        }, 6000);
      }
    });
  }
});
