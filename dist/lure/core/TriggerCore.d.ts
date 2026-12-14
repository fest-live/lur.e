/**
 * Composable modifier and reactive-source adapters for LinkTrigger.
 * DOM listener mechanics remain in fest/dom; object.ts remains the owner of
 * reactive subscription semantics.
 */
import type { LinkTrigger } from "./Links";
export type TriggerModifiers = {
    once?: boolean;
    debounce?: number;
    prevent?: boolean;
    stop?: boolean;
    capture?: boolean;
    passive?: boolean;
};
export type RefTriggerOptions = {
    affectTypes?: string[];
    triggerImmediately?: boolean;
};
export type TriggerHandler = EventListenerOrEventListenerObject;
export type TriggerHandlerEntry = TriggerHandler | [TriggerHandler, TriggerModifiers];
export type TriggerHandlerValue = TriggerHandlerEntry | TriggerHandlerEntry[];
/** Normalize modifier listener options without allowing passive preventDefault. */
export declare const listenerOptionsFor: (modifiers?: TriggerModifiers) => AddEventListenerOptions;
/**
 * Decorate any LinkTrigger with lifecycle-safe DOM modifiers.
 * INVARIANT: `once` disposes the wrapped trigger after the committed callback,
 * including a delayed debounce commit.
 */
export declare const withTriggerModifiers: <T = any>(trigger: LinkTrigger<T>, modifiers?: TriggerModifiers) => LinkTrigger<T>;
/**
 * Adapt an object.ts observable ref/property into the LinkTrigger lifecycle.
 * Reactive filtering remains delegated to object.ts `affected()`.
 */
export declare const refTrigger: (target: any, prop?: string, { affectTypes, triggerImmediately, }?: RefTriggerOptions) => LinkTrigger;
/**
 * Bind `E({ on })` style handlers with the same modifier semantics as Linker.
 * Existing bare handlers remain valid; modifier tuples are additive.
 */
export declare const bindTriggerHandlers: (target: EventTarget | null | undefined, handlers: Record<string, TriggerHandlerValue> | null | undefined) => (() => void);
//# sourceMappingURL=TriggerCore.d.ts.map