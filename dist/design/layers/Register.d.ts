import type { LayerRole } from "./types";
export declare const registerLayerElement: (name: string, construct: (content: any, holder?: any, inputChange?: any) => HTMLElement | null | undefined, opts?: {
    role: LayerRole;
}) => (WeakMap<WeakKey, any> | ((content: any, holder?: any, inputChange?: any | null) => boolean) | {
    new (n?: any): {
        connect(ws: any): void;
        disconnect(_element: WeakRef<Element>, _self: import("@fest-lib/dom").Mixin, _related: import("@fest-lib/dom").Related): unknown;
        storeForElement(element: Element): unknown;
        relatedForElement(element: Element): import("@fest-lib/dom").Related;
        get elements(): WeakSet<Element> | undefined;
        get storage(): unknown;
        get name(): string | undefined;
    };
})[];
/** COMPAT: previous overlay-only registrar. */
export declare const registerOverlayElement: (name: any, construct: any) => (WeakMap<WeakKey, any> | ((content: any, holder?: any, inputChange?: any | null) => boolean) | {
    new (n?: any): {
        connect(ws: any): void;
        disconnect(_element: WeakRef<Element>, _self: import("@fest-lib/dom").Mixin, _related: import("@fest-lib/dom").Related): unknown;
        storeForElement(element: Element): unknown;
        relatedForElement(element: Element): import("@fest-lib/dom").Related;
        get elements(): WeakSet<Element> | undefined;
        get storage(): unknown;
        get name(): string | undefined;
    };
})[];
export declare const registerUnderlyingElement: (name: any, construct: any) => (WeakMap<WeakKey, any> | ((content: any, holder?: any, inputChange?: any | null) => boolean) | {
    new (n?: any): {
        connect(ws: any): void;
        disconnect(_element: WeakRef<Element>, _self: import("@fest-lib/dom").Mixin, _related: import("@fest-lib/dom").Related): unknown;
        storeForElement(element: Element): unknown;
        relatedForElement(element: Element): import("@fest-lib/dom").Related;
        get elements(): WeakSet<Element> | undefined;
        get storage(): unknown;
        get name(): string | undefined;
    };
})[];
//# sourceMappingURL=Register.d.ts.map