/*
 * Filename: astro-client.ts
 * FullPath: modules/projects/lur.e/src/lure/astro/astro-client.ts
 * FIND:lure-astro
 * TAG:lure,astro,client
 * WHY: Astro client entrypoint for LUR.E islands.
 * INVARIANT: hydration REPLACES the server markup with a fresh LUR.E tree —
 *            the island is mounted by LUR.E itself, so the reactive DOM model
 *            (M / Q / bindings) stays authoritative. The server HTML is only a
 *            placeholder for the pre-hydration paint.
 *
 * Reference: https://docs.astro.build/en/reference/renderer-reference/
 */

/** Attribute the server renderer writes on a hydratable island. */
export const LURE_ASTRO_ATTR = "data-lure-astro";

type AstroSlotMap = Record<string, string>;

/**
 * Astro client entrypoint.
 *
 * @param element - the island root element Astro hands over
 * @returns an async hydrator that mounts the component
 */
const hydrate = (element: HTMLElement) => async (
    Component: any,
    props: Record<string, any>,
    slots: AstroSlotMap,
    options?: { client?: string },
) => {
    if (!element) return;

    const slotHtml = slots?.default ?? "";
    const merged = { ...(props ?? {}) };
    if (slotHtml) merged.children = merged.children ?? slotHtml;

    let tree: any = null;
    try {
        tree = Component(merged);
    } catch (error) {
        console.error("[fest/lure] Astro hydration failed:", error);
        return;
    }

    // INVARIANT: `client:only` has no server markup to keep; other directives
    // replace the placeholder so LUR.E owns the subtree.
    if (options?.client === "only") {
        element.innerHTML = "";
    }

    const node = unwrapNode(tree);
    if (!node) return;

    element.replaceChildren(node);

    // Astro dispatches `astro:unmount` before removing an island.
    element.addEventListener("astro:unmount", () => {
        try { node.remove(); } catch { /* already detached */ }
    }, { once: true });
};

/**
 * Unwrap a LUR.E tree to its DOM node.
 *
 * WHY: LUR.E returns reactive proxies (`Q` wrappers) whose real element lives
 * under `.element`. The DOM APIs need the element, not the proxy.
 */
const unwrapNode = (value: any): Node | null => {
    if (value == null) return null;
    if (typeof value === "string" || typeof value === "number") {
        return document.createTextNode(String(value));
    }
    const element = value?.element ?? value;
    if (element instanceof Node) return element;
    // A DocumentFragment-like container: append its children.
    if (element?.childNodes?.length) {
        const fragment = document.createDocumentFragment();
        fragment.append(...Array.from(element.childNodes));
        return fragment;
    }
    return null;
};

export default hydrate;
