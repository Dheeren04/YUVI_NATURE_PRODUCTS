/* =========================================
   YUVI NATURE PRODUCTS — main.js
   ========================================= */

// ---- SCROLL REVEAL ----
// Watches elements with class "reveal" and adds "visible" when they enter the viewport
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Staggered delay for a cascading effect
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        revealObserver.unobserve(entry.target); // Only animate once
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));


// ---- HAMBURGER / MOBILE NAV ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    // Accessibility: toggle aria-expanded
    const isOpen = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', isOpen);
  });

  // Close nav when a link is clicked (mobile UX)
  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', false);
    });
  });
}


// ---- NAVBAR SCROLL SHADOW ----
// Adds a subtle shadow to the navbar when user scrolls down
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});


// ---- ENQUIRY FORM SUBMISSION ----
const form        = document.getElementById('enquiry-form');
const submitBtn   = document.getElementById('submit-btn');
const successMsg  = document.getElementById('form-success');
const errorMsg    = document.getElementById('form-error');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Collect form data
    const payload = {
      name:        form.name.value.trim(),
      phone:       form.phone.value.trim(),
      email:       form.email.value.trim(),
      enquiryType: form.enquiryType.value,
      message:     form.message.value.trim(),
    };

    // Basic validation
    if (!payload.name || !payload.phone) {
      showMessage(errorMsg, '❌ Please fill in your name and phone number.');
      return;
    }

    // Disable button while submitting
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        // Show success, hide form fields
        form.reset();
        submitBtn.style.display = 'none';
        showMessage(successMsg, '✅ Thank you! We\'ll get back to you within 24 hours.');
      } else {
        throw new Error(result.message || 'Submission failed');
      }
    } catch (err) {
      console.error('Form error:', err);
      showMessage(errorMsg, '❌ Something went wrong. Please call us directly or try again.');
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send Enquiry 🌿';
    }
  });
}

/**
 * Helper: shows a message element for 6 seconds, then hides it.
 * @param {HTMLElement} el - The element to show
 * @param {string} text    - The message text to set
 */
function showMessage(el, text) {
  // Hide both first
  successMsg.style.display = 'none';
  errorMsg.style.display   = 'none';

  el.textContent    = text;
  el.style.display  = 'block';
}


// ---- SMOOTH ACTIVE NAV HIGHLIGHT ----
// Highlights nav links based on current scroll position
const sections  = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navAnchors.forEach((a) => {
          a.style.color = a.getAttribute('href') === `#${id}`
            ? 'var(--lime)'
            : '';
        });
      }
    });
  },
  { threshold: 0.4 }
);

sections.forEach((s) => sectionObserver.observe(s));
