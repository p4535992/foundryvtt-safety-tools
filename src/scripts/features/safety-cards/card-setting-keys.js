/**
 * Name the world settings owned by the safety cards.
 * @module
 */

import { MODULE_ID, MODULE_PATH } from "../../constants.js";

/** Settings keys shared by every safety card. */
export const CARD_SETTING_KEYS = Object.freeze({
  gmOnly: "GMOnly",
});

/**
 * Build the settings key that stores one card's display mode.
 * @param {string} cardName
 * @returns {string}
 */
export function cardTypeSettingKey(cardName) {
  return `${cardName}CardType`;
}

/**
 * Build the settings key that stores one card's sound.
 * @param {string} cardName
 * @returns {string}
 */
export function cardSoundSettingKey(cardName) {
  return `${cardName}CardSound`;
}

/**
 * Resolve the bundled alert sound used by a newly registered card.
 * @returns {string}
 */
export function defaultCardSoundPath() {
  return `${MODULE_PATH}/assets/sounds/custom/${MODULE_ID}/shared/music/alert.wav`;
}
