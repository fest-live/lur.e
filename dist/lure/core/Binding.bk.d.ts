import { AnimationSequence, cancelElementAnimations, animatedRef, type AnimationOptions, type TransitionOptions } from "../../design/anchor/CSSAnimated";
export declare const elMap: WeakMap<any, WeakMap<any, any>>;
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
export declare const hasInBank: (el: any, handle: any) => boolean;
export declare const bindHandler: (element: any, value: any, prop: any, handler: any, set?: any, withObserver?: boolean | Function) => (() => void) | undefined;
export declare const updateInput: (target: any, state: any) => void;
export declare const bindWith: (el: any, prop: any, value: any, handler: any, set?: any, withObserver?: boolean | Function) => (() => void) | undefined;
export declare const bindForms: (fields?: any, wrapper?: string, state?: any) => any;
/**
 * Bind reactive value to element style with Web Animations API
 * Creates smooth animated transitions between values
 */
export declare const bindAnimated: (element: any, property: any, value: any, options?: AnimationOptions) => () => void;
/**
 * Bind reactive value to element style with CSS transitions
 * Uses browser's native transition system for efficiency
 */
export declare const bindTransition: (element: any, property: any, value: any, options?: TransitionOptions) => () => void;
/**
 * Bind reactive value to element style with spring physics
 * Creates natural, bouncy animations
 */
export declare const bindSpring: (element: any, property: any, value: any, options?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
    velocity?: number;
}) => () => void;
/**
 * Bind multiple reactive properties with coordinated morphing animation
 */
export declare const bindMorph: (element: any, properties: Record<string, any>, options?: AnimationOptions) => () => void;
/**
 * Create an animated reactive reference with predefined animation behavior
 */
export declare const createAnimatedRef: typeof animatedRef;
/**
 * Animation sequence builder for complex multi-stage animations
 */
export declare const createAnimationSequence: () => AnimationSequence;
/**
 * Cancel all active animations for an element
 */
export declare const cancelAnimations: typeof cancelElementAnimations;
/**
 * Enhanced bindWith that supports animation types
 * Extends the original bindWith with animation capabilities
 */
export declare const bindWithAnimation: (el: any, prop: any, value: any, animationType?: "instant" | "animate" | "transition" | "spring", animationOptions?: AnimationOptions | TransitionOptions) => (() => void) | undefined;
/**
 * Batch bind multiple animated properties with staggered timing
 */
export declare const bindAnimatedBatch: (element: any, bindings: Array<{
    property: string;
    value: any;
    animationType?: "animate" | "transition" | "spring";
    options?: AnimationOptions | TransitionOptions;
    delay?: number;
}>) => () => void;
/**
 * Preset animated bindings for common UI patterns
 */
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
/**
 * Reactive animation triggers that respond to state changes
 */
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
/**
 * Runs `bind()` only while `element.isConnected === true`.
 * - If the element is not connected yet, waits until it appears in the document.
 * - If the element disconnects, calls the returned cleanup.
 * - If it reconnects, binds again.
 */
export declare const bindWhileConnected: (element: Element | null | undefined, bind: () => Unbind) => () => void;
export {};
//# sourceMappingURL=Binding.bk.d.ts.map