import { Vector2D } from "../../utils/math/Point2D";
import type { Rect2D } from "../../utils/math/Operations";
import { ReactiveElementSize } from "./Utils";
export declare function boundingBoxAnchorRef(anchor: HTMLElement, options?: {
    root?: HTMLElement;
    observeResize?: boolean;
    observeMutations?: boolean;
}): (() => void) | (any[] & {
    position: Vector2D;
    size: Vector2D;
    rect: Rect2D;
    center: Vector2D;
    area: any;
    elementSize: ReactiveElementSize;
    containsPoint: (point: Vector2D) => any;
    intersects: (otherRect: Rect2D) => any;
    clampPoint: (point: Vector2D) => Vector2D;
    distanceToPoint: (point: Vector2D) => any;
    bindPosition: (element: HTMLElement) => () => void;
    bindSize: (element: HTMLElement) => () => void;
    bindCenter: (element: HTMLElement) => () => void;
    destroy: () => void;
});
export declare const bindWithRect: (anchor: HTMLElement, area: any | null, options?: {
    root?: HTMLElement;
    observeResize?: boolean;
    observeMutations?: boolean;
    placement?: "fill" | "bottom" | "top" | "left" | "right" | "center";
}) => any;
export declare const bindScrollbarPosition: (scrollbar: HTMLElement, anchorBox: any[] | any, axis: "horizontal" | "vertical", options?: {
    useIntersection?: boolean;
    zIndexShift?: number;
}) => any;
//# sourceMappingURL=BBoxAnchor.d.ts.map