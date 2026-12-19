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
 * Default key combinations bound to the cards that ship with a preset.
 * The Alt modifier keeps them apart from the plain X and N keys already used
 * by the pointer module, and every binding stays editable per user.
 * @type {Readonly<Record<string, ReadonlyArray<{key: string, modifiers: string[]}>>>}
 */
const DEFAULT_BINDINGS = Object.freeze({
  X: Object.freeze([{ key: "KeyX", modifiers: ["Alt"] }]),
  O: Object.freeze([{ key: "KeyO", modifiers: ["Alt"] }]),
  N: Object.freeze([{ key: "KeyN", modifiers: ["Alt"] }]),
  Pause: Object.freeze([{ key: "KeyP", modifiers: ["Alt"] }]),
});

/**
 * Copy the default bindings of one card into fresh objects.
 * Foundry normalizes the modifiers of the bindings it receives in place, so a
 * registration must never share the constant arrays.
 * @param {string} cardName
 * @returns {Array<{key: string, modifiers: string[]}>}
 */
function defaultBindings(cardName) {
  return (DEFAULT_BINDINGS[cardName] ?? []).map((binding) => ({
    key: binding.key,
    modifiers: [...binding.modifiers],
  }));
}

/**
 * Register one editable keybinding per safety card.
 * X, O, N and Pause ship with an Alt-modified default key; the remaining cards
 * start unbound. Every binding stays editable per user, so each table can pick
 * keys and modifiers without colliding with other modules.
 * Foundry only accepts keybinding registrations during the init hook.
 * @returns {void}
 */
export function registerSafetyCardKeybindings() {
  for (const cardName of SAFETY_CARD_NAMES) {
    game.keybindings.register(MODULE_ID, cardKeybindingAction(cardName), {
      name: translationKey(`Keybindings.${cardName}.Name`),
      hint: translationKey(`Keybindings.${cardName}.Hint`),
      editable: defaultBindings(cardName),
      onDown: () => raiseCardFromKeybinding(cardName),
    });
  }
}
