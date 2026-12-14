export declare class EventHandler implements ProxyHandler<object> {
    private readonly target;
    private readonly currentTarget;
    private readonly selector;
    private readonly eventName;
    private readonly callback;
    constructor(target: any, currentTarget: any, selector: string | HTMLElement | null, eventName: string, callback: (event: Event) => void);
    get(_target: object, name: PropertyKey, ctx: any): any;
    set(_target: object, name: PropertyKey, value: any): boolean;
    has(_target: object, name: PropertyKey): boolean;
    deleteProperty(_target: object, name: PropertyKey): boolean;
    ownKeys(_target: object): (string | symbol)[];
    defineProperty(_target: object, name: PropertyKey, desc: PropertyDescriptor): boolean;
    apply(_target: object, thisArg: any, args: any[]): any;
    construct(_target: object, args: any[]): any;
    getPrototypeOf(_target: object): any;
    setPrototypeOf(_target: object, proto: any): boolean;
    isExtensible(_target: object): boolean;
    preventExtensions(_target: object): boolean;
    getOwnPropertyDescriptor(_target: object, name: PropertyKey): PropertyDescriptor | undefined;
}
export declare const Q: (selector: any, host?: HTMLElement, index?: number, direction?: "children" | "parent") => any;
export declare const extendQueryPrototype: (extended?: any) => any;
export default Q;
//# sourceMappingURL=Queries.d.ts.map