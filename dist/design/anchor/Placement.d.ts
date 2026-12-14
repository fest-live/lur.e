/**
 * Shared overlay placement in the same client-coordinate space as DOM rects.
 * DOM application and CSS Anchor lifecycle intentionally live separately so
 * the candidate math is testable without a browser.
 */
export type Placement = "bottom-start" | "bottom-end" | "top-start" | "top-end" | "right-start" | "right-end" | "left-start" | "left-end";
export type PlacementRect = {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
};
export type PlacementViewport = PlacementRect;
export type PlacementOrigin = {
    type: "point";
    x: number;
    y: number;
} | {
    type: "element";
    rect: PlacementRect;
};
export type PlacementOverlay = {
    width: number;
    height: number;
};
export type PlacementResult = {
    left: number;
    top: number;
    placement: Placement;
    clamped: boolean;
};
export type ResolvePlacementOptions = {
    origin: PlacementOrigin;
    overlay: PlacementOverlay;
    viewport: PlacementViewport;
    placement?: Placement;
    fallbacks?: Placement[];
    gap?: number;
    margin?: number;
};
/**
 * Choose the first candidate that fits, otherwise clamp the least-overflowing
 * candidate. The result is stable for both CSS Anchor fallbacks and JS layout.
 */
export declare const resolvePlacement: ({ origin, overlay, viewport, placement, fallbacks, gap, margin, }: ResolvePlacementOptions) => PlacementResult;
export type OverlayPlacementOrigin = {
    type: "point";
    x: number;
    y: number;
} | {
    type: "element";
    element: HTMLElement;
};
export type OverlayPlacementStrategy = "auto" | "css-anchor" | "js";
export type PlaceOverlayOptions = {
    origin: OverlayPlacementOrigin;
    placement?: Placement;
    fallbacks?: Placement[];
    gap?: number;
    margin?: number;
    viewport?: PlacementViewport;
    strategy?: OverlayPlacementStrategy;
};
export type PlacementHandle = {
    strategy: Exclude<OverlayPlacementStrategy, "auto">;
    update: () => PlacementResult | null;
    dispose: () => void;
};
/**
 * Position an overlay at a point or element. Element origins use native CSS
 * Anchor Positioning when available; all other cases share the pure JS solver.
 */
export declare const placeOverlay: (overlay: HTMLElement, { origin, placement, fallbacks, gap, margin, viewport, strategy, }: PlaceOverlayOptions) => PlacementHandle;
//# sourceMappingURL=Placement.d.ts.map