export declare class DecorWith {
    #private;
    constructor(addition: any);
    get(target: any, name: any): any;
    set(target: any, name: any, val: any): boolean;
    ownKeys(target: any): (string | symbol)[];
    getOwnPropertyDescriptor(target: any, name: any): TypedPropertyDescriptor<any> | undefined;
    getPrototypeOf(target: any): object | null;
    setPrototypeOf(target: any, proto: any): boolean;
    isExtensible(target: any): boolean;
    preventExtensions(target: any): boolean;
    defineProperty(target: any, name: any, desc: any): boolean;
    deleteProperty(target: any, name: any): boolean;
}
export declare const elementPointerMap: WeakMap<any, any>;
export declare const agWrapEvent: (cb: any) => (ev: any) => any;
export declare const clickPrevention: (element: any, pointerId?: number) => void;
export declare const draggingPointerMap: WeakMap<any, any>;
export declare const grabForDrag: (em: any, ex?: PointerEvent | any, { shifting, result }?: {
    shifting?: number[] | undefined;
    result?: {
        value: number;
    }[] | undefined;
}) => Promise<unknown>;
export declare const bindDraggable: (elementOrEventListener: any, onEnd?: any, draggable?: any | null, shifting?: any) => {
    draggable: any;
    dispose: () => void;
    process: (ev: any, el: any) => Promise<unknown>;
} | undefined;
//# sourceMappingURL=PointerAPI.d.ts.map