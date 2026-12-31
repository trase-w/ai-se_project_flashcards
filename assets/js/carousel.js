import { hexToString, removeColorClasses } from "./colors.js";

const carouselSection = document.querySelector("#carousel");
const titleEl = carouselSection.querySelector(".carousel__title");
const cardEl = carouselSection.querySelector(".carousel__card");
const cardTextEl = carouselSection.querySelector(".carousel__card-text");
const leftBtn = carouselSection.querySelector(".carousel__btn_type_left");
const rightBtn = carouselSection.querySelector(".carousel__btn_type_right");
const flipBtn = carouselSection.querySelector(".carousel__btn_type_flip");

let currentDeck = null;
let currentIndex = 0;
let showingQuestion = true;

/**
 * Builds the carousel title, like "Basic HTML · 1/10".
 *
 * @param {Object} deck - The current deck.
 * @param {number} index - The index of the current card.
 * @returns {string} The title text.
 */
function getCarouselTitleString(deck, index) {
  return `${deck.name} · ${index + 1}/${deck.cards.length}`;
}

/**
 * Disables a carousel button and adds its disabled style.
 *
 * @param {HTMLButtonElement} buttonEl - The button to disable.
 * @returns {void}
 */
function disableButton(buttonEl) {
  buttonEl.disabled = true;
  buttonEl.classList.add("carousel__btn_disabled");
}

/**
 * Enables a carousel button and removes its disabled style.
 *
 * @param {HTMLButtonElement} buttonEl - The button to enable.
 * @returns {void}
 */
function enableButton(buttonEl) {
  buttonEl.disabled = false;
  buttonEl.classList.remove("carousel__btn_disabled");
}

/**
 * Turns the left/right arrows on or off, depending on the current card.
 *
 * @returns {void}
 */
function updateArrowButtons() {
  if (currentIndex === 0) {
    disableButton(leftBtn);
  } else {
    enableButton(leftBtn);
  }

  if (currentIndex === currentDeck.cards.length - 1) {
    disableButton(rightBtn);
  } else {
    enableButton(rightBtn);
  }
}

/**
 * Shows the current card's question or answer, and updates the title and arrows.
 *
 * @returns {void}
 */
function updateDisplay() {
  const currentCard = currentDeck.cards[currentIndex];

  if (showingQuestion) {
    cardTextEl.textContent = currentCard.question;
    cardEl.classList.remove("carousel__card_color_white");
  } else {
    cardTextEl.textContent = currentCard.answer;
    cardEl.classList.add("carousel__card_color_white");
  }

  titleEl.textContent = getCarouselTitleString(currentDeck, currentIndex);
  updateArrowButtons();
}

rightBtn.addEventListener("click", () => {
  if (currentIndex < currentDeck.cards.length - 1) {
    currentIndex++;
    showingQuestion = true;
    updateDisplay();
  }
});

leftBtn.addEventListener("click", () => {
  if (currentIndex > 0) {
    currentIndex--;
    showingQuestion = true;
    updateDisplay();
  }
});

flipBtn.addEventListener("click", () => {
  showingQuestion = !showingQuestion;
  updateDisplay();
});

/**
 * Starts the carousel at the first card of a deck.
 *
 * @param {Object} deck - The deck to practice.
 * @param {string} deck.name - The deck name.
 * @param {string} deck.color - The deck color as a hex string.
 * @param {Object[]} deck.cards - The deck's cards, each with a question and answer.
 * @returns {void}
 */
function renderCarouselView(deck) {
  currentDeck = deck;
  currentIndex = 0;
  showingQuestion = true;

  removeColorClasses(cardEl);
  cardEl.classList.add(`carousel__card_color_${hexToString(deck.color)}`);

  updateDisplay();
}

export { renderCarouselView };
