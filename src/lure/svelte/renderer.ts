/*
 * Filename: renderer.ts
 * FullPath: modules/projects/lur.e/src/lure/svelte/renderer.ts
 * FIND:lure-svelte
 * TAG:lure,svelte,custom-renderer
 * WHY: Svelte custom renderer over the shared LUR.E node set.
 * INVARIANT: the renderer is a PLAIN OBJECT — `createRenderer()` from
 *            `svelte/renderer` only returns its argument unchanged (it exists
 *            for type safety), so this module has NO dependency on Svelte.
 * INVARIANT: all node behaviour lives in `../render/nodes` — this file only
 *            maps Svelte's contract onto it.
 *
 * Reference: https://svelte.dev/docs/svelte/custom-renderers
 */

import {
    addNodeListener,
    attachNode,
    createCommentNode,
    createElementNode,
    createFragmentNode,
    createTextNode,
    detachNode,
    insertChildren,
    removeNodeAttribute,
    removeNodeListener,
    setNodeText,
    writeNodeAttribute,
    type LureNode,
    type LureNodeKind,
} from "../render/nodes";

/**
 * Svelte custom renderer backed by the LUR.E node set.
 *
 * @example
 * ```js
 * // vite.config.js
 * svelte({ compilerOptions: { experimental: { customRenderer: true } } })
 * ```
 *
 * ```svelte
 * <svelte:options customRenderer="@fest-lib/lure/svelte-renderer" />
 * <panel title="hello"><label>text</label></panel>
 * ```
 */
export const lureSvelteRenderer = {
    /* ------------------------------- nodes ------------------------------- */

    createFragment(): LureNode {
        return createFragmentNode();
    },

    createElement(name: string): LureNode {
        return createElementNode(name);
    },

    createText(data: string): LureNode {
        return createTextNode(data);
    },

    createComment(data: string): LureNode {
        return createCommentNode(data);
    },

    getNodeType(node: LureNode): LureNodeKind {
        return node.kind;
    },

    getText(node: LureNode): string {
        return String(node.data ?? "");
    },

    setText(node: LureNode, text: string): void {
        setNodeText(node, text);
    },

    /* ----------------------------- attributes ---------------------------- */

    getAttribute(element: LureNode, name: string): any {
        return element.attributes.get(name) ?? null;
    },

    hasAttribute(element: LureNode, name: string): boolean {
        // INVARIANT: Svelte asks this instead of checking `getAttribute` for
        // null, so an attribute may be SET and still hold `null`.
        return element.attributes.has(name);
    },

    setAttribute(element: LureNode, name: string, value: any): void {
        element.attributes.set(name, value);
        writeNodeAttribute(element, name, value);
    },

    removeAttribute(element: LureNode, name: string): void {
        removeNodeAttribute(element, name);
    },

    /* -------------------------------- tree ------------------------------- */

    getFirstChild(node: LureNode): LureNode | null {
        return node.children[0] ?? null;
    },

    getLastChild(node: LureNode): LureNode | null {
        return node.children.at(-1) ?? null;
    },

    getNextSibling(node: LureNode): LureNode | null {
        const siblings = node.parent?.children ?? [];
        const index = siblings.indexOf(node);
        return index >= 0 ? (siblings[index + 1] ?? null) : null;
    },

    getParent(node: LureNode): LureNode | null {
        return node.parent;
    },

    /**
     * Insert `node` into `parent` before `anchor` (or at the end).
     *
     * INVARIANT: inserting a fragment inserts its CHILDREN and leaves the
     * fragment empty — Svelte reuses a fragment as a temporary container.
     */
    insert(parent: LureNode, node: LureNode, anchor: LureNode | null): void {
        if (node.kind === "fragment") {
            insertChildren(parent, node.children.splice(0), anchor);
            return;
        }
        attachNode(parent, node, anchor);
    },

    remove(node: LureNode): void {
        detachNode(node);
    },

    /* ------------------------------- events ------------------------------ */

    addEventListener(
        element: LureNode,
        type: string,
        handler: (event: any) => void,
        options?: { capture?: boolean; passive?: boolean },
    ): void {
        addNodeListener(element, type, handler, options);
    },

    removeEventListener(
        element: LureNode,
        type: string,
        handler: (event: any) => void,
        _options?: { capture?: boolean; passive?: boolean },
    ): void {
        removeNodeListener(element, type, handler);
    },

    /* ------------------------------ crossings ---------------------------- */

    /**
     * LUR.E content inside a DOM tree.
     *
     * WHY: a LUR.E island inside a regular Svelte app needs a container that
     * LUR.E owns. The host is `null` for the DOM.
     */
    embed({ host }: { host: unknown; parent: any; anchor?: any }): {
        node?: any;
        container: LureNode;
        destroy: () => void;
    } {
        if (host !== null) {
            // A node of another renderer cannot be created from here.
            throw new Error("The LUR.E renderer can only be used inside the DOM");
        }
        return { container: createFragmentNode(), destroy: () => {} };
    },

    /**
     * DOM content inside a LUR.E tree.
     *
     * WHY: HTML floating over a LUR.E surface — LUR.E creates the node that
     * represents the guest content and hands back a DOM container for it.
     */
    host({ guest }: { guest: unknown }): {
        node: LureNode;
        container: any;
        destroy: () => void;
    } {
        if (guest !== null) {
            throw new Error("Only DOM content can be rendered inside a LUR.E tree");
        }
        const node = createElementNode("lure-guest-host");
        return { node, container: node.dom?.element ?? node.dom, destroy: () => {} };
    },
};

/** Alias — `createRenderer()` returns its argument unchanged. */
export const createLureRenderer = (): typeof lureSvelteRenderer => lureSvelteRenderer;

export default lureSvelteRenderer;
