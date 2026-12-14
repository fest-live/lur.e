type RefBool = {
    value: boolean;
};
interface TriggerOptions {
    root?: any;
    selector?: string;
    closeEvents?: string[];
    mouseLeaveDelay?: number;
}
export declare function makeInterruptTrigger(except?: any, ref?: RefBool | Function, closeEvents?: string[], element?: any): () => void;
export declare const doObserve: (holder: any, parent: any) => void;
export declare const makeShiftTrigger: (callable: any, newItem?: any) => (evc: any) => void;
export type OutsideDismissReason = "outside" | "escape";
export type OutsideDismissOptions = {
    root?: EventTarget | null;
    inside: Element | Element[];
    except?: Element | Element[];
    exceptSelectors?: string[];
    isInside?: (event: Event) => boolean;
    closeEvents?: string[];
    closeOnEscape?: boolean;
    capture?: boolean;
    onDismiss: (reason: OutsideDismissReason, event?: Event) => void;
};
/**
 * Bind composed-path-aware outside/Escape dismissal for transient UI surfaces.
 * INVARIANT: all root listeners are released by the returned idempotent disposer.
 */
export declare const bindOutsideDismiss: ({ root, inside, except, exceptSelectors, isInside: isCustomInside, closeEvents, closeOnEscape, capture, onDismiss, }: OutsideDismissOptions) => (() => void);
export declare function makeClickOutsideTrigger(ref: RefBool, except: any | undefined, element: any, options?: TriggerOptions): RefBool;
export declare const OOBTrigger: (element: any, ref: any, selector?: any, root?: HTMLElement | null) => () => void;
export {};
//# sourceMappingURL=Trigger.d.ts.map