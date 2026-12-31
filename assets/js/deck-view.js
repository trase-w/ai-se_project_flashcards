import { hexToString, removeColorClasses } from "./colors.js";

const deckViewSection = document.querySelector("#deck-view");
const titleEl = deckViewSection.querySelector(".gallery__title");
const cardListEl = deckViewSection.querySelector(".gallery__list");
const practiceBtn = deckViewSection.querySelector(".gallery__practice-btn");
const cardTemplateEl = document.querySelector("#card-template");

let currentDeck = null;

practiceBtn.addEventListener("click", () => {
  if (currentDeck) {
    window.location.hash = `#carousel/${currentDeck._id}`;
  }
});

/**
 * Shows a deck's cards in the deck view, with flip and delete buttons.
 *
 * @param {Object} deck - The deck to show.
 * @param {string} deck._id - The deck's database id.
 * @param {string} deck.name - The deck name.
 * @param {string} deck.color - The deck color as a hex string.
 * @param {Object[]} deck.cards - The deck's cards, each with a question and answer.
 * @returns {void}
 */
function renderDeckView(deck) {
  currentDeck = deck;
  titleEl.textContent = deck.name;
  cardListEl.innerHTML = "";

  deck.cards.forEach((item) => {
    const cardEl = cardTemplateEl.content.querySelector("li").cloneNode(true);

    const cardTitleEl = cardEl.querySelector(".card__title");
    const flipBtn = cardEl.querySelector(".card__flip-btn");
    const deleteBtn = cardEl.querySelector(".card__delete-btn");
    let showingQuestion = true;

    removeColorClasses(cardEl);
    cardEl.classList.add(`card_color_${hexToString(deck.color)}`);
    cardTitleEl.textContent = item.question;

    flipBtn.addEventListener("click", () => {
      showingQuestion = !showingQuestion;
      cardTitleEl.textContent = showingQuestion ? item.question : item.answer;

      removeColorClasses(cardEl);
      cardEl.classList.add(
        showingQuestion
          ? `card_color_${hexToString(deck.color)}`
          : "card_color_white",
      );
    });

    deleteBtn.addEventListener("click", () => {
      cardEl.remove();
    });

    cardListEl.append(cardEl);
  });
}

export { renderDeckView };
