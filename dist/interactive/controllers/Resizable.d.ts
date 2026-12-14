export declare class ResizeHandler {
    #private;
    constructor(holder: any, options?: any);
    limitResize(real: any, virtual: any, holder: any, container: any): any;
    resizable(options: any): {
        draggable: any;
        dispose: () => void;
        process: (ev: any, el: any) => Promise<unknown>;
    } | undefined;
}
export default ResizeHandler;
//# sourceMappingURL=Resizable.d.ts.map