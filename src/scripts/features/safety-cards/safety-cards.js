/**
 * Build the safety card registry and wire it to the scene controls.
 * @module
 */

/** @import { SafetyCardUpdate } from "../../types.js" */

import { MODULE_ID, translationKey } from "../../constants.js";
import { logger } from "../../logger.js";
import { SAFETY_CARD_NAMES } from "./card-names.js";
import { CARD_SETTING_KEYS, cardTypeSettingKey } from "./card-setting-keys.js";
import { createSafetyToolsLayer } from "./safety-tools-layer.js";
import { SafetyCard } from "./safety-card.js";
import { SafetyCardViewOptions } from "./card-view-options.js";

/** Position of the safety cards control group after Foundry's core groups. */
const CONTROL_ORDER = 9;

/** Card instances created on first use. @type {Map<string, SafetyCard> | null} */
let registry = null;

/**
 * Read the world setting that restricts cards to the GM.
 * @returns {boolean}
 */
function readGmOnly() {
  return Boolean(game.settings.get(MODULE_ID, CARD_SETTING_KEYS.gmOnly));
}

/**
 * Read one card's display mode, falling back to the icon mode.
 * @param {string} cardName
 * @returns {string}
 */
function readViewOption(cardName) {
  const value = game.settings.get(MODULE_ID, cardTypeSettingKey(cardName));
  return Object.values(SafetyCardViewOptions).includes(value) ? value : SafetyCardViewOptions.ShowAsIcon;
}

/**
 * Create the card registry on first use.
 * @returns {Map<string, SafetyCard>}
 */
export function getSafetyCards() {
  registry ??= new Map(
    SAFETY_CARD_NAMES.map((name) => [
      name,
      new SafetyCard({
        name,
        label: game.i18n.localize(translationKey(`Cards.${name}.Name`)),
        description: game.i18n.localize(translationKey(`Cards.${name}.Description`)),
        viewOption: readViewOption(name),
        gmOnly: readGmOnly(),
      }),
    ]),
  );
  return registry;
}

/**
 * Show one card on this client.
 * @param {string} cardName
 * @returns {Promise<boolean>} Whether the card was displayed.
 */
export async function showSafetyCard(cardName) {
  const card = getSafetyCards().get(cardName);
  if (!card) {
    logger.warn(`Unknown safety card requested: ${cardName}`);
    return false;
  }
  return card.show();
}

/**
 * Re-read the world settings and refresh every card and the scene controls.
 * @returns {void}
 */
export function refreshSafetyCards() {
  const gmOnly = readGmOnly();
  for (const card of getSafetyCards().values()) {
    /** @type {SafetyCardUpdate} */
    const update = { viewOption: readViewOption(card.name), gmOnly };
    card.update(update);
  }
  // Foundry 14 rebuilds the control list only when a render resets it.
  ui.controls?.render({ force: true, reset: true });
}

/**
 * Build the scene control tools for the current card settings.
 * @returns {Record<string, Record<string, unknown>>}
 */
function buildTools() {
  /** @type {Record<string, Record<string, unknown>>} */
  const tools = {};
  let order = 0;
  for (const card of getSafetyCards().values()) {
    if (!card.visible) continue;
    order += 1;
    tools[card.name] = {
      name: card.name,
      order,
      title: card.description,
      icon: card.icon,
      button: true,
      onChange: () => {
        void card.trigger();
      },
    };
  }
  return tools;
}

/**
 * Add the safety cards control group to the scene controls.
 * Foundry 14 keeps a control whose tools are all disabled, while dropping the
 * active control group makes SceneControls fail to render.
 * @param {Record<string, Record<string, unknown>>} controls
 * @returns {void}
 */
function onGetSceneControlButtons(controls) {
  controls[MODULE_ID] = {
    name: MODULE_ID,
    order: CONTROL_ORDER,
    title: translationKey("Control.Title"),
    icon: "fa-solid fa-hard-hat",
    onChange: (_event, active) => {
      if (active) canvas[MODULE_ID]?.activate();
    },
    tools: buildTools(),
  };
}

/**
 * Register the scene control hook that adds the safety cards group.
 * @returns {void}
 */
export function registerSafetyCardHooks() {
  Hooks.on("getSceneControlButtons", onGetSceneControlButtons);
}

/**
 * Register the canvas layer selected by the safety cards control group.
 * @returns {void}
 */
export function registerSafetyCardsLayer() {
  CONFIG.Canvas.layers[MODULE_ID] = { group: "interface", layerClass: createSafetyToolsLayer() };
}
