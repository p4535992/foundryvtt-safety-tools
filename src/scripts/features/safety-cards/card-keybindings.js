/**
 * Register the client keybindings that raise the safety cards.
 * @module
 */

import { MODULE_ID, translationKey } from "../../constants.js";
import { SAFETY_CARD_NAMES } from "./card-names.js";
import { getSafetyCards } from "./safety-cards.js";

/**
 * Build the keybinding action registered for one safety card.
 * @param {string} cardName
 * @returns {string}
 */
export function cardKeybindingAction(cardName) {
  return `card${cardName}`;
}

/**
 * Raise one card from a key press when the world settings keep it enabled.
 * The card is broadcast like the matching scene control button, so the
 * GM Only setting still decides which clients display it.
 * @param {string} cardName
 * @returns {boolean} Whether the key press was consumed.
 */
function raiseCardFromKeybinding(cardName) {
  const card = getSafetyCards().get(cardName);
  if (!card?.visible) return false;
  void card.trigger();
  return true;
}

/**
 * Register one editable keybinding per safety card.
 * No key is assigned by default, so every user chooses the keys and modifiers
 * that fit the table without colliding with other modules.
 * Foundry only accepts keybinding registrations during the init hook.
 * @returns {void}
 */
export function registerSafetyCardKeybindings() {
  for (const cardName of SAFETY_CARD_NAMES) {
    game.keybindings.register(MODULE_ID, cardKeybindingAction(cardName), {
      name: translationKey(`Keybindings.${cardName}.Name`),
      hint: translationKey(`Keybindings.${cardName}.Hint`),
      editable: [],
      onDown: () => raiseCardFromKeybinding(cardName),
    });
  }
}
