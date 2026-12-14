export type LayerRole = "underlying" | "overlaying";
export type StackMode = "shift" | "order-equal";
export type LayerPlacement = "fill" | "bottom" | "top" | "left" | "right" | "center" | "scrollbar-x" | "scrollbar-y";
/** anchor = CSS anchor to main; contain = absolute inset:0 in parent (better for overlay chrome hosts). */
export type LayerPositioning = "anchor" | "contain";
export interface AppendAsLayerOptions {
    role: LayerRole;
    stackMode?: StackMode;
    /** Default −1 underlying / +1 overlaying; ignored when stackMode is order-equal. */
    zIndexShift?: number;
    placement?: LayerPlacement;
    /** Default "anchor". Use "contain" for overlay hosts that nest absolute chrome (scrollbars). */
    positioning?: LayerPositioning;
    inset?: number;
    size?: string;
    useIntersection?: boolean;
    root?: HTMLElement | Window;
    transformOrigin?: string;
}
//# sourceMappingURL=types.d.ts.map