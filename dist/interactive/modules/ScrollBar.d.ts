import { EnhancedScrollTimeline } from "../../design/anchor/CSSTimeline";
import { ScrollbarThemeManager, type ScrollbarTheme } from "../../design/color/ScrollbarTheme";
import { ReactiveTransform } from "../../design/anchor/Utils";
import { ScrollbarGestureHandler } from "../controllers/EnhancedGestures";
export interface ScrollBarStatus {
    pointerId: number;
    scroll: number;
    delta: number;
    point: number;
}
/** anchored = CSS/overlay sibling (default); spatial = JS bbox edge placement */
export type ScrollBarLayout = "anchored" | "spatial";
export interface ScrollBarInit {
    holder: HTMLElement;
    scrollbar: HTMLDivElement;
    content: HTMLDivElement;
    inputChange?: any;
    /** Default "anchored" — do not rewrite left/top from content bbox (breaks overlay siblings). */
    layout?: ScrollBarLayout;
    /** When false, keep scrollbar fully visible (skip auto-hide fade). */
    autoHide?: boolean;
}
export declare const effectProperty: {
    fill: string;
    delay: number;
    easing: string;
    rangeStart: string;
    rangeEnd: string;
    duration: number;
};
export declare const makeInteractive: (holder: any, content: any, scrollbar: any, axis?: number, status?: any, inputChange?: any | null, draggingState?: any) => void;
export declare class ScrollBar {
    scrollbar: HTMLDivElement;
    content: HTMLDivElement;
    status: ScrollBarStatus;
    holder: HTMLElement;
    inputChange: any;
    layout: ScrollBarLayout;
    private preferAutoHide;
    private axis;
    private _thumbSyncCleanup?;
    spatialAnchor?: any[];
    pointerAnchor?: any[];
    private _spatialAnchorCleanup?;
    private _pointerAnchorCleanup?;
    enhancedTimeline?: EnhancedScrollTimeline;
    isVisible: any;
    isDragging: any;
    thumbPosition: import("@fest-lib/lure").Vector2D;
    thumbSize: import("@fest-lib/lure").Vector2D;
    containerSize: import("@fest-lib/lure").Vector2D;
    thumbTransform: ReactiveTransform;
    scrollbarOpacity: any;
    responsiveConfig?: any;
    private _unsubscribeAutoHide?;
    private _unsubscribeAccessibility?;
    gestureHandler?: ScrollbarGestureHandler;
    themeManager?: ScrollbarThemeManager;
    constructor({ holder, scrollbar, content, inputChange, layout, autoHide }: ScrollBarInit, axis?: number);
    /**
     * Size + offset the thumb from real scrollWidth/clientWidth (or height).
     * Also writes --percent-* so CSS consumers stay in sync.
     */
    private bindThumbMetrics;
    private initializeSpatialAwareness;
    private initializeResponsiveBehavior;
    private updateScrollbarThickness;
    private initializeGestureHandling;
    private updateSpatialPosition;
    private setupAutoHideBehavior;
    private setupAccessibility;
    private initializeTheming;
    setTheme(theme: ScrollbarTheme | keyof typeof import("../../design/color/ScrollbarTheme").scrollbarThemes): this;
    updateTheme(updates: Partial<ScrollbarTheme>): this;
    getTheme(): ScrollbarTheme | undefined;
    scrollTo(progress: number, smooth?: boolean): void;
    scrollBy(delta: number, smooth?: boolean): void;
    getScrollInfo(): {
        scrollSize: any;
        clientSize: any;
        scrollPos: any;
        maxScroll: number;
        progress: number;
    } | undefined;
    destroy(): void;
}
//# sourceMappingURL=ScrollBar.d.ts.map