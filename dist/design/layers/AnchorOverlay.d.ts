import type { AppendAsLayerOptions, LayerPlacement, StackMode } from "./types";
export declare const getParentOrShadowRoot: (element: HTMLElement) => HTMLElement | ShadowRoot | undefined;
export declare const observeDisconnect: (element: Element, handleMutation: any) => any;
export declare const observeConnect: (element: Element, handleMutation: any) => any;
/**
 * Insert `layer` as a sibling of `anchor` (before = underlying, after = overlaying),
 * bind CSS anchor placement, and apply hybrid stacking.
 */
export declare const appendAsLayer: (anchor: HTMLElement | null, layer?: HTMLElement | null, self?: HTMLElement | null, options?: AppendAsLayerOptions) => HTMLElement | undefined;
export declare const appendAsUnderlying: (main: HTMLElement | null, layer?: HTMLElement | null, options?: Omit<AppendAsLayerOptions, "role"> | HTMLElement | null, maybeOptions?: Omit<AppendAsLayerOptions, "role">) => HTMLElement | undefined;
/** COMPAT: existing callers pass (anchor, overlay?, self?, options?). */
export declare const appendAsOverlay: (anchor: HTMLElement | null, overlay?: HTMLElement | null, self?: HTMLElement | null, options?: Omit<AppendAsLayerOptions, "role"> & {
    root?: HTMLElement;
    placement?: LayerPlacement;
    zIndexShift?: number;
    inset?: number;
    size?: string;
    transformOrigin?: string;
    useIntersection?: boolean;
    stackMode?: StackMode;
}) => HTMLElement | undefined;
export declare const appendScrollbarOverlay: (content: HTMLElement, scrollbar: HTMLElement, axis: "horizontal" | "vertical", options?: {
    zIndexShift?: number;
    autoPosition?: boolean;
    useIntersection?: boolean;
    theme?: string;
}) => HTMLElement;
export declare const createReactiveScrollbarOverlay: (content: HTMLElement, axis?: "horizontal" | "vertical") => HTMLElement;
//# sourceMappingURL=AnchorOverlay.d.ts.map