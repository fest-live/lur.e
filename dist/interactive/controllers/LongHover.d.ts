export declare class LongHoverHandler {
    #private;
    constructor(holder: any, options?: any, fx?: (ev: any) => void);
    defaultHandler(ev: any, weakRef: WeakRef<HTMLElement>): boolean | undefined;
    longHover(options: any, fx?: (ev: any) => void): () => void;
    /** Release root listeners and cancel a pending hover timer. */
    dispose(): void;
}
export default LongHoverHandler;
//# sourceMappingURL=LongHover.d.ts.map