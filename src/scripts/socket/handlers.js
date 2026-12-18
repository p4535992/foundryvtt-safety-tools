/**
 * Register built-in native and positional query actions.
 * @module
 */

/** @import { ModuleStatus, QueryUser } from "../types.js" */

import { moduleApi } from "../api.js";
import { showSafetyCard } from "../features/safety-cards/safety-cards.js";
import { moduleSocket } from "./module-socket.js";

/**
 * Read diagnostics for the client receiving this query.
 * @returns {ModuleStatus}
 */
function getStatus() {
  return moduleApi.getStatus();
}

/**
 * Allow active callers to read module status and display safety cards.
 * @param {QueryUser} user
 * @returns {boolean}
 */
function allowActiveUser(user) {
  return user.active;
}

/**
 * Display one safety card on the receiving client.
 * @param {{card?: unknown}} payload
 * @returns {Promise<{card: string | null, shown: boolean}>}
 */
async function showCard(payload) {
  const card = typeof payload?.card === "string" ? payload.card : null;
  const shown = card ? await showSafetyCard(card) : false;
  return { card, shown };
}

/**
 * Register native and positional actions on this client during init.
 * @returns {void}
 */
export function registerSocketHandlers() {
  moduleSocket.register("getStatus", getStatus, { authorize: allowActiveUser });
  moduleSocket.compat.register("getStatus", getStatus, { authorize: allowActiveUser });
  moduleSocket.register("showCard", showCard, { authorize: allowActiveUser });
  moduleSocket.compat.register("showCard", (cardName) => showCard({ card: cardName }), {
    authorize: allowActiveUser,
  });
}
