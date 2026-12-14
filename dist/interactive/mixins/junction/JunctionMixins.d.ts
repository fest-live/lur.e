/**
 * Junction-based DOM mixins: selection (A/B), drag, resize.
 */
import { DOMMixin } from "@fest-lib/dom";
declare const mixinDisposers: any;
export { mixinDisposers };
export declare class JunctionSelectMixin extends DOMMixin {
    constructor();
    connect(wEl: WeakRef<HTMLElement>): this;
    disconnect(wEl: WeakRef<HTMLElement>): this;
}
export declare class JunctionDragMixin extends DOMMixin {
    constructor();
    connect(wEl: WeakRef<HTMLElement>): this;
    disconnect(wEl: WeakRef<HTMLElement>): this;
}
export declare class JunctionResizeMixin extends DOMMixin {
    constructor();
    connect(wEl: WeakRef<HTMLElement>): this;
    disconnect(wEl: WeakRef<HTMLElement>): this;
}
//# sourceMappingURL=JunctionMixins.d.ts.map