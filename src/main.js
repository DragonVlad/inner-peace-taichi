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