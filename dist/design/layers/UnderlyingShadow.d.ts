import type { LayerPositioning } from "./types";
export interface UnderlyingShadowOptions {
    target: HTMLElement;
    /**
     * Shape/radius source when different from `target` (e.g. `.ui-ws-item-icon` while
     * `target` is the grid `.ui-ws-item` sibling anchor).
     */
    geometrySource?: HTMLElement | null;
    shadowType?: "drop-shadow" | "blur" | "box-shadow";
    shadowColor?: string;
    shadowBlur?: number;
    shadowOffsetX?: number;
    shadowOffsetY?: number;
    spreadRadius?: number;
    opacity?: number;
    inset?: number;
    zIndexShift?: number;
    useIntersection?: boolean;
    cloneGeometry?: boolean;
    updateOnScroll?: boolean;
    updateOnResize?: boolean;
    /**
     * - `contain` — absolute inset:0 sibling in parent (relative hosts).
     * - `fixed` — viewport-fixed bbox (context menus / `position:fixed` hosts).
     * - `anchor` — CSS anchor fill of `target` (grid item siblings in speed-dial).
     */
    positioning?: LayerPositioning | "fixed";
    /** Extra class on the shadow container (e.g. hover CSS hooks). */
    className?: string;
}
export declare class UnderlyingShadow {
    private shadowContainer?;
    private shadowElement?;
    private geometryClone?;
    private target;
    private options;
    private anchorBox?;
    private cleanupFunctions;
    constructor(options: UnderlyingShadowOptions);
    private get positioningMode();
    private get geometryHost();
    private createShadowElements;
    private setupPositioning;
    private setupGeometryCloning;
    private applyShadowStyle;
    private attachToDOM;
    updateOptions(newOptions: Partial<UnderlyingShadowOptions>): void;
    setVisible(visible: boolean): void;
    getShadowElement(): HTMLElement;
    destroy(): void;
}
export declare function createUnderlyingShadow(options: UnderlyingShadowOptions): UnderlyingShadow;
export declare function createDropShadow(target: HTMLElement, options?: Partial<UnderlyingShadowOptions>): UnderlyingShadow;
export declare function createBlurShadow(target: HTMLElement, options?: Partial<UnderlyingShadowOptions>): UnderlyingShadow;
export declare function createBoxShadow(target: HTMLElement, options?: Partial<UnderlyingShadowOptions>): UnderlyingShadow;
/**
 * Shaped under-glow for glass tiles (`backdrop-filter` on main).
 * INVARIANT: `target` is the grid `.ui-ws-item` (under is a preceding sibling in the grid);
 * shape/radius clones from `geometrySource` (usually `.ui-ws-item-icon`).
 */
export declare function createShapedTileShadow(target: HTMLElement, options?: Partial<UnderlyingShadowOptions>): UnderlyingShadow;
/**
 * Under-shadow for fixed chrome panels (context menus) that may use backdrop-filter.
 */
export declare function createPanelUnderShadow(target: HTMLElement, options?: Partial<UnderlyingShadowOptions>): UnderlyingShadow;
//# sourceMappingURL=UnderlyingShadow.d.ts.map