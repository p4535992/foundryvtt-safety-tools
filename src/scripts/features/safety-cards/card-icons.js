/**
 * Map every safety card to the classes used by the scene control buttons.
 * @module
 */

import { SafetyCardName } from "./card-names.js";
import { SafetyCardViewOptions } from "./card-view-options.js";

/** CSS classes that render each card as an icon or as text. */
export const CARD_ICON_CLASSES = Object.freeze({
  [SafetyCardName.X]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-hand-paper",
    [SafetyCardViewOptions.ShowAsText]: "x-card",
  }),
  [SafetyCardName.O]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-thumbs-up",
    [SafetyCardViewOptions.ShowAsText]: "o-card",
  }),
  [SafetyCardName.N]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-triangle-exclamation",
    [SafetyCardViewOptions.ShowAsText]: "n-card",
  }),
  [SafetyCardName.Pause]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-pause",
    [SafetyCardViewOptions.ShowAsText]: "pause-card",
  }),
  [SafetyCardName.Resume]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-play",
    [SafetyCardViewOptions.ShowAsText]: "resume-card",
  }),
  [SafetyCardName.FastForward]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-forward",
    [SafetyCardViewOptions.ShowAsText]: "fast-forward-card",
  }),
  [SafetyCardName.Rewind]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fa-solid fa-backward",
    [SafetyCardViewOptions.ShowAsText]: "rewind-card",
  }),
});
