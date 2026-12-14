export declare class LongPressHandler {
    #private;
    constructor(holder: any, options?: any, fx?: (ev: PointerEvent) => void);
    defaultHandler(ev: any, weakRef: WeakRef<HTMLElement>): boolean | undefined;
    longPress(options?: any, fx?: (ev: PointerEvent) => void): () => void;
    /** Release root listeners and any pending long-press state. */
    dispose(): void;
    private initializeActionState;
    private preventFromClicking;
    private releasePreventing;
    private onPointerDown;
    private onPointerMove;
    private resetAction;
    private onPointerUp;
    private holding;
    private hasParent;
    private isInPlace;
    private isValidTarget;
}
export default LongPressHandler;
//# sourceMappingURL=LongPress.d.ts.map