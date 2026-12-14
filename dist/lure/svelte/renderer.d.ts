import { type LureNode, type LureNodeKind } from "../render/nodes";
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
export declare const lureSvelteRenderer: {
    createFragment(): LureNode;
    createElement(name: string): LureNode;
    createText(data: string): LureNode;
    createComment(data: string): LureNode;
    getNodeType(node: LureNode): LureNodeKind;
    getText(node: LureNode): string;
    setText(node: LureNode, text: string): void;
    getAttribute(element: LureNode, name: string): any;
    hasAttribute(element: LureNode, name: string): boolean;
    setAttribute(element: LureNode, name: string, value: any): void;
    removeAttribute(element: LureNode, name: string): void;
    getFirstChild(node: LureNode): LureNode | null;
    getLastChild(node: LureNode): LureNode | null;
    getNextSibling(node: LureNode): LureNode | null;
    getParent(node: LureNode): LureNode | null;
    /**
     * Insert `node` into `parent` before `anchor` (or at the end).
     *
     * INVARIANT: inserting a fragment inserts its CHILDREN and leaves the
     * fragment empty — Svelte reuses a fragment as a temporary container.
     */
    insert(parent: LureNode, node: LureNode, anchor: LureNode | null): void;
    remove(node: LureNode): void;
    addEventListener(element: LureNode, type: string, handler: (event: any) => void, options?: {
        capture?: boolean;
        passive?: boolean;
    }): void;
    removeEventListener(element: LureNode, type: string, handler: (event: any) => void, _options?: {
        capture?: boolean;
        passive?: boolean;
    }): void;
    /**
     * LUR.E content inside a DOM tree.
     *
     * WHY: a LUR.E island inside a regular Svelte app needs a container that
     * LUR.E owns. The host is `null` for the DOM.
     */
    embed({ host }: {
        host: unknown;
        parent: any;
        anchor?: any;
    }): {
        node?: any;
        container: LureNode;
        destroy: () => void;
    };
    /**
     * DOM content inside a LUR.E tree.
     *
     * WHY: HTML floating over a LUR.E surface — LUR.E creates the node that
     * represents the guest content and hands back a DOM container for it.
     */
    host({ guest }: {
        guest: unknown;
    }): {
        node: LureNode;
        container: any;
        destroy: () => void;
    };
};
/** Alias — `createRenderer()` returns its argument unchanged. */
export declare const createLureRenderer: () => typeof lureSvelteRenderer;
export default lureSvelteRenderer;
//# sourceMappingURL=renderer.d.ts.map