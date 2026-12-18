/**
 * Install wrappers, initialize client diagnostics and register the safety cards layer.
 * @module
 */

import { registerSafetyCardsLayer } from "../features/safety-cards/safety-cards.js";
import { initializeSettings } from "../settings.js";
import { registerConfiguredWrappers } from "../wrappers.js";

/**
 * Register configured wrappers, initialize client diagnostics and the safety cards layer.
 * @returns {void}
 */
export function onSetup() {
  initializeSettings();
  registerConfiguredWrappers();
  registerSafetyCardsLayer();
}
