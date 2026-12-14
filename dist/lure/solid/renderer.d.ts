import { type LureNode } from "../render/nodes";
export type { LureNode } from "../render/nodes";
/**
 * The host operations `@solidjs/universal`'s `createRenderer()` consumes.
 *
 * @example
 * ```js
 * // svelte-free: this object is enough to drive Solid's compiled output
 * import { createRenderer } from "@solidjs/universal";
 * import { lureSolidOptions } from "@fest-lib/lure/solid-renderer";
 *
 * export default createRenderer(lureSolidOptions);
 * ```
 */
export declare const lureSolidOptions: {
    createElement(tag: string, staticProps?: Record<string, unknown>): LureNode;
    createTextNode(value: string): LureNode;
    /** An invisible anchor marker — Solid uses sentinels for `insert` anchors. */
    createSentinel(): LureNode;
    replaceText(textNode: LureNode, value: string): void;
    isTextNode(node: LureNode): boolean;
    /**
     * Set one property / attribute.
     *
     * INVARIANT: Solid passes the previous value as `prev` so a renderer can
     * skip a redundant write. LUR.E writes through `writeNodeAttribute`, which
     * already binds a reactive value and removes on `null`.
     */
    setProperty<T>(node: LureNode, name: string, value: T, _prev?: T): void;
    /**
     * Insert `node` into `parent` before `anchor` (or at the end).
     *
     * INVARIANT: a node that is already in a tree is MOVED — Solid reorders
     * with `insertNode`.
     */
    insertNode(parent: LureNode, node: LureNode, anchor?: LureNode): void;
    /** Remove one node. INVARIANT: synchronous. */
    removeNode(_parent: LureNode, node: LureNode): void;
    /** Remove several nodes at once. */
    cleanupNodes(_parent: LureNode, nodes: LureNode[]): void;
    getParentNode(node: LureNode): LureNode | undefined;
    getFirstChild(node: LureNode): LureNode | undefined;
    getNextSibling(node: LureNode): LureNode | undefined;
};
/** The `Renderer` shape `createRenderer()` returns. */
export type LureSolidRenderer = {
    render(code: () => LureNode, node: LureNode): () => void;
    effect: (...args: any[]) => void;
    memo: (...args: any[]) => any;
    createComponent: (...args: any[]) => LureNode;
    createElement: typeof lureSolidOptions.createElement;
    createTextNode: typeof lureSolidOptions.createTextNode;
    insertNode: typeof lureSolidOptions.insertNode;
    insert: (...args: any[]) => LureNode;
    spread: (...args: any[]) => void;
    setProp: (...args: any[]) => any;
    mergeProps: (...args: any[]) => unknown;
    applyRef: (...args: any[]) => void;
    ref: (...args: any[]) => void;
};
/**
 * Build the wired Solid renderer.
 *
 * WHY async: `@solidjs/universal` is an OPTIONAL peer. Importing it lazily
 * keeps a LUR.E app that does not use Solid free of the dependency, and lets
 * a host supply its own module instance.
 *
 * @param createRenderer - `@solidjs/universal`'s `createRenderer`. Omit to
 *                         import the package from the host.
 * @throws when the package is missing — install `solid-js` and
 *         `@solidjs/universal`, then pass `createRenderer` explicitly.
 */
export declare const createLureSolidRenderer: (createRenderer?: (options: typeof lureSolidOptions) => LureSolidRenderer) => Promise<LureSolidRenderer>;
/** Register an event listener through LUR.E's trigger layer. */
export declare const addEventListener: (element: LureNode, type: string, handler: (event: any) => void, options?: {
    capture?: boolean;
    passive?: boolean;
}) => void;
/** Forget an event listener. */
export declare const removeEventListener: (element: LureNode, type: string, handler: (event: any) => void) => void;
/** Remove an attribute from a node and the DOM. */
export declare const removeAttribute: (node: LureNode, name: string) => void;
export default lureSolidOptions;
//# sourceMappingURL=renderer.d.ts.map