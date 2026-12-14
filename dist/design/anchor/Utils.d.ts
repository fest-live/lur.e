import { numberRef } from "@fest-lib/object";
export declare const generateAnchorId: () => string;
export declare const getComputedZIndex: (element: HTMLElement) => number;
export declare const getExistsZIndex: (element: HTMLElement) => number;
export declare class ReactiveCSSValue {
    private value;
    private unit;
    constructor(initialValue: string | number, unit?: string);
    get cssValue(): ReturnType<typeof numberRef>;
    toUnit(targetUnit: string): ReturnType<typeof numberRef>;
    bindTo(element: HTMLElement, property: string): () => void;
}
export declare class ReactiveTransform {
    private transforms;
    translate(x: number | ReturnType<typeof numberRef>, y: number | ReturnType<typeof numberRef>): this;
    scale(x: number | ReturnType<typeof numberRef>, y?: number | ReturnType<typeof numberRef>): this;
    rotate(angle: number | ReturnType<typeof numberRef>): this;
    get value(): ReturnType<typeof numberRef>;
    bindTo(element: HTMLElement): () => void;
}
export declare class ReactiveAnimation {
    private element;
    private properties;
    private duration;
    private easing;
    constructor(element: HTMLElement, duration?: number, easing?: string);
    animateProperty(property: string, from: number, to: number): this;
    private animateValue;
    private applyEasing;
}
export declare class ReactiveMediaQuery {
    private query;
    private matches;
    constructor(query: string);
    get reactiveMatches(): ReturnType<typeof numberRef>;
    valueIfMatches<T>(ifTrue: T, ifFalse: T): T;
}
export declare class ReactiveViewport {
    static width: ReturnType<typeof numberRef>;
    static height: ReturnType<typeof numberRef>;
    static init(): void;
    static center(): {
        x: ReturnType<typeof numberRef>;
        y: ReturnType<typeof numberRef>;
    };
}
export declare class ReactiveElementSize {
    private element;
    private size;
    private observer;
    constructor(element: HTMLElement);
    get width(): ReturnType<typeof numberRef>;
    get height(): ReturnType<typeof numberRef>;
    center(): {
        x: ReturnType<typeof numberRef>;
        y: ReturnType<typeof numberRef>;
    };
    destroy(): void;
}
export declare class ReactiveScroll {
    private element;
    private scrollLeft;
    private scrollTop;
    constructor(element?: HTMLElement);
    get left(): ReturnType<typeof numberRef>;
    get top(): ReturnType<typeof numberRef>;
    progress(axis?: 'x' | 'y'): ReturnType<typeof numberRef>;
}
//# sourceMappingURL=Utils.d.ts.map