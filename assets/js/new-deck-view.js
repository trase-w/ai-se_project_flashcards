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
 * Checks a color and returns a clean hex color, or the default green.
 * @param {string} color - The color to check.
 * @returns {string} A lowercase hex color like "#64d583".
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

/**
 * Parses a JSON string. Returns null if it's not valid JSON.
 * @param {string} jsonString - The text to parse.
 * @returns {Object|null} The parsed object, or null.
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
 * @param {string} name - The deck name to check.
 * @returns {string|null} The name if valid, otherwise null.
 */
function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

/**
 * Shows the error modal with a message.
 * @param {string} message - The error message to show.
 */
export function showError(message) {
  errorMessageEl.textContent = message;
  errorModal.classList.add("modal_visible");
}

/**
 * Enables the new deck form's submit button.
 */
export function disableSubmitBtn() {
  submitBtn.disabled = false;
}

/**
 * Validates the new deck form and sends the new deck to the API.
 * @param {SubmitEvent} evt - The form submit event.
 */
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

  const color = normalizeColor(data.color);

  addDeck({ name: jsonData.name, color, cards: jsonData.cards })
    .then((newDeck) => {
      fetchedDecks.push(newDeck);
      window.location.hash = "deck/" + newDeck._id;
    })
    .catch(() => {
      showError("Can't create deck");
    });
}

formEl.addEventListener("submit", handleNewDeckSubmit);

errorCloseBtn.addEventListener("click", () => {
  errorModal.classList.remove("modal_visible");
});
