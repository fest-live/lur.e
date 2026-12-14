import { type TriggerModifiers } from "./TriggerCore";
export declare const localStorageLinkMap: any;
type Cleanup = (() => void) | {
    disconnect?: () => void;
} | {
    unsubscribe?: () => void;
} | void;
type LinkContext<T = any> = {
    source: any;
    ref: any;
    linker: Linker<T>;
    forProp: string;
    event?: any;
    reason?: "initial" | "source" | "ref" | "manual";
};
export type LinkGetter<T = any> = (ctx: LinkContext<T>) => T;
export type LinkSetter<T = any> = (value: T, ctx: LinkContext<T>) => void;
export type LinkStore<T = any> = (value: T, ctx: LinkContext<T>) => any;
export type LinkTrigger<T = any> = (ctx: LinkContext<T> & {
    commit: (event?: any, forProp?: string) => any;
}) => Cleanup;
export interface LinkOptions<T = any> {
    source?: any | ((source?: any) => any);
    ref?: any;
    getter?: LinkGetter<T>;
    setter?: LinkSetter<T>;
    trigger?: LinkTrigger<T>;
    store?: LinkStore<T>;
    forProp?: string;
    affectTypes?: string[];
    triggerImmediately?: boolean;
    bindImmediately?: boolean;
}
export interface Linker<T = any> {
    source: any;
    ref: any;
    forProp: string;
    get(event?: any, forProp?: string): T;
    set(value: T, event?: any, forProp?: string): void;
    store(value: T, event?: any, forProp?: string): any;
    trigger(event?: any, forProp?: string): any;
    bind(): Linker<T>;
    unbind(): void;
    [Symbol.dispose](): void;
}
export type EventTriggerOptions = AddEventListenerOptions & TriggerModifiers;
export declare const eventTrigger: (events: string | string[], options?: EventTriggerOptions) => LinkTrigger;
export declare const mutationTrigger: (attribute?: string) => LinkTrigger;
export declare const resizeTrigger: (box?: ResizeObserverBoxOptions) => LinkTrigger;
export declare const makeLinker: <T = any>(options: LinkOptions<T>) => Linker<T>;
export declare const localStorageLink: (existsStorage?: any | null, exists?: any | null, key?: string, initial?: any | null) => any;
export declare const hashTargetLink: (_?: any | null, exists?: any | null, initial?: any | null, withHashCharacter?: boolean) => () => void;
export declare const matchMediaLink: (existsMedia?: any | null, exists?: any | null, condition?: string) => (() => void) | undefined;
export declare const visibleLink: (element?: any | null, exists?: any | null, initial?: any | null) => (() => void) | undefined;
export declare const attrLink: (element?: any | null, exists?: any | null, attribute?: string, initial?: any | null) => (() => void) | undefined;
/**
 * Bidirectionally link a reactive ref to one `data-*` entry.
 * Dataset writes flow through `handleDataset`; external attribute mutations
 * commit back through the normal Linker lifecycle.
 */
export declare const datasetLink: (element?: any | null, exists?: any | null, key?: string, initial?: any | null) => (() => void) | undefined;
/**
 * One-way explicit binding for an inline CSS property or custom property.
 * Reverse style-attribute observation is intentionally deferred: style is a
 * shared write surface where one mutation can contain unrelated properties.
 */
export declare const stylePropLink: (element?: any | null, exists?: any | null, property?: string, initial?: any | null) => (() => void) | undefined;
/** Alias for `stylePropLink` that documents a `--custom-property` binding. */
export declare const cssVarLink: (element?: any | null, exists?: any | null, property?: string, initial?: any | null) => (() => void) | undefined;
export declare const sizeLink: (element?: any | null, exists?: any | null, axis?: "inline" | "block", box?: ResizeObserverBoxOptions) => () => void;
export declare const scrollLink: (element?: any | null, exists?: any | null, axis?: "inline" | "block", initial?: any | null) => () => void;
export declare const checkedLink: (element?: any | null, exists?: any | null) => () => void;
export declare const radioValueLink: (element?: any | null, exists?: any | null, name?: string | null, initial?: any | null) => (() => void) | undefined;
export declare const valueLink: (element?: any | null, exists?: any | null) => (() => void) | undefined;
/**
 * Two-way value binding specialized for `<select>` controls.
 * Unlike `valueLink`, source updates are driven only by `change`.
 */
export declare const selectLink: (element?: any | null, exists?: any | null, initial?: any | null) => (() => void) | undefined;
export type FormKind = "text" | "number" | "checked" | "radio" | "select";
export type FormLinkOptions = {
    name?: string | null;
    initial?: any;
};
/**
 * Select a canonical Linker preset for common form control families.
 * This is additive: the existing specialized links remain public APIs.
 */
export declare const formLink: (element?: any | null, exists?: any | null, kind?: FormKind, options?: FormLinkOptions) => (() => void) | undefined;
export declare const valueAsNumberLink: (element?: any | null, exists?: any | null) => (() => void) | undefined;
export declare const observeSizeLink: (element?: any | null, exists?: any | null, box?: any | null, styles?: any | null) => (() => void) | undefined;
export declare const refCtl: (value?: any | null) => any;
export declare const orientLink: (host?: any | null, exists?: any | null) => () => void;
export declare const pointerEventLink: (element?: any | null, event?: string, pointerId?: number, coordType?: string, exists?: any | null) => (() => void) | undefined;
export {};
//# sourceMappingURL=Links.d.ts.map