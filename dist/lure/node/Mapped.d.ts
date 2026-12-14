import { $mapped } from "../core/Binding";
import type { AnimationOptions } from "@fest-lib/style-lib";
import type { ExitLayerOptions } from "../context/ExitLayer";
interface MappedOptions {
    uniquePrimitives?: boolean;
    removeNotExistsWhenHasPrimitives?: boolean;
    boundParent?: Node | null;
    preMap?: boolean;
    appear?: AnimationOptions | null;
    disappear?: AnimationOptions | null;
    exitLayer?: boolean | ExitLayerOptions | null;
}
declare class Mp {
    #private;
    makeUpdater(basisParent?: Node | null): void;
    get boundParent(): Node | null;
    set boundParent(value: Node | null);
    constructor(observable: any, mapCb?: any, options?: Node | null | MappedOptions);
    get [$mapped](): boolean;
    elementForPotentialParent(requestor: any): HTMLElement | DocumentFragment | Text | null | undefined;
    get children(): any;
    get self(): HTMLElement | DocumentFragment | Text | null;
    get element(): HTMLElement | DocumentFragment | Text | null;
    get mapper(): (...args: any[]) => any;
    _onUpdate(newEl: any, idx: any, oldEl: any, op?: string | null): void;
    [Symbol.dispose](): void;
    [Symbol.iterator](): Generator<any, void, unknown>;
}
export declare const M: (observable: any, mapCb?: any, boundParent?: Node | null | MappedOptions) => Mp;
export default M;
//# sourceMappingURL=Mapped.d.ts.map