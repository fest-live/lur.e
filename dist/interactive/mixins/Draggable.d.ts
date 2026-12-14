export type AnchorNameTriple = {
    /** `anchor-name` on the moving frame (default `--jx-frame`). */
    frame?: string;
    /** On the drag handle element (default `--jx-drag-handle`). */
    dragHandle?: string;
    /** On the resize grip (default `--jx-resize-handle`). */
    resizeHandle?: string;
};
export type AnchorableDragBindOptions = {
    frame: HTMLElement;
    /** Selector relative to `frame`, or the handle element. */
    dragHandle?: string | HTMLElement;
    /** Selector or element; set `null` to skip resize mixin. */
    resizeHandle?: string | HTMLElement | null;
    anchors?: AnchorNameTriple;
    minWidth?: number;
    minHeight?: number;
};
/** Apply `anchor-name` when valid dashed ident. */
export declare function applyAnchorName(el: HTMLElement | null | undefined, name: string | undefined): void;
/**
 * Declaratively enable junction drag (+ optional resize) and publish CSS anchor names.
 * Returns teardown (restores previous `data-mixin` text only; anchor-name cleanup is best-effort).
 */
export declare function bindAnchorableDragResize(opts: AnchorableDragBindOptions): () => void;
//# sourceMappingURL=Draggable.d.ts.map