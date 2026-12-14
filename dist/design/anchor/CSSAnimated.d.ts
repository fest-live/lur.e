/**
 * Animation configuration options
 */
export interface AnimationOptions {
    duration?: number;
    easing?: string;
    delay?: number;
    direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
    iterations?: number;
    fill?: 'none' | 'forwards' | 'backwards' | 'both';
}
/**
 * Transition configuration options
 */
export interface TransitionOptions {
    duration?: number;
    easing?: string;
    delay?: number;
    property?: string;
}
/**
 * Animation binding options for different animation types
 */
export interface SpringOptions {
    stiffness?: number;
    damping?: number;
    mass?: number;
    velocity?: number;
}
/**
 * Animated style change handler using Web Animations API
 * Creates smooth transitions between values
 */
export declare function handleAnimatedStyleChange(element: HTMLElement, property: string, value: any, options?: AnimationOptions): void;
/**
 * Transition-based style change handler using CSS transitions
 * More efficient for simple transitions, uses browser's native transition system
 */
export declare function handleTransitionStyleChange(element: HTMLElement, property: string, value: any, options?: TransitionOptions): void;
/**
 * Spring-based animation handler for natural-feeling animations
 * Uses spring physics for more organic motion
 */
export declare function handleSpringStyleChange(element: HTMLElement, property: string, value: any, options?: {
    stiffness?: number;
    damping?: number;
    mass?: number;
    velocity?: number;
}): void;
/**
 * Morphing animation handler for complex style changes
 * Can animate multiple properties simultaneously with coordinated timing
 */
export declare function handleMorphStyleChange(element: HTMLElement, properties: Record<string, any>, options?: AnimationOptions & {
    stagger?: number;
}): void;
/**
 * Reactive animation binding that automatically animates when values change
 */
export declare function bindAnimatedStyle(element: HTMLElement, propertyOrProperties: string | Record<string, any>, reactiveValue: any, animationType?: 'animate' | 'transition' | 'spring' | 'morph', options?: AnimationOptions | TransitionOptions): () => void;
/**
 * Animation sequence builder for complex multi-stage animations
 */
export declare class AnimationSequence {
    private steps;
    addStep(properties: Record<string, any>, options?: AnimationOptions, delay?: number): this;
    play(element: HTMLElement): Promise<void>;
    static create(): AnimationSequence;
}
/**
 * Animation presets for common use cases
 */
export declare const AnimationPresets: {
    fade: {
        duration: number;
        easing: string;
    };
    bounce: {
        duration: number;
        easing: string;
    };
    elastic: {
        duration: number;
        easing: string;
    };
    slideIn: (direction: "left" | "right" | "up" | "down") => {
        duration: number;
        easing: string;
        transform: string;
    };
    scale: {
        duration: number;
        easing: string;
    };
};
/**
 * Cleanup function to cancel all animations for an element
 */
export declare function cancelElementAnimations(element: HTMLElement): void;
/**
 * Utility to create animated reactive references
 */
export declare function animatedRef(initialValue: any, animationType?: 'animate' | 'transition' | 'spring', options?: any): any;
export declare const effectProperty: {
    fill: string;
    delay: number;
    easing: string;
    rangeStart: string;
    rangeEnd: string;
    duration: number;
};
export declare const animateByTimeline: (source: HTMLElement, properties?: {}, timeline?: any) => Promise<Function | Animation | undefined>;
//# sourceMappingURL=CSSAnimated.d.ts.map