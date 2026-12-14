import { numberRef } from "@fest-lib/object";
import { Vector2D, Matrix2D } from "../../utils/math/Point2D";
import { Matrix4D } from "../../utils/math/Point4D";
import type { AnimationOptions, TransitionOptions } from "./CSSAnimated";
export declare class CSSUnitConverter {
    private static readonly unitPatterns;
    static toPixels(value: string, element?: HTMLElement): number;
    static fromPixels(pixels: number, unit?: 'px' | 'em' | 'rem' | '%'): string;
    static parseValue(cssValue: string): {
        value: number;
        unit: string;
    };
    static convertUnits(value: number, fromUnit: string, toUnit: string, element?: HTMLElement): number;
}
export declare class CSSTransform {
    static translate2D(vector: Vector2D): ReturnType<typeof numberRef>;
    static translate3D(vector: Vector2D, z?: ReturnType<typeof numberRef>): ReturnType<typeof numberRef>;
    static scale2D(vector: Vector2D): ReturnType<typeof numberRef>;
    static rotate(angle: ReturnType<typeof numberRef>): ReturnType<typeof numberRef>;
    static combine(transforms: ReturnType<typeof numberRef>[]): ReturnType<typeof numberRef>;
    static matrix2D(matrix: Matrix2D): ReturnType<typeof numberRef>;
    static matrix3D(matrix: Matrix4D): ReturnType<typeof numberRef>;
}
export declare class CSSPosition {
    static leftTop(vector: Vector2D): {
        left: ReturnType<typeof numberRef>;
        top: ReturnType<typeof numberRef>;
    };
    static inset(vector: Vector2D): {
        inset: ReturnType<typeof numberRef>;
    };
    static size(vector: Vector2D): {
        width: ReturnType<typeof numberRef>;
        height: ReturnType<typeof numberRef>;
    };
}
export declare class CSSBinder {
    static bindTransform(element: HTMLElement, vector: Vector2D, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindPosition(element: HTMLElement, vector: Vector2D, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindSize(element: HTMLElement, vector: Vector2D, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindWithUnit(element: HTMLElement, property: string, value: ReturnType<typeof numberRef>, unit?: string, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindVectorWithUnit(element: HTMLElement, vector: Vector2D, unit?: string, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindTransformMorph(element: HTMLElement, transformProps: {
        translate?: Vector2D;
        scale?: Vector2D | ReturnType<typeof numberRef>;
        rotate?: ReturnType<typeof numberRef>;
        skew?: Vector2D;
    }, options?: AnimationOptions): () => void;
    static bindColor(element: HTMLElement, property: string, color: ReturnType<typeof numberRef> | string, animationType?: 'instant' | 'animate' | 'transition', options?: TransitionOptions): () => void;
    static bindOpacity(element: HTMLElement, opacity: ReturnType<typeof numberRef>, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
    static bindBorderRadius(element: HTMLElement, radius: Vector2D | ReturnType<typeof numberRef>, animationType?: 'instant' | 'animate' | 'transition' | 'spring', options?: AnimationOptions | TransitionOptions): () => void;
}
export declare class CSSCalc {
    static add(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>, unit?: string): ReturnType<typeof numberRef>;
    static subtract(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>, unit?: string): ReturnType<typeof numberRef>;
    static multiply(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>): ReturnType<typeof numberRef>;
    static divide(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>): ReturnType<typeof numberRef>;
    static clamp(value: ReturnType<typeof numberRef>, min: ReturnType<typeof numberRef>, max: ReturnType<typeof numberRef>, unit?: string): ReturnType<typeof numberRef>;
    static min(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>, unit?: string): ReturnType<typeof numberRef>;
    static max(a: ReturnType<typeof numberRef>, b: ReturnType<typeof numberRef>, unit?: string): ReturnType<typeof numberRef>;
}
export declare class DOMMatrixAdapter {
    static toDOMMatrix(matrix: Matrix4D): DOMMatrix;
    static fromDOMMatrix(domMatrix: DOMMatrix): Matrix4D;
    static applyTransform(domMatrix: DOMMatrix, transform: Matrix4D): DOMMatrix;
}
export declare class CSSCustomProps {
    static bindProperty(element: HTMLElement, propName: string, value: ReturnType<typeof numberRef>, unit?: string): () => void;
    static bindVectorProperties(element: HTMLElement, baseName: string, vector: Vector2D, unit?: string): () => void;
    static getReactiveProperty(element: HTMLElement, propName: string): ReturnType<typeof numberRef>;
}
export declare class CSSUnitUtils {
    static asPx(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asPercent(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asEm(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asRem(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asVw(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asVh(value: number | string | ReturnType<typeof numberRef>): string | ReturnType<typeof numberRef>;
    static asUnit(value: number | string | ReturnType<typeof numberRef>, unit: string, fallbackValue?: number): string | ReturnType<typeof numberRef>;
    static calc(expression: string): string;
    static reactiveCalc(operands: Array<number | string | ReturnType<typeof numberRef>>, operator: string): ReturnType<typeof numberRef>;
    static clamp(min: number | string | ReturnType<typeof numberRef>, value: number | string | ReturnType<typeof numberRef>, max: number | string | ReturnType<typeof numberRef>): ReturnType<typeof numberRef>;
    static max(values: Array<number | string | ReturnType<typeof numberRef>>): ReturnType<typeof numberRef>;
    static min(values: Array<number | string | ReturnType<typeof numberRef>>): ReturnType<typeof numberRef>;
}
export declare class CSSInputControls {
    static bindSliderThumb(thumbElement: HTMLElement, value: ReturnType<typeof numberRef>, min: ReturnType<typeof numberRef>, max: ReturnType<typeof numberRef>, trackWidth: ReturnType<typeof numberRef>): () => void;
    static bindProgressFill(fillElement: HTMLElement, progress: ReturnType<typeof numberRef>): () => void;
    static bindToggleState(element: HTMLElement, checked: ReturnType<typeof numberRef>): () => void;
}
export declare class CSSScrollbarControls {
    static bindScrollbarThumb(thumbElement: HTMLElement, scrollPosition: ReturnType<typeof numberRef>, contentSize: ReturnType<typeof numberRef>, containerSize: ReturnType<typeof numberRef>, axis?: 'horizontal' | 'vertical'): () => void;
    static bindScrollbarVisibility(scrollbarElement: HTMLElement, isVisible: ReturnType<typeof numberRef>, transitionDuration?: number): () => void;
    static bindScrollbarTheme(scrollbarElement: HTMLElement, theme: {
        trackColor?: ReturnType<typeof numberRef>;
        thumbColor?: ReturnType<typeof numberRef>;
        borderRadius?: ReturnType<typeof numberRef>;
        thickness?: ReturnType<typeof numberRef>;
    }): () => void;
}
export declare class CSSMomentumScrolling {
    static createMomentumScroll(element: HTMLElement, velocity: ReturnType<typeof numberRef>, deceleration?: number): Promise<void>;
    static createBounceBack(element: HTMLElement, overScroll: ReturnType<typeof numberRef>, duration?: number): Promise<void>;
}
export declare class CSSInteractionStates {
    static bindFocusRing(element: HTMLElement, isFocused: ReturnType<typeof numberRef>, ringColor?: string): () => void;
    static bindHoverState(element: HTMLElement, isHovered: ReturnType<typeof numberRef>, hoverTransform?: string): () => void;
    static bindActiveState(element: HTMLElement, isActive: ReturnType<typeof numberRef>, activeTransform?: string): () => void;
}
//# sourceMappingURL=CSSAdapter.d.ts.map