/* ============================================
   Spice Route — script.js
   Mobile nav, scrollspy, reveal animations,
   dish filter, reservation form validation,
   back-to-top button, footer year.
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- 1. Mobile navigation toggle ---------- */
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    // Close mobile menu after a link is tapped
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- 2. Header shadow + active nav link on scroll ---------- */
  const header = document.querySelector('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');
  const backToTop = document.getElementById('backToTop');

  function onScroll() {
    // header shadow once page scrolls
    if (header) header.classList.toggle('scrolled', window.scrollY > 12);

    // back to top button visibility
    if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 420);

    // scrollspy: highlight nav link for the section in view
    let currentId = '';
    const scrollPos = window.scrollY + 140;
    sections.forEach(section => {
      if (scrollPos >= section.offsetTop) {
        currentId = section.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Reveal-on-scroll animations ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => revealObserver.observe(el));
  } else {
    // fallback: just show everything
    revealEls.forEach(el => el.classList.add('in-view'));
  }

  /* ---------- 4. Dish filter (All / Veg / Non-Veg) ---------- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const dishes = document.querySelectorAll('.dish');
  const noResults = document.getElementById('noResults');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      let visibleCount = 0;

      dishes.forEach(dish => {
        const match = filter === 'all' || dish.dataset.category === filter;
        dish.classList.toggle('hidden-dish', !match);
        if (match) {
          visibleCount++;
          // re-trigger the reveal animation for newly shown items
          dish.classList.add('in-view');
        }
      });

      if (noResults) noResults.hidden = visibleCount !== 0;
    });
  });

  /* ---------- 5. Reservation form validation ---------- */
  const form = document.getElementById('reservationForm');
  const formStatus = document.getElementById('formStatus');

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorSpan = document.querySelector(`[data-error-for="${fieldId}"]`);
    if (field) field.classList.toggle('invalid', Boolean(message));
    if (errorSpan) errorSpan.textContent = message || '';
  }

  function validateForm() {
    let isValid = true;

    const name = document.getElementById('resName').value.trim();
    if (name.length < 2) {
      setError('resName', 'Please enter your name.');
      isValid = false;
    } else {
      setError('resName', '');
    }

    const phone = document.getElementById('resPhone').value.trim();
    if (!/^\d{10}$/.test(phone.replace(/\D/g, ''))) {
      setError('resPhone', 'Enter a valid 10-digit phone number.');
      isValid = false;
    } else {
      setError('resPhone', '');
    }

    const dateVal = document.getElementById('resDate').value;
    if (!dateVal) {
      setError('resDate', 'Please pick a date.');
      isValid = false;
    } else {
      const chosen = new Date(dateVal + 'T00:00:00');
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (chosen < today) {
        setError('resDate', 'Date cannot be in the past.');
        isValid = false;
      } else {
        setError('resDate', '');
      }
    }

    const timeVal = document.getElementById('resTime').value;
    if (!timeVal) {
      setError('resTime', 'Please pick a time.');
      isValid = false;
    } else {
      setError('resTime', '');
    }

    const guests = document.getElementById('resGuests').value;
    if (!guests) {
      setError('resGuests', 'Select number of guests.');
      isValid = false;
    } else {
      setError('resGuests', '');
    }

    return isValid;
  }

  if (form) {
    const submitButton = form.querySelector('button[type="submit"]');
    // clear individual field error as the user fixes it
    ['resName', 'resPhone', 'resDate', 'resTime', 'resGuests'].forEach(id => {
      const field = document.getElementById(id);
      if (field) field.addEventListener('input', () => setError(id, ''));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      if (!validateForm()) {
        formStatus.textContent = 'Please fix the highlighted fields.';
        formStatus.className = 'form-status error';
        return;
      }

      const endpoint = form.dataset.formEndpoint;
      if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
        formStatus.textContent = 'Reservation email is not configured yet. Please call us to book.';
        formStatus.className = 'form-status error';
        return;
      }

      const name = document.getElementById('resName').value.trim();
      const date = document.getElementById('resDate').value;
      const time = document.getElementById('resTime').value;
      const guests = document.getElementById('resGuests').value;

      // No backend is connected — this simulates a confirmation.
      // Hook this up to an API, email service (e.g. Formspree), or
      // backend endpoint to actually send the reservation request.
      formStatus.textContent = 'Sending your reservation request...';
      formStatus.className = 'form-status';
      if (submitButton) submitButton.disabled = true;

      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        });

        if (!response.ok) throw new Error('Reservation request failed');

        formStatus.textContent =
          `Thanks, ${name}! Your table for ${guests} on ${date} at ${time} is requested. We'll confirm shortly.`;
        formStatus.className = 'form-status success';
        form.reset();
      } catch (error) {
        formStatus.textContent = 'We could not send your request. Please call us to make a reservation.';
        formStatus.className = 'form-status error';
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  /* ---------- 6. Back to top button ---------- */
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- 7. Auto-update footer year ---------- */
  const yearSpan = document.getElementById('currentYear');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

});
