/**
 * Render one safety card in a read-only window.
 * @module
 */

/** @import { SafetyCardContext } from "../../types.js" */

import { MODULE_ID, MODULE_PATH } from "../../constants.js";

const { ApplicationV2, HandlebarsApplicationMixin } = foundry.applications.api;

/**
 * Display the icon and description of one safety card.
 */
export class SafetyCardWindow extends HandlebarsApplicationMixin(ApplicationV2) {
  static DEFAULT_OPTIONS = {
    classes: [MODULE_ID, "safety-card-window"],
    tag: "section",
    position: { width: 400, height: 647 },
    window: { resizable: false },
  };

  static PARTS = {
    content: { template: `${MODULE_PATH}/templates/card.hbs` },
  };

  /** Card rendered by this window. @type {import("./safety-card.js").SafetyCard} */
  #card;

  /**
   * Create the window for one card.
   * @param {import("./safety-card.js").SafetyCard} card - Card rendered by this window.
   */
  constructor(card) {
    super({ id: `${MODULE_ID}-card-${card.name}`, window: { title: card.label } });
    this.#card = card;
  }

  /**
   * Provide the icon class and description to the card template.
   * @param {Record<string, unknown>} options
   * @returns {Promise<SafetyCardContext>}
   */
  async _prepareContext(options) {
    const context = await super._prepareContext(options);
    return { ...context, icon: this.#card.icon, description: this.#card.description };
  }
}
