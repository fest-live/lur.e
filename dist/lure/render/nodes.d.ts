export type LureNodeKind = "fragment" | "element" | "text" | "comment";
/** A listener registered through a renderer adapter. */
export type LureListener = {
    handler: (event: any) => void;
    options?: {
        capture?: boolean;
        passive?: boolean;
    };
};
/**
 * A node of the LUR.E node set.
 *
 * WHY a wrapper instead of the raw DOM node: an adapter needs a place to keep
 * its own bookkeeping (the attributes it has bound, the listeners it has
 * registered, the disposers it must run) next to the materialised DOM node.
 */
export type LureNode = {
    kind: LureNodeKind;
    /** Tag name — elements only. */
    name?: string;
    /** Text / comment payload. */
    data?: string;
    parent: LureNode | null;
    children: LureNode[];
    /** Attributes exactly as the framework passed them (never stringified here). */
    attributes: Map<string, any>;
    /** Listeners registered through an adapter. */
    listeners: Map<string, Set<LureListener>>;
    /** The materialised DOM node (LUR.E-owned). */
    dom: any;
    /** Disposers for the LUR.E bindings attached to this node. */
    disposers: Array<() => void>;
};
/** Create an empty node of the given kind. */
export declare const makeNode: (kind: LureNodeKind, dom?: any) => LureNode;
/** Unwrap a LUR.E proxy / wrapper down to the real DOM node. */
export declare const domOf: (node: LureNode | null | undefined) => any;
export declare const createFragmentNode: () => LureNode;
export declare const createElementNode: (name: string) => LureNode;
export declare const createTextNode: (data: string) => LureNode;
export declare const createCommentNode: (data: string) => LureNode;
/** An invisible marker node — used as an anchor by frameworks that need one. */
export declare const createSentinelNode: () => LureNode;
/** Update the payload of a text / comment node. */
export declare const setNodeText: (node: LureNode, text: string) => void;
/** Write one attribute through LUR.E. */
export declare const writeNodeAttribute: (node: LureNode, name: string, value: any) => void;
/** Remove an attribute from the node set and the DOM. */
export declare const removeNodeAttribute: (node: LureNode, name: string) => void;
/**
 * Insert `node` into `parent` before `anchor` (or at the end).
 *
 * INVARIANT: a node that is already in a tree is MOVED, not copied.
 * INVARIANT: this only moves ONE node — an adapter that inserts a fragment
 *            must splice its children first (see `insertChildren`).
 */
export declare const attachNode: (parent: LureNode, node: LureNode, anchor: LureNode | null) => void;
/**
 * Insert several nodes into `parent` before `anchor` (or at the end).
 *
 * Used for a fragment insert: the adapter splices the fragment's children
 * out and hands them here, which leaves the fragment empty.
 */
export declare const insertChildren: (parent: LureNode, nodes: LureNode[], anchor: LureNode | null) => void;
/**
 * Remove a node from its parent and release its bindings.
 *
 * INVARIANT: SYNCHRONOUS — the node is detached from the node set and the DOM
 * before this returns.
 */
export declare const detachNode: (node: LureNode) => void;
/** Release every LUR.E binding attached to a node. */
export declare const disposeNode: (node: LureNode) => void;
/** Remove several nodes at once (an adapter's `cleanupNodes`). */
export declare const detachNodes: (nodes: LureNode[]) => void;
/**
 * Register a listener through LUR.E's trigger layer.
 *
 * WHY: `bindTriggerHandlers` owns modifier handling (`once`, `debounce`,
 * `capture`, `passive`, …), so a framework's event attribute gets LUR.E's
 * trigger semantics for free.
 */
export declare const addNodeListener: (node: LureNode, type: string, handler: (event: any) => void, options?: {
    capture?: boolean;
    passive?: boolean;
}) => void;
/**
 * Forget a listener.
 *
 * INVARIANT: frameworks do NOT call this when an element is removed — an
 * element and its listeners are discarded together — so the LUR.E disposer
 * stays until `detachNode` releases it.
 */
export declare const removeNodeListener: (node: LureNode, type: string, handler: (event: any) => void) => void;
//# sourceMappingURL=nodes.d.ts.map