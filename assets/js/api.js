const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";

const headers = {
  "Content-Type": "application/json",
  Authorization: "01a2c793-4731-777a-8532-92958c8a34c3",
};

/**
 * Checks a fetch response and parses its JSON body.
 * @param {Response} res - The fetch response.
 * @returns {Promise<any>} The parsed data, or a rejected promise on error.
 */
function processResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

/**
 * Fetches all of the user's decks from the API.
 * @returns {Promise<Object[]>} A list of deck objects.
 */
function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Deletes a deck from the API.
 * @param {string} deckId - The _id of the deck to delete.
 * @returns {Promise<Object>} The server's response.
 */
function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

export { getDecks, deleteDeck };
