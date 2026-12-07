import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

// Select a plan by clicking the button inside the card
const pricingButtons = document.querySelectorAll('.pricing-card__btn');
const pricingCards = document.querySelectorAll('.pricing-card');

pricingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedCard = btn.closest('.pricing-card');

    // Clear selection and restore original text for all other cards
    pricingCards.forEach((card) => {
      card.classList.remove('pricing-card--active');
      const cardBtn = card.querySelector('.pricing-card__btn');
      if (cardBtn && cardBtn.dataset.defaultText) {
        cardBtn.textContent = cardBtn.dataset.defaultText;
      }
    });

    // Save the button's original text upon first click and change it to "Selected"
    if (!btn.dataset.defaultText) {
      btn.dataset.defaultText = btn.textContent.trim();
    }
    btn.textContent = 'Selected ✓';
    selectedCard.classList.add('pricing-card--active');
  });
});

// Chinese scroll modal
const mapModal = document.getElementById('map-modal');
const openMapBtn = document.querySelector('[data-open-map]');
const closeMapTriggers = document.querySelectorAll('[data-close-map]');

function openScrollModal() {
  if (!mapModal) return;
  mapModal.classList.add('is-open');
  mapModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeScrollModal() {
  if (!mapModal || !mapModal.classList.contains('is-open')) return;
  document.activeElement?.blur();
  mapModal.classList.remove('is-open');
  mapModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (openMapBtn) {
  openMapBtn.addEventListener('click', openScrollModal);
}

closeMapTriggers.forEach((trigger) => {
  trigger.addEventListener('click', closeScrollModal);
});

// Member Area modal
const memberModal = document.getElementById('member-modal');
const openMemberBtn = document.querySelector('[data-open-member]');
const closeMemberTriggers = document.querySelectorAll('[data-close-member]');
const memberLoginForm = document.getElementById('member-login-form');
const memberLoginNote = document.getElementById('member-login-note');

function openMemberModal() {
  if (!memberModal) return;
  memberModal.classList.add('is-open');
  memberModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeMemberModal() {
  if (!memberModal || !memberModal.classList.contains('is-open')) return;
  document.activeElement?.blur();
  memberModal.classList.remove('is-open');
  memberModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (openMemberBtn) {
  openMemberBtn.addEventListener('click', openMemberModal);
}

closeMemberTriggers.forEach((trigger) => {
  trigger.addEventListener('click', closeMemberModal);
});

if (memberLoginForm && memberLoginNote) {
  memberLoginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    memberLoginNote.hidden = false;
  });
}

// Newsletter subscription form
const newsletterForm = document.querySelector('.newsletter__form');

if (newsletterForm) {
  const submitBtn = newsletterForm.querySelector('.newsletter__btn');
  const defaultBtnText = submitBtn.textContent.trim();

  newsletterForm.addEventListener('submit', (event) => {
    event.preventDefault();

    newsletterForm.reset();
    submitBtn.textContent = 'Subscribed ✓';
    submitBtn.classList.add('is-sent');

    setTimeout(() => {
      submitBtn.textContent = defaultBtnText;
      submitBtn.classList.remove('is-sent');
    }, 3500);
  });
}

// Feedback form (Contact)
const contactForm = document.querySelector('.contact__form');

if (contactForm) {
  const submitBtn = contactForm.querySelector('.contact__submit');
  const defaultBtnText = submitBtn.textContent.trim();

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    contactForm.reset();
    submitBtn.textContent = 'Message Sent ✓';
    submitBtn.classList.add('is-sent');

    setTimeout(() => {
      submitBtn.textContent = defaultBtnText;
      submitBtn.classList.remove('is-sent');
    }, 3500);
  });
}

// Mobile burger menu
const burgerBtn = document.getElementById('burger-btn');
const mainNav = document.getElementById('main-nav');

function closeMobileMenu() {
  if (!burgerBtn || !mainNav) return;
  mainNav.classList.remove('is-open');
  burgerBtn.classList.remove('is-active');
  burgerBtn.setAttribute('aria-expanded', 'false');
}

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = mainNav.classList.toggle('is-open');
    burgerBtn.classList.toggle('is-active', isOpen);
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close menu on click at any navigation item
  mainNav.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close menu on click anywhere outside
  document.addEventListener('click', (event) => {
    if (mainNav.classList.contains('is-open') && !mainNav.contains(event.target)) {
      closeMobileMenu();
    }
  });
}

// Global Escape key handler for all modals and mobile menu
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeScrollModal();
    closeMemberModal();
    closeMobileMenu();
  }
});