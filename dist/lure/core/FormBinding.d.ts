/**
 * Lifecycle-aware form control bindings built on existing Linker presets.
 * Keeps form semantics in Links/object while Binding owns connection tracking.
 */
import { type FormKind, type FormLinkOptions } from "./Links";
export type FormControlOptions = FormLinkOptions & {
    /** Bind immediately (false) or follow element connection state (default). */
    connect?: boolean;
};
/**
 * Bind a control through the Linker presets, optionally tracking mount/unmount.
 * The returned disposer is also attached to a reactive ref's Symbol.dispose.
 */
export declare const bindFormControl: (element: Element | null | undefined, value: any, kind?: FormKind, options?: FormControlOptions) => (() => void);
/** Create a type-appropriate ref and bind it to a common form control family. */
export declare const formRef: (element: Element | null | undefined, kind?: FormKind, options?: FormControlOptions) => any;
//# sourceMappingURL=FormBinding.d.ts.map