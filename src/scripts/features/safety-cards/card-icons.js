/**
 * Map every safety card to the classes used by the scene control buttons.
 * @module
 */

import { SafetyCardName } from "./card-names.js";
import { SafetyCardViewOptions } from "./card-view-options.js";

/** CSS classes that render each card as an icon or as text. */
export const CARD_ICON_CLASSES = Object.freeze({
  [SafetyCardName.X]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-hand-paper",
    [SafetyCardViewOptions.ShowAsText]: "x-card",
  }),
  [SafetyCardName.O]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-thumbs-up",
    [SafetyCardViewOptions.ShowAsText]: "o-card",
  }),
  [SafetyCardName.N]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-exclamation-triangle",
    [SafetyCardViewOptions.ShowAsText]: "n-card",
  }),
  [SafetyCardName.Pause]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-pause",
    [SafetyCardViewOptions.ShowAsText]: "pause-card",
  }),
  [SafetyCardName.Resume]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-play",
    [SafetyCardViewOptions.ShowAsText]: "resume-card",
  }),
  [SafetyCardName.FastForward]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-forward",
    [SafetyCardViewOptions.ShowAsText]: "fast-forward-card",
  }),
  [SafetyCardName.Rewind]: Object.freeze({
    [SafetyCardViewOptions.ShowAsIcon]: "fas fa-backward",
    [SafetyCardViewOptions.ShowAsText]: "rewind-card",
  }),
});
