/*
 * Filename: renderer.ts
 * FullPath: modules/projects/lur.e/src/lure/solid/renderer.ts
 * FIND:lure-solid
 * TAG:lure,solid,custom-renderer
 * WHY: Solid custom renderer over the shared LUR.E node set.
 * INVARIANT: `RendererOptions` is a PLAIN OBJECT and has NO dependency on
 *            Solid — it is what `@solidjs/universal`'s `createRenderer()`
 *            consumes. `createLureSolidRenderer()` wires it up and needs the
 *            optional peer.
 * INVARIANT: all node behaviour lives in `../render/nodes` — this file only
 *            maps Solid's contract onto it.
 *
 * Reference: https://www.npmjs.com/package/@solidjs/universal
 */

import {
    addNodeListener,
    attachNode,
    createElementNode,
    createSentinelNode,
    createTextNode,
    detachNode,
    detachNodes,
    removeNodeAttribute,
    removeNodeListener,
    setNodeText,
    writeNodeAttribute,
    type LureNode,
} from "../render/nodes";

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
export const lureSolidOptions = {
    /* ------------------------------- nodes ------------------------------- */

    createElement(tag: string, staticProps?: Record<string, unknown>): LureNode {
        const node = createElementNode(tag);
        if (staticProps) {
            for (const [name, value] of Object.entries(staticProps)) {
                node.attributes.set(name, value);
                writeNodeAttribute(node, name, value);
            }
        }
        return node;
    },

    createTextNode(value: string): LureNode {
        return createTextNode(value);
    },

    /** An invisible anchor marker — Solid uses sentinels for `insert` anchors. */
    createSentinel(): LureNode {
        return createSentinelNode();
    },

    replaceText(textNode: LureNode, value: string): void {
        setNodeText(textNode, value);
    },

    isTextNode(node: LureNode): boolean {
        return node.kind === "text";
    },

    /* ----------------------------- properties ---------------------------- */

    /**
     * Set one property / attribute.
     *
     * INVARIANT: Solid passes the previous value as `prev` so a renderer can
     * skip a redundant write. LUR.E writes through `writeNodeAttribute`, which
     * already binds a reactive value and removes on `null`.
     */
    setProperty<T>(node: LureNode, name: string, value: T, _prev?: T): void {
        node.attributes.set(name, value);
        writeNodeAttribute(node, name, value);
    },

    /* -------------------------------- tree ------------------------------- */

    /**
     * Insert `node` into `parent` before `anchor` (or at the end).
     *
     * INVARIANT: a node that is already in a tree is MOVED — Solid reorders
     * with `insertNode`.
     */
    insertNode(parent: LureNode, node: LureNode, anchor?: LureNode): void {
        attachNode(parent, node, anchor ?? null);
    },

    /** Remove one node. INVARIANT: synchronous. */
    removeNode(_parent: LureNode, node: LureNode): void {
        detachNode(node);
    },

    /** Remove several nodes at once. */
    cleanupNodes(_parent: LureNode, nodes: LureNode[]): void {
        detachNodes(nodes);
    },

    getParentNode(node: LureNode): LureNode | undefined {
        return node.parent ?? undefined;
    },

    getFirstChild(node: LureNode): LureNode | undefined {
        return node.children[0];
    },

    getNextSibling(node: LureNode): LureNode | undefined {
        const siblings = node.parent?.children ?? [];
        const index = siblings.indexOf(node);
        return index >= 0 ? siblings[index + 1] : undefined;
    },
};

/* ------------------------------------------------------------------------- *
 * Wiring to @solidjs/universal
 * ------------------------------------------------------------------------- */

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
export const createLureSolidRenderer = async (
    createRenderer?: (options: typeof lureSolidOptions) => LureSolidRenderer,
): Promise<LureSolidRenderer> => {
    const factory = createRenderer ?? (await import("@solidjs/universal")).createRenderer;
    return factory(lureSolidOptions) as LureSolidRenderer;
};

/* ------------------------------------------------------------------------- *
 * Events (not part of RendererOptions — exposed for host glue)
 * ------------------------------------------------------------------------- */

/** Register an event listener through LUR.E's trigger layer. */
export const addEventListener = (
    element: LureNode,
    type: string,
    handler: (event: any) => void,
    options?: { capture?: boolean; passive?: boolean },
): void => addNodeListener(element, type, handler, options);

/** Forget an event listener. */
export const removeEventListener = (
    element: LureNode,
    type: string,
    handler: (event: any) => void,
): void => removeNodeListener(element, type, handler);

/** Remove an attribute from a node and the DOM. */
export const removeAttribute = (node: LureNode, name: string): void =>
    removeNodeAttribute(node, name);

export default lureSolidOptions;
