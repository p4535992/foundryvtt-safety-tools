/**
 * Register services and settings at initialization.
 * @module
 */

import { moduleApi } from "../api.js";
import { registerSafetyCardSettings } from "../features/safety-cards/card-settings.js";
import { registerSafetyCardHooks } from "../features/safety-cards/safety-cards.js";
import { HandlebarsHelpers } from "../handlebars-helpers.js";
import { registerModuleApi } from "../module-registry.js";
import { registerSettings } from "../settings.js";
import { registerSocketHandlers } from "../socket/handlers.js";

/**
 * Register the API, settings, Handlebars helpers, scene controls and query handlers.
 * @returns {void}
 */
export function onInit() {
  registerModuleApi(moduleApi);
  registerSettings();
  registerSafetyCardSettings();
  registerSafetyCardHooks();
  HandlebarsHelpers.register();
  registerSocketHandlers();
}
