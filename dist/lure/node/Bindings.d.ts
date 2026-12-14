interface Params {
    classList?: Set<string>;
    attributes?: any;
    dataset?: any;
    properties?: any;
    behaviors?: any;
    stores?: any[] | Set<any> | Map<any, any>;
    style?: any | string;
    /** Binds element property (not attribute) — required for correct `<input>` / `<textarea>` value. */
    value?: any;
    placeholder?: any;
    slot?: any | string;
    name?: any | string;
    type?: any | string;
    icon?: any | string;
    role?: any | string;
    inert?: boolean | string;
    mixins?: any;
    ctrls?: any;
    is?: any | string;
    part?: any | string;
    on?: any;
    visible?: any;
    hidden?: any;
    aria?: any;
    rules?: any[];
}
export declare const Qp: (ref: any, host?: HTMLElement) => any;
export declare const $createElement: (selector: string | HTMLElement | Node | DocumentFragment | Document | Element) => any;
export declare const E: (selector: string | HTMLElement | Node | DocumentFragment | Document | Element, params?: Params, children?: any[] | any | null) => any;
export default E;
//# sourceMappingURL=Bindings.d.ts.map