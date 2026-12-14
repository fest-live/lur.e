/**
 * Junction model: two binding points (A/B) — marquee, drag deltas, resize diagonal.
 * Pairs with CSS Anchor Positioning (`anchor-name` on endpoints, `anchor()` in styles).
 */
export type JunctionPoint2D = {
    x: number;
    y: number;
};
export declare function junctionToBox(a: JunctionPoint2D, b: JunctionPoint2D): {
    left: number;
    top: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
};
export declare const JUNCTION_SELECT_EVENTS: {
    readonly start: "junction-select:start";
    readonly move: "junction-select:move";
    readonly end: "junction-select:end";
    readonly cancel: "junction-select:cancel";
};
export declare const JUNCTION_DRAG_EVENTS: {
    readonly start: "junction-drag:start";
    readonly move: "junction-drag:move";
    readonly end: "junction-drag:end";
};
export declare const JUNCTION_RESIZE_EVENTS: {
    readonly start: "junction-resize:start";
    readonly move: "junction-resize:move";
    readonly end: "junction-resize:end";
};
//# sourceMappingURL=types.d.ts.map