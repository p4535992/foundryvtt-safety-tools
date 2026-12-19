/**
 * Provide the canvas layer selected by the safety cards control group.
 * @module
 */

/** @import { SafetyToolsLayerClass } from "../../types.js" */

import { MODULE_ID } from "../../constants.js";

/**
 * Resolve Foundry's interaction layer base class.
 * @returns {SafetyToolsLayerClass}
 */
function resolveInteractionLayer() {
  const layer = globalThis.foundry?.canvas?.layers?.InteractionLayer ?? globalThis.InteractionLayer;
  if (typeof layer !== "function") throw new Error("Foundry's InteractionLayer is unavailable.");
  return layer;
}

/**
 * Create the no-op interaction layer used by the safety cards control group.
 * @returns {SafetyToolsLayerClass}
 */
export function createSafetyToolsLayer() {
  const InteractionLayer = resolveInteractionLayer();
  return class SafetyToolsLayer extends InteractionLayer {
    /**
     * Name the control group that activating this layer selects.
     * @returns {{name: string}}
     */
    static get layerOptions() {
      return Object.assign(super.layerOptions, { name: MODULE_ID });
    }
  };
}
