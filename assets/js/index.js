import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";
import { disableSubmitBtn } from "./new-deck-view.js";

const mainEl = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");
const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const deckViewSection = document.querySelector("#deck-view");
const notFoundSection = document.querySelector("#not-found");
const newDeckSection = document.querySelector("#new-deck-view");

const deckTemplateEl = document.querySelector("#deck-template");
const deckListEl = document.querySelector(".gallery__list");
const newDeckBtn = document.querySelector("#home .gallery__new-card-btn");

function renderHomeView() {
  homeSection.style.display = "block";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";
  newDeckSection.style.display = "none";
  mainEl.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");

  function createDeckEl(item) {
    const deckEl = deckTemplateEl.content.querySelector("li").cloneNode(true);

    const titleEl = deckEl.querySelector(".card__title");
    titleEl.textContent = item.name;

    const linkEl = deckEl.querySelector(".card__link");
    linkEl.href = `#deck/${item.id}`;

    const countEl = deckEl.querySelector(".card__count");
    countEl.textContent = `${item.cards.length} cards`;

    const colorName = hexToString(item.color);
    deckEl.classList.remove("card_color_green");
    deckEl.classList.add(`card_color_${colorName}`);

    const deleteBtn = deckEl.querySelector(".card__delete-btn");
    deleteBtn.addEventListener("click", () => {
      deckEl.remove();
    });

    return deckEl;
  }

  function renderDeckEl(item) {
    const deckEl = createDeckEl(item);
    deckListEl.prepend(deckEl);
  }

  deckListEl.innerHTML = "";
  decks.forEach(renderDeckEl);
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "flex";
  newDeckSection.style.display = "none";
  mainEl.classList.remove("page__main-content_location_carousel");
  pageEl.classList.add("page_no-mobile-bar");
}

function renderNewDeckView() {
  // 👈 new name
  homeSection.style.display = "none";
  deckViewSection.style.display = "none";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none"; // 👈 hide 404
  newDeckSection.style.display = "block"; // 👈 show new deck
  mainEl.classList.remove("page__main-content_location_carousel");
  pageEl.classList.add("page_no-mobile-bar");
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash.startsWith("deck/") || hash.startsWith("decks/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (!deck) {
      renderNotFoundView();
      return;
    }

    homeSection.style.display = "none";
    deckViewSection.style.display = "block";
    carouselSection.style.display = "none";
    notFoundSection.style.display = "none";
    newDeckSection.style.display = "none";
    mainEl.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");
    renderDeckView(deck);
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (!deck) {
      renderNotFoundView();
      return;
    }

    homeSection.style.display = "none";
    deckViewSection.style.display = "none";
    carouselSection.style.display = "flex";
    notFoundSection.style.display = "none";
    newDeckSection.style.display = "none";
    mainEl.classList.add("page__main-content_location_carousel");
    pageEl.classList.add("page_no-mobile-bar");
    renderCarouselView(deck);
  } else if (hash === "new-deck") {
    renderNewDeckView();
    disableSubmitBtn();
  } else {
    renderNotFoundView();
  }
}

newDeckBtn.addEventListener("click", () => {
  window.location.hash = "new-deck";
});

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
