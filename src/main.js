import './styles/reset.css';
import './styles/variables.css';
import './styles/main.css';

// Выбор тарифа по клику на кнопку внутри карточки
const pricingButtons = document.querySelectorAll('.pricing-card__btn');
const pricingCards = document.querySelectorAll('.pricing-card');

pricingButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const selectedCard = btn.closest('.pricing-card');

    // Сбрасываем выделение и возвращаем исходный текст у всех остальных карточек
    pricingCards.forEach((card) => {
      card.classList.remove('pricing-card--active');
      const cardBtn = card.querySelector('.pricing-card__btn');
      if (cardBtn && cardBtn.dataset.defaultText) {
        cardBtn.textContent = cardBtn.dataset.defaultText;
      }
    });

    // Сохраняем исходный текст кнопки при первом клике и меняем на "Selected"
    if (!btn.dataset.defaultText) {
      btn.dataset.defaultText = btn.textContent.trim();
    }
    btn.textContent = 'Selected ✓';

    // Фиксируем зеленый цвет у выбранной карточки
    selectedCard.classList.add('pricing-card--active');
  });
});

//Chinese scroll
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