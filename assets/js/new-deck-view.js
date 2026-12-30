import { fetchedDecks } from "./decks.js";
import { addDeck } from "./api.js";
const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;
const formEl = document.querySelector("#new-deck-form");
const submitBtn = document.querySelector(".new-deck-view__submit-btn");
const textareaEl = document.querySelector("#deck-json");
const errorModal = document.querySelector("#error-modal");
const errorCloseBtn = errorModal.querySelector(".modal__close");
const errorMessageEl = errorModal.querySelector(".modal__error");

/**
 * Turns a string into a URL-friendly slug.
 * @param {string} str
 * @returns {string}
 */
function slugify(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Checks a color and returns a clean hex color, or the default green.
 * @param {string} color
 * @returns {string}
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

/**
 * Parses a JSON string. Returns null if it's not valid JSON.
 * @param {string} jsonString
 * @returns {object|null}
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch (error) {
    return null;
  }
}

/**
 * Checks that a name is a string between 2 and 80 characters.
 * @param {string} name
 * @returns {string|null}
 */
function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

/**
 * Shows the error modal with a message.
 * @param {string} message
 */
export function showError(message) {
  errorMessageEl.textContent = message;
  errorModal.classList.add("modal_visible");
}

export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

function handleNewDeckSubmit(evt) {
  evt.preventDefault();

  const formData = new FormData(evt.target);
  const data = Object.fromEntries(formData.entries());

  const jsonData = parseJSON(data["deck-json"]);

  if (jsonData === null) {
    showError("That's not valid JSON. Please check your syntax and try again.");
    return;
  }

  if (validateName(jsonData.name) === null) {
    showError("The deck name must be a string between 2 and 80 characters.");
    return;
  }

  if (!Array.isArray(jsonData.cards)) {
    showError('The "cards" field must be an array.');
    return;
  }

  const colorValue = data.color.toLowerCase();

  if (
    typeof jsonData.color === "string" &&
    jsonData.color.toLowerCase() !== colorValue
  ) {
    showError(
      "The JSON color doesn't match the color you picked. Please make them match.",
    );
    return;
  }

    addDeck({ name: jsonData.name, color, cards: jsonData.cards })
    .then((newDeck) => {
      fetchedDecks.push(newDeck);
      window.location.hash = "deck/" + newDeck._id;
    })
    .catch(() => {
      showError("Can't create deck");
    });

formEl.addEventListener("submit", handleNewDeckSubmit);

errorCloseBtn.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
});
