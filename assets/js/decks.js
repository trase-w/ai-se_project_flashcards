const fetchedDecks = [];

/**
 * Retrieves a deck object by its _id from the fetched decks array.
 *
 * @param {string} deckId - The _id of the deck to retrieve.
 * @returns {Object|undefined} The deck object if found, undefined otherwise.
 */
function getDeckByID(deckId) {
  return fetchedDecks.find((deck) => deck._id === deckId);
}

export { fetchedDecks, getDeckByID };
