export interface GestureOptions {
    enableMomentum?: boolean;
    momentumDecay?: number;
    minVelocity?: number;
    maxVelocity?: number;
    enablePinch?: boolean;
    pinchThreshold?: number;
    enableSwipe?: boolean;
    swipeThreshold?: number;
    touchAction?: string;
}
export declare class EnhancedGestureHandler {
    element: HTMLElement;
    options: GestureOptions;
    isActive: boolean;
    startTime: number;
    startPosition: {
        x: number;
        y: number;
    };
    currentPosition: {
        x: number;
        y: number;
    };
    velocity: {
        x: number;
        y: number;
    };
    lastPosition: {
        x: number;
        y: number;
    };
    lastTime: number;
    pointers: Map<number, PointerEvent>;
    initialDistance: number;
    currentDistance: number;
    onStart?: (gesture: any) => void;
    onMove?: (gesture: any) => void;
    onEnd?: (gesture: any) => void;
    onMomentum?: (velocity: {
        x: number;
        y: number;
    }) => void;
    onSwipe?: (direction: string, velocity: number) => void;
    onPinch?: (scale: number, center: {
        x: number;
        y: number;
    }) => void;
    momentumFrame?: number;
    constructor(element: HTMLElement, options?: GestureOptions);
    private setupEventListeners;
    private handlePointerDown;
    private handlePointerMove;
    private handlePointerUp;
    private handlePointerCancel;
    private startGesture;
    private updateGesture;
    private endGesture;
    private cancelGesture;
    private startPinch;
    private updatePinch;
    private startMomentum;
    setCallbacks(callbacks: {
        onStart?: (gesture: any) => void;
        onMove?: (gesture: any) => void;
        onEnd?: (gesture: any) => void;
        onMomentum?: (velocity: {
            x: number;
            y: number;
        }) => void;
        onSwipe?: (direction: string, velocity: number) => void;
        onPinch?: (scale: number, center: {
            x: number;
            y: number;
        }) => void;
    }): void;
    destroy(): void;
}
export declare class ScrollbarGestureHandler extends EnhancedGestureHandler {
    private scrollbar;
    private content;
    private axis;
    private scrollPosition;
    constructor(scrollbar: HTMLElement, content: HTMLElement, axis: 'horizontal' | 'vertical', options?: GestureOptions);
    private handleGestureStart;
    private handleGestureMove;
    private handleGestureEnd;
    private handleMomentum;
}
//# sourceMappingURL=EnhancedGestures.d.ts.map