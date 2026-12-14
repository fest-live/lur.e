import { AnimationSequence, cancelElementAnimations, animatedRef, type AnimationOptions, type TransitionOptions } from "../../design/anchor/CSSAnimated";
import { DoubleWeakMap } from "@fest-lib/object";
export declare const elMap: DoubleWeakMap;
export declare const alives: FinalizationRegistry<any>;
export declare const $mapped: unique symbol;
export declare const $virtual: unique symbol;
export declare const $behavior: unique symbol;
export declare const bindBeh: (element: any, store: any, behavior: any) => any;
export declare const bindCtrl: (element: any, ctrlCb: any) => () => void;
export declare const reflectControllers: (element: any, ctrls: any) => any;
export declare const $observeInput: (element: any, ref?: any | null, prop?: string) => () => () => void;
export declare const $observeAttribute: (el: any, ref?: any | null, prop?: string) => MutationObserver;
export declare const removeFromBank: (el: any, handler: any, prop: any) => void;
export declare const addToBank: (el: any, handler: any, prop: any, forLink: any) => boolean;
export declare const hasInBank: (el: any, handler: any) => any;
export declare const bindHandler: (element: any, value: any, prop: any, handler: any, set?: any, withObserver?: boolean | Function) => (() => void) | undefined;
export declare const updateInput: (target: any, state: any) => void;
export declare const bindWith: (el: any, prop: any, value: any, handler: any, set?: any, withObserver?: boolean | Function) => (() => void) | undefined;
export declare const bindForms: (fields?: any, wrapper?: string, state?: any) => any;
export declare const bindAnimated: (element: any, property: any, value: any, options?: AnimationOptions) => () => void;
export declare const bindTransition: (element: any, property: any, value: any, options?: TransitionOptions) => () => void;
export declare const bindSpring: (element: any, property: any, value: any, options?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
    velocity?: number;
}) => () => void;
export declare const bindMorph: (element: any, properties: Record<string, any>, options?: AnimationOptions) => () => void;
export declare const createAnimatedRef: typeof animatedRef;
export declare const createAnimationSequence: () => AnimationSequence;
export declare const cancelAnimations: typeof cancelElementAnimations;
export declare const bindWithAnimation: (el: any, prop: any, value: any, animationType?: "instant" | "animate" | "transition" | "spring", animationOptions?: AnimationOptions | TransitionOptions) => (() => void) | undefined;
export declare const bindAnimatedBatch: (element: any, bindings: Array<{
    property: string;
    value: any;
    animationType?: "animate" | "transition" | "spring";
    options?: AnimationOptions | TransitionOptions;
    delay?: number;
}>) => () => void;
export declare const bindPreset: {
    fade: (element: any, value: any, duration?: number) => () => void;
    slideX: (element: any, value: any, duration?: number) => () => void;
    slideY: (element: any, value: any, duration?: number) => () => void;
    scale: (element: any, value: any, duration?: number) => () => void;
    color: (element: any, value: any, duration?: number) => () => void;
    backgroundColor: (element: any, value: any, duration?: number) => () => void;
    bounce: (element: any, property: string, value: any) => () => void;
    elastic: (element: any, property: string, value: any) => () => void;
};
export declare const bindConditionalAnimation: (element: any, condition: any, animations: {
    true?: {
        property: string;
        value: any;
        options?: AnimationOptions;
    }[];
    false?: {
        property: string;
        value: any;
        options?: AnimationOptions;
    }[];
}) => () => void;
export declare const withInsetWithPointer: (exists: HTMLElement, pRef: any) => () => void;
type Unbind = (() => void) | void;
export declare const bindWhileConnected: (element: Element | null | undefined, bind: () => Unbind) => () => void;
export {};
//# sourceMappingURL=Binding.nw.d.ts.map