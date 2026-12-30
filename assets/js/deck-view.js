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
