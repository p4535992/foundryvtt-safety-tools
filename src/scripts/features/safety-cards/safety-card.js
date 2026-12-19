/**
 * Model one safety card, its scene control state and its window.
 * @module
 */

/** @import { SafetyCardOptions, SafetyCardUpdate } from "../../types.js" */

import { MODULE_ID } from "../../constants.js";
import { logger, reportError } from "../../logger.js";
import { moduleSocket } from "../../socket/module-socket.js";
import { CARD_ICON_CLASSES } from "./card-icons.js";
import { cardSoundSettingKey } from "./card-setting-keys.js";
import { SafetyCardViewOptions } from "./card-view-options.js";

/**
 * Hold the display state of one safety card and broadcast it to the table.
 */
export class SafetyCard {
  /** Card name from the shared card list. @type {string} */
  name;
  /** Localized card name shown as the window title. @type {string} */
  label;
  /** Localized card description shown in the window body. @type {string} */
  description;
  /** Display mode read from the world settings. @type {string} */
  viewOption;
  /** Whether only a GM may display the card. @type {boolean} */
  gmOnly;
  /** Icon class rendered by the scene control button. @type {string} */
  icon = "";
  /** Whether the scene control button is shown. @type {boolean} */
  visible = true;
  /** Card window created on first display. @type {import("./safety-card-window.js").SafetyCardWindow | null} */
  #window = null;

  /**
   * Create a card from its localized labels and saved settings.
   * @param {SafetyCardOptions} options
   */
  constructor({ name, label, description, viewOption, gmOnly }) {
    this.name = name;
    this.label = label;
    this.description = description;
    this.viewOption = viewOption;
    this.gmOnly = gmOnly;
    this.#applyViewOption();
  }

  /**
   * Broadcast this card to every active client.
   * @returns {Promise<void>}
   */
  async trigger() {
    try {
      await moduleSocket.executeForEveryone("showCard", { card: this.name });
    } catch (error) {
      reportError(`Showing the ${this.name} card`, error);
    }
  }

  /**
   * Show this card on the local client when its settings allow it.
   * @returns {Promise<boolean>} Whether the card was displayed.
   */
  async show() {
    if (this.viewOption === SafetyCardViewOptions.Disabled) return false;
    if (this.gmOnly && !game.user?.isGM) return false;
    logger.debug(`Showing the ${this.name} card.`);
    this.#playSound();
    const application = await this.#getWindow();
    await application.render({ force: true });
    return true;
  }

  /**
   * Apply changed world settings to this card.
   * @param {SafetyCardUpdate} update
   * @returns {void}
   */
  update({ viewOption, gmOnly }) {
    this.viewOption = viewOption;
    this.gmOnly = gmOnly;
    this.#applyViewOption();
    if (this.gmOnly && !game.user?.isGM) void this.close();
    else if (this.#window) void this.#window.render({ force: false });
  }

  /**
   * Close the card window on this client.
   * @returns {Promise<void>}
   */
  async close() {
    await this.#window?.close();
  }

  /**
   * Update the icon and visibility for the current display mode.
   * @returns {void}
   */
  #applyViewOption() {
    const icons = CARD_ICON_CLASSES[this.name];
    if (this.viewOption === SafetyCardViewOptions.Disabled) {
      this.visible = false;
      this.icon = "";
      void this.close();
      return;
    }
    this.visible = true;
    this.icon = icons?.[this.viewOption] ?? icons?.[SafetyCardViewOptions.ShowAsIcon] ?? "";
  }

  /**
   * Play the configured sound for this card, if any.
   * @returns {void}
   */
  #playSound() {
    const sound = game.settings.get(MODULE_ID, cardSoundSettingKey(this.name));
    if (!sound) return;
    logger.debug(`Playing the ${this.name} card sound.`);
    void Promise.resolve()
      .then(() => foundry.audio.AudioHelper.play({ src: sound, loop: false, autoplay: true }))
      .catch((error) => {
        logger.warn(`Could not play the ${this.name} card sound.`, error);
      });
  }

  /**
   * Create the card window on first use.
   * @returns {Promise<import("./safety-card-window.js").SafetyCardWindow>}
   */
  async #getWindow() {
    if (!this.#window) {
      const { SafetyCardWindow } = await import("./safety-card-window.js");
      this.#window = new SafetyCardWindow(this);
    }
    return this.#window;
  }
}
