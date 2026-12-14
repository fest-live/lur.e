/**
 * Visual code overlay locked to a text host (code / textarea / contenteditable).
 *
 * FIND:code-overlay
 * TAG:code-highlight
 * WHY: highlight.js must not wrap the selectable source; the overlay is paint-only
 * (`pointer-events: none`). Selection stays on the host; CSS Custom Highlight
 * mirrors it onto the overlay when `CSS.highlights` exists.
 */
export declare const CODE_SELECTION_HIGHLIGHT = "code-selection";
export type CodeOverlayHandle = {
    overlay: HTMLElement;
    paint: HTMLElement;
    updateMetrics: () => void;
    syncScroll: () => void;
    disconnect: () => void;
};
export type CodeOverlayOptions = {
    paint?: HTMLElement;
    scroller?: HTMLElement | null;
};
/** Copy used glyph metrics from `pre > code` (or the text host) onto the overlay. */
export declare const copyCodeMetrics: (source: HTMLElement, target: HTMLElement, box?: boolean) => void;
/**
 * Place `overlay` over `host` with matching box + font metrics.
 * INVARIANT: overlay never captures pointer or selection.
 */
export declare const attachCodeOverlay: (host: HTMLElement, overlay: HTMLElement, options?: CodeOverlayOptions) => CodeOverlayHandle;
//# sourceMappingURL=CodeOverlay.d.ts.map