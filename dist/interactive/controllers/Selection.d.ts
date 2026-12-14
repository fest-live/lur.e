import type { Rect2D } from "../../utils/math/Operations";
import { Vector2D } from "../../utils/math";
export interface SelectionOptions {
    target?: HTMLElement;
    minSize?: Vector2D;
    maxSize?: Vector2D;
    aspectRatio?: number;
    snapToGrid?: {
        size: Vector2D;
        offset: Vector2D;
    };
    bounds?: Rect2D;
    style?: {
        border?: string;
        background?: string;
        borderRadius?: string;
        zIndex?: number;
    };
    showHandles?: boolean;
    onSelect?: (rect: Rect2D) => void;
    onChange?: (rect: Rect2D) => void;
    onCancel?: () => void;
}
/**
 * Selection controller for creating snipping rectangles on screen/canvas
 * Supports drag-to-create, resize, constraints, and grid snapping
 */
export declare class SelectionController {
    private target;
    private options;
    private selectionRect?;
    private overlayElement?;
    private isActive;
    private startPoint?;
    private currentPoint?;
    private dragStart?;
    private resizeHandle?;
    constructor(options?: SelectionOptions);
    /**
     * Start selection mode - attaches event listeners
     */
    start(): void;
    /**
     * Stop selection mode - removes event listeners and overlay
     */
    stop(): void;
    /**
     * Get current selection rectangle
     */
    getSelection(): Rect2D | null;
    /**
     * Set selection programmatically
     */
    setSelection(rect: Rect2D): void;
    /**
     * Clear current selection
     */
    clearSelection(): void;
    private createOverlay;
    private createResizeHandles;
    private positionHandle;
    private getCursorForHandle;
    private attachEvents;
    private detachEvents;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private handleKeyDown;
    private startSelection;
    private updateSelection;
    private endSelection;
    private startDrag;
    private updateDrag;
    private endDrag;
    private startResize;
    private updateResize;
    private resizeFromHandle;
    private endResize;
    private applyConstraints;
    private updateOverlay;
    private removeOverlay;
    private getHandleAtPoint;
    /**
     * Get selection as image data (for canvas/screen capture)
     */
    getSelectionImage(): Promise<ImageData | null>;
    /**
     * Destroy the selection controller
     */
    destroy(): void;
}
export default SelectionController;
//# sourceMappingURL=Selection.d.ts.map