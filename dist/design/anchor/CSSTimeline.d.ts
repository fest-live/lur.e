import { type keyType } from "@fest-lib/core";
import { $affected } from "@fest-lib/object";
export declare const $extract: unique symbol;
export declare const $element: unique symbol;
export declare const timelineHandler: {
    [x: symbol]: (target: any) => any;
    get(target: any, prop: any, receiver: any): any;
    set(target: any, prop: any, value: any, receiver: any): boolean;
    has(target: any, prop: any): boolean;
    deleteProperty(target: any, prop: any): boolean;
    ownKeys(target: any): (string | symbol)[];
    getOwnPropertyDescriptor(target: any, prop: any): {
        enumerable?: boolean;
        configurable?: boolean;
        writable?: boolean;
        value?: any;
        get?: (() => any) | undefined;
        set?: ((value: any) => void) | undefined;
    };
    getPrototypeOf(target: any): object | null;
    setPrototypeOf(target: any, proto: any): boolean;
    isExtensible(target: any): boolean;
    preventExtensions(target: any): boolean;
};
export declare const $makeScrollTimeline: (source: HTMLElement & {
    element?: HTMLElement;
}, axis: "inline" | "block") => any;
export declare const $makeViewTimeline: (source: HTMLElement & {
    element?: HTMLElement;
}, axis: "inline" | "block") => any;
export declare class EnhancedScrollTimeline {
    source: HTMLElement & {
        element?: HTMLElement;
    };
    axis: "inline" | "block";
    timeline: any;
    anchor?: any;
    constructor(sourceOrOptions: HTMLElement & {
        element?: HTMLElement;
    } | {
        source: HTMLElement & {
            element?: HTMLElement;
        };
        axis: "inline" | "block";
    }, $options?: {
        useAnchor?: boolean;
        anchorElement?: HTMLElement;
    } | ("inline" | "block"));
    get [$extract](): any;
    get [$affected](): (cb: (value: any, prop: keyType) => void, prop?: keyType | null) => () => any;
    get element(): any;
    get value(): number;
    get currentTime(): any;
    get duration(): any;
    get progress(): number;
    scrollTo(progress: number, smooth?: boolean): void;
    scrollBy(delta: number, smooth?: boolean): void;
    getScrollInfo(): {
        scrollSize: any;
        clientSize: any;
        scrollPos: any;
        maxScroll: number;
        progress: number;
    };
}
export declare class EnhancedViewTimeline {
    source: HTMLElement & {
        element?: HTMLElement;
    };
    axis: "inline" | "block";
    timeline: any;
    intersectionObserver?: IntersectionObserver;
    threshold?: number[];
    root?: HTMLElement;
    rootMargin?: string;
    observerOptions?: IntersectionObserverInit;
    constructor(sourceOrOptions: HTMLElement & {
        element?: HTMLElement;
    } | {
        source: HTMLElement & {
            element?: HTMLElement;
        };
        axis: "inline" | "block";
    }, $options?: {
        root?: HTMLElement;
        rootMargin?: string;
        threshold?: number[];
    } | ("inline" | "block"));
    get [$extract](): any;
    get element(): any;
    get value(): number;
    get currentTime(): any;
    get duration(): any;
    get [$affected](): (cb: (value: any, prop: keyType) => void, prop?: keyType | null) => () => void;
    private setupIntersectionObserver;
    private handleIntersection;
    private updateProgress;
    destroy(): void;
}
export declare const makeScrollTimeline: (source: HTMLElement & {
    element?: HTMLElement;
}, axis: "inline" | "block") => any;
//# sourceMappingURL=CSSTimeline.d.ts.map