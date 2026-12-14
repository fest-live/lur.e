import type { Rect2D } from "../../utils/math/Operations";
import { Vector2D } from "../../utils/math";
interface DragHandlerOptions {
    handler?: HTMLElement;
    constraints?: {
        bounds?: Rect2D;
        centerOffset?: Vector2D;
        snapToGrid?: {
            size: Vector2D;
            offset: Vector2D;
        };
    };
}
export declare class DragHandler {
    #private;
    constructor(holder: any, options: DragHandlerOptions);
    draggable(options: DragHandlerOptions): {
        draggable: any;
        dispose: () => void;
        process: (ev: any, el: any) => Promise<unknown>;
    } | undefined;
}
export default DragHandler;
//# sourceMappingURL=Draggable.d.ts.map