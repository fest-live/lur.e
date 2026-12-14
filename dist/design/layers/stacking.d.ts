import type { AppendAsLayerOptions, LayerRole } from "./types";
export declare const defaultZIndexShift: (role: LayerRole) => number;
/**
 * Returns numeric z-index to apply, or null to leave unset
 * (order-equal when main has no explicit z-index — DOM paint order wins).
 */
export declare function resolveLayerZIndex(main: HTMLElement, options: Pick<AppendAsLayerOptions, "role" | "stackMode" | "zIndexShift">): number | null;
//# sourceMappingURL=stacking.d.ts.map