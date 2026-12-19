/**
 * Register the world settings that configure the safety cards.
 * @module
 */

import { MODULE_ID, translationKey } from "../../constants.js";
import { SAFETY_CARD_NAMES } from "./card-names.js";
import {
  CARD_SETTING_KEYS,
  cardSoundSettingKey,
  cardTypeSettingKey,
  defaultCardSoundPath,
} from "./card-setting-keys.js";
import { SafetyCardViewOptions } from "./card-view-options.js";
import { refreshSafetyCards } from "./safety-cards.js";

/**
 * Register the GM-only switch and the per-card display and sound settings.
 * @returns {void}
 */
export function registerSafetyCardSettings() {
  game.settings.register(MODULE_ID, CARD_SETTING_KEYS.gmOnly, {
    name: translationKey("Settings.GMOnly.Name"),
    hint: translationKey("Settings.GMOnly.Hint"),
    scope: "world",
    config: true,
    type: Boolean,
    default: false,
    onChange: () => refreshSafetyCards(),
  });

  for (const cardName of SAFETY_CARD_NAMES) {
    const typeKey = cardTypeSettingKey(cardName);
    game.settings.register(MODULE_ID, typeKey, {
      name: translationKey(`Settings.${typeKey}.Name`),
      hint: translationKey(`Settings.${typeKey}.Hint`),
      scope: "world",
      config: true,
      type: String,
      choices: {
        [SafetyCardViewOptions.Disabled]: translationKey("SettingsValue.Disabled"),
        [SafetyCardViewOptions.ShowAsText]: translationKey("SettingsValue.ShowAsText"),
        [SafetyCardViewOptions.ShowAsIcon]: translationKey("SettingsValue.ShowAsIcon"),
      },
      default: SafetyCardViewOptions.ShowAsIcon,
      onChange: () => refreshSafetyCards(),
    });
    game.settings.register(MODULE_ID, cardSoundSettingKey(cardName), {
      name: translationKey(`Settings.${typeKey}.Sound.Name`),
      hint: translationKey(`Settings.${typeKey}.Sound.Hint`),
      scope: "world",
      config: true,
      type: String,
      filePicker: "audio",
      default: defaultCardSoundPath(),
    });
  }
}
