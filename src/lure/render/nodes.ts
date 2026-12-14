/*
 * Filename: nodes.ts
 * FullPath: modules/projects/lur.e/src/lure/render/nodes.ts
 * FIND:lure-render
 * TAG:lure,render,svelte,solid
 * WHY: ONE LUR.E node set shared by every renderer adapter (Svelte, Solid, …).
 * INVARIANT: the node set is LUR.E's — element creation goes through `E()`,
 *            text through `T()`, events through the trigger layer. An adapter
 *            only maps its framework's contract onto these primitives.
 * INVARIANT: attach / detach are SYNCHRONOUS. LUR.E's animated `removeChild`
 *            is deliberately NOT used here: a framework that drives the tree
 *            expects the node to be gone when `remove` returns.
 */

import { E } from "../node/Bindings";
import { T, appendChild, removeChildDirectly } from "../context/Utils";
import { bindTriggerHandlers } from "../core/TriggerCore";

/* ------------------------------------------------------------------------- *
 * The node set
 * ------------------------------------------------------------------------- */

export type LureNodeKind = "fragment" | "element" | "text" | "comment";

/** A listener registered through a renderer adapter. */
export type LureListener = {
    handler: (event: any) => void;
    options?: { capture?: boolean; passive?: boolean };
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
export const makeNode = (kind: LureNodeKind, dom: any = null): LureNode => ({
    kind,
    parent: null,
    children: [],
    attributes: new Map(),
    listeners: new Map(),
    dom,
    disposers: [],
});

/** Unwrap a LUR.E proxy / wrapper down to the real DOM node. */
export const domOf = (node: LureNode | null | undefined): any => {
    const raw: any = node?.dom;
    return (raw?.element ?? raw) ?? null;
};

/* ------------------------------------------------------------------------- *
 * Factories
 * ------------------------------------------------------------------------- */

export const createFragmentNode = (): LureNode => {
    const node = makeNode("fragment");
    node.dom = typeof document !== "undefined" ? document.createDocumentFragment() : null;
    return node;
};

export const createElementNode = (name: string): LureNode => {
    const node = makeNode("element");
    node.name = String(name);
    // LUR.E owns element creation — `E` returns its reactive proxy.
    node.dom = E(String(name));
    return node;
};

export const createTextNode = (data: string): LureNode => {
    const node = makeNode("text");
    node.data = String(data ?? "");
    node.dom = T(node.data);
    return node;
};

export const createCommentNode = (data: string): LureNode => {
    const node = makeNode("comment");
    node.data = String(data ?? "");
    node.dom = typeof document !== "undefined" ? document.createComment(node.data) : null;
    return node;
};

/** An invisible marker node — used as an anchor by frameworks that need one. */
export const createSentinelNode = (): LureNode => createCommentNode("");

/** Update the payload of a text / comment node. */
export const setNodeText = (node: LureNode, text: string): void => {
    node.data = String(text ?? "");
    const dom: any = domOf(node);
    // Text and comment nodes both carry their payload on `.data`.
    if (dom && "data" in dom) dom.data = node.data;
};

/* ------------------------------------------------------------------------- *
 * Attributes
 * ------------------------------------------------------------------------- */

const REACTIVE_HOOK = Symbol.for("@subscribe");

const isReactiveValue = (value: any): boolean =>
    value != null && typeof value === "object" && !Array.isArray(value) && "value" in value;

/**
 * Bind a reactive value to an attribute.
 *
 * WHY: a framework passes raw values (numbers, objects, functions). A LUR.E
 * ref must drive the DOM, so it is subscribed to through the same observable
 * protocol `@fest-lib/object` exposes — no import of object.ts needed.
 */
const bindReactiveAttribute = (element: any, name: string, ref: any): (() => void) => {
    const apply = (value: any): void => {
        if (value == null) element.removeAttribute?.(name);
        else element.setAttribute?.(name, String(value));
    };

    apply(ref?.value);

    const hook = ref?.[REACTIVE_HOOK];
    if (typeof hook !== "function") return () => {};
    const dispose = hook((value: any) => apply(value));
    return typeof dispose === "function" ? dispose : () => {};
};

/** Write one attribute through LUR.E. */
export const writeNodeAttribute = (node: LureNode, name: string, value: any): void => {
    const element: any = domOf(node);
    if (!element) return;

    // Frameworks pass `class` / `style` as strings; they are set in one go.
    if (name === "class" || name === "style") {
        element.setAttribute?.(name, String(value ?? ""));
        return;
    }

    if (isReactiveValue(value)) {
        node.disposers.push(bindReactiveAttribute(element, name, value));
        return;
    }

    if (value == null) {
        element.removeAttribute?.(name);
        return;
    }
    if (typeof value === "function") {
        // A function-valued attribute is a property, not a string attribute.
        element[name] = value;
        return;
    }
    element.setAttribute?.(name, String(value));
};

/** Remove an attribute from the node set and the DOM. */
export const removeNodeAttribute = (node: LureNode, name: string): void => {
    node.attributes.delete(name);
    domOf(node)?.removeAttribute?.(name);
};

/* ------------------------------------------------------------------------- *
 * Tree
 * ------------------------------------------------------------------------- */

/**
 * Insert `node` into `parent` before `anchor` (or at the end).
 *
 * INVARIANT: a node that is already in a tree is MOVED, not copied.
 * INVARIANT: this only moves ONE node — an adapter that inserts a fragment
 *            must splice its children first (see `insertChildren`).
 */
export const attachNode = (parent: LureNode, node: LureNode, anchor: LureNode | null): void => {
    // Detach from the previous parent — adapters reorder with insert.
    const previous = node.parent;
    if (previous) {
        const index = previous.children.indexOf(node);
        if (index >= 0) previous.children.splice(index, 1);
        node.parent = null;
    }

    const anchorIndex = anchor ? parent.children.indexOf(anchor) : -1;
    const at = anchorIndex >= 0 ? anchorIndex : parent.children.length;
    parent.children.splice(at, 0, node);
    node.parent = parent;

    const parentDom: any = domOf(parent);
    if (!parentDom) return;
    const childDom = domOf(node);
    if (!childDom) return;

    const anchorDom = anchor ? domOf(anchor) : null;
    if (anchorDom && typeof parentDom.insertBefore === "function") {
        parentDom.insertBefore(childDom, anchorDom);
    } else {
        // LUR.E's own append keeps its lifecycle hooks in play.
        appendChild(parentDom, childDom, null, -1);
    }
};

/**
 * Insert several nodes into `parent` before `anchor` (or at the end).
 *
 * Used for a fragment insert: the adapter splices the fragment's children
 * out and hands them here, which leaves the fragment empty.
 */
export const insertChildren = (parent: LureNode, nodes: LureNode[], anchor: LureNode | null): void => {
    if (!nodes.length) return;
    // Detach first so a reorder does not shift the anchor index.
    for (const node of nodes) {
        const previous = node.parent;
        if (!previous) continue;
        const index = previous.children.indexOf(node);
        if (index >= 0) previous.children.splice(index, 1);
        node.parent = null;
    }
    let cursor = anchor;
    for (const node of nodes) {
        attachNode(parent, node, cursor);
        cursor = node;
    }
};

/**
 * Remove a node from its parent and release its bindings.
 *
 * INVARIANT: SYNCHRONOUS — the node is detached from the node set and the DOM
 * before this returns.
 */
export const detachNode = (node: LureNode): void => {
    const parent = node.parent;
    if (parent) {
        const index = parent.children.indexOf(node);
        if (index >= 0) parent.children.splice(index, 1);
        node.parent = null;
        const dom = domOf(node);
        if (dom) removeChildDirectly(domOf(parent), dom, null, -1);
    }
    disposeNode(node);
};

/** Release every LUR.E binding attached to a node. */
export const disposeNode = (node: LureNode): void => {
    for (const dispose of node.disposers.splice(0)) {
        try { dispose(); } catch { /* a stale binding must not block removal */ }
    }
};

/** Remove several nodes at once (an adapter's `cleanupNodes`). */
export const detachNodes = (nodes: LureNode[]): void => {
    for (const node of nodes) detachNode(node);
};

/* ------------------------------------------------------------------------- *
 * Events
 * ------------------------------------------------------------------------- */

/**
 * Register a listener through LUR.E's trigger layer.
 *
 * WHY: `bindTriggerHandlers` owns modifier handling (`once`, `debounce`,
 * `capture`, `passive`, …), so a framework's event attribute gets LUR.E's
 * trigger semantics for free.
 */
export const addNodeListener = (
    node: LureNode,
    type: string,
    handler: (event: any) => void,
    options?: { capture?: boolean; passive?: boolean },
): void => {
    let set = node.listeners.get(type);
    if (!set) {
        set = new Set();
        node.listeners.set(type, set);
    }
    set.add({ handler, options });

    const dom = domOf(node);
    if (!dom) return;
    const dispose = bindTriggerHandlers(dom, {
        [type]: [handler, { capture: !!options?.capture, passive: !!options?.passive }] as any,
    });
    node.disposers.push(dispose);
};

/**
 * Forget a listener.
 *
 * INVARIANT: frameworks do NOT call this when an element is removed — an
 * element and its listeners are discarded together — so the LUR.E disposer
 * stays until `detachNode` releases it.
 */
export const removeNodeListener = (
    node: LureNode,
    type: string,
    handler: (event: any) => void,
): void => {
    const set = node.listeners.get(type);
    if (!set) return;
    for (const listener of [...set]) {
        if (listener.handler === handler) set.delete(listener);
    }
    if (set.size === 0) node.listeners.delete(type);
};
