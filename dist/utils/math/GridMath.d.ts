import { numberRef } from "@fest-lib/object";
import { Vector2D } from "./index";
import type { Rect2D } from "./Operations";
/**
 * Grid coordinate system with row/column addressing
 */
export interface GridCoord {
    row: ReturnType<typeof numberRef>;
    col: ReturnType<typeof numberRef>;
}
/**
 * Grid cell definition with position and span
 */
export interface GridCell extends GridCoord {
    rowSpan: ReturnType<typeof numberRef>;
    colSpan: ReturnType<typeof numberRef>;
}
/**
 * Grid layout configuration
 */
export interface GridConfig {
    rows: ReturnType<typeof numberRef>;
    cols: ReturnType<typeof numberRef>;
    cellWidth: ReturnType<typeof numberRef>;
    cellHeight: ReturnType<typeof numberRef>;
    gap: ReturnType<typeof numberRef>;
    padding: Vector2D;
}
/**
 * Grid coordinate utilities
 */
export declare class GridCoordUtils {
    static create(row?: number, col?: number): GridCoord;
    static toPixel(coord: GridCoord, config: GridConfig): Vector2D;
    static fromPixel(pixel: Vector2D, config: GridConfig): GridCoord;
    static snapToGrid(pixel: Vector2D, config: GridConfig): Vector2D;
    static snapToCellCenter(pixel: Vector2D, config: GridConfig): Vector2D;
    static adjacent(coord: GridCoord, direction: 'up' | 'down' | 'left' | 'right'): GridCoord;
    static isValid(coord: GridCoord, config: GridConfig): ReturnType<typeof numberRef>;
    static manhattanDistance(a: GridCoord, b: GridCoord): ReturnType<typeof numberRef>;
    static euclideanDistance(a: GridCoord, b: GridCoord): ReturnType<typeof numberRef>;
}
/**
 * Grid cell utilities with span support
 */
export declare class GridCellUtils {
    static create(row?: number, col?: number, rowSpan?: number, colSpan?: number): GridCell;
    static toRect(cell: GridCell, config: GridConfig): Rect2D;
    static getCenter(cell: GridCell, config: GridConfig): Vector2D;
    static overlaps(a: GridCell, b: GridCell): ReturnType<typeof numberRef>;
    static getOccupiedCells(cell: GridCell): GridCoord[];
}
/**
 * Grid layout algorithms
 */
export declare class GridLayoutUtils {
    static fitCells(cells: GridCell[], config: GridConfig): GridCell[];
    static canPlaceCell(cell: GridCell, occupied: Set<string>, config: GridConfig): boolean;
    static markOccupied(cell: GridCell, occupied: Set<string>): void;
    static calculateOptimalSize(cells: GridCell[]): {
        rows: number;
        cols: number;
    };
    static redistributeCells(cells: GridCell[], config: GridConfig, algorithm?: 'row-major' | 'column-major' | 'diagonal'): GridCell[];
}
/**
 * Grid animation and transition utilities
 */
export declare class GridAnimationUtils {
    static animateCellMovement(cell: GridCell, targetCoord: GridCoord, config: GridConfig, duration?: number): Promise<void>;
    static animateCellResize(cell: GridCell, targetRowSpan: number, targetColSpan: number, duration?: number): Promise<void>;
    static createAnimationChain(cell: GridCell, config: GridConfig): {
        moveTo: (targetCoord: GridCoord, duration?: number) => Promise<void>;
        resizeTo: (rowSpan: number, colSpan: number, duration?: number) => Promise<void>;
        then: (callback: () => void) => any;
    };
}
/**
 * Grid collision and interaction utilities
 */
export declare class GridInteractionUtils {
    static getCellAtPixel(pixel: Vector2D, config: GridConfig): GridCoord;
    static getCellsInRect(rect: Rect2D, config: GridConfig): GridCoord[];
    static wouldOverlap(cell: GridCell, newCoord: GridCoord, existingCells: GridCell[]): boolean;
    static findValidPositions(cell: GridCell, config: GridConfig, existingCells: GridCell[]): GridCoord[];
    static calculateDragPreview(cell: GridCell, dragPosition: Vector2D, config: GridConfig, existingCells: GridCell[]): GridCoord;
}
export declare const clampCell: (cellPos: Vector2D | [number, number], layout: [number, number]) => Vector2D;
export declare const floorCell: (cellPos: Vector2D | [number, number], N?: number) => Vector2D;
export declare const ceilCell: (cellPos: Vector2D | [number, number], N?: number) => Vector2D;
export declare const roundCell: (cellPos: Vector2D | [number, number], N?: number) => Vector2D;
export declare const snapToGridCell: (cellPos: Vector2D | [number, number], layout: [number, number]) => Vector2D;
export declare const getCellDistance: (cellA: Vector2D | [number, number], cellB: Vector2D | [number, number]) => number;
export declare const getAdjacentCells: (cellPos: Vector2D | [number, number], layout: [number, number]) => Vector2D[];
export declare const getCellsInRange: (centerCell: Vector2D | [number, number], radius: number, layout: [number, number]) => Vector2D[];
export declare const findPathBetweenCells: (startCell: Vector2D | [number, number], endCell: Vector2D | [number, number], layout: [number, number], obstacles?: (Vector2D | [number, number])[]) => Vector2D[];
export declare const checkCellCollision: (cellA: Vector2D | [number, number], cellB: Vector2D | [number, number], cellSizeA?: [number, number], cellSizeB?: [number, number]) => boolean;
export declare const optimizeCellLayout: (cells: Array<{
    pos: Vector2D | [number, number];
    size: [number, number];
}>, layout: [number, number]) => Array<{
    pos: Vector2D;
    size: [number, number];
}>;
//# sourceMappingURL=GridMath.d.ts.map