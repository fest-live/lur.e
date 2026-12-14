import type { AnimationOptions } from "@fest-lib/style-lib";
export type ExitLayerOptions = {
    /** Container for exiting ghosts. Default: a lazily created fixed body-level host. */
    host?: HTMLElement | null;
    /** z-index of the default host. */
    zIndex?: number;
};
type ExitLayerDefaults = {
    enabled: boolean;
    host: HTMLElement | null;
    zIndex: number;
};
/**
 * Toggle the exit-layer mechanism globally (apps call this once at boot);
 * per-call `lifecycle.exitLayer` overrides the global default.
 */
export declare const setExitLayerDefaults: (patch: Partial<ExitLayerDefaults>) => void;
export declare const isExitLayerEnabled: (setting?: boolean | ExitLayerOptions | null) => boolean;
/**
 * INVARIANT: the default host is a zero-size fixed element with visible
 * overflow — fixed-position children keep pinning to the viewport, and the
 * max z-index keeps them above app layers without touching shell hosts
 * (their transform/overflow could break viewport pinning).
 */
export declare const ensureExitHost: (options?: ExitLayerOptions) => HTMLElement | null;
export declare const isExitVisibilityHidden: (el: Element) => boolean;
export type ExitLayerResult = "removed" | "kept";
/**
 * Play the disappear animation for `el` inside the exit-layer host.
 * Returns "kept" when the node turned out to be moved (re-parented) between
 * the remove call and the decision frame — the caller must then treat the
 * node as alive (no removal, no u2-removed).
 */
export declare const runExitLayer: (el: HTMLElement, originParent: Node | null, animation: AnimationOptions | null | undefined, options?: ExitLayerOptions) => Promise<ExitLayerResult>;
export {};
//# sourceMappingURL=ExitLayer.d.ts.map