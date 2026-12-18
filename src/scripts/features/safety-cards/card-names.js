/**
 * Enumerate the safety cards offered by the module.
 * @module
 */

/** Names of the safety cards available from the scene controls. */
export const SafetyCardName = Object.freeze({
  X: "X",
  O: "O",
  N: "N",
  Pause: "Pause",
  Resume: "Resume",
  FastForward: "FastForward",
  Rewind: "Rewind",
});

/** Card names in the order used for settings and scene tools. */
export const SAFETY_CARD_NAMES = Object.freeze(Object.values(SafetyCardName));
