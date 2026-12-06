import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

// Select a plan by clicking the button inside the card
const pricingButtons = document.querySelectorAll('.pricing-card__btn');
const pricingCards = document.querySelectorAll('.pricing-card');

pricingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedCard = btn.closest('.pricing-card');

    // Clear the selection and restore the original text for all other cards
    pricingCards.forEach((card) => {
      card.classList.remove('pricing-card--active');
      const cardBtn = card.querySelector('.pricing-card__btn');
      if (cardBtn && cardBtn.dataset.defaultText) {
        cardBtn.textContent = cardBtn.dataset.defaultText;
      }
    });

    // Save the button's original text upon the first click and change it to "Selected"
    if (!btn.dataset.defaultText) {
      btn.dataset.defaultText = btn.textContent.trim();
    }
    btn.textContent = 'Selected ✓';

    // We set the selected card to green
    selectedCard.classList.add('pricing-card--active');
  });
});

//Chinese scroll modal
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeScrollModal();
  }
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

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeMemberModal();
  }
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
    event.preventDefault(); // Останавливаем перезагрузку и выброс наверх страницы

    newsletterForm.reset(); // Очищаем поле ввода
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