/*
 * Filename: astro-server.ts
 * FullPath: modules/projects/lur.e/src/lure/astro/astro-server.ts
 * FIND:lure-astro
 * TAG:lure,astro,ssr
 * WHY: Astro server entrypoint for LUR.E islands.
 * INVARIANT: the DOM model stays LUR.E's — `E` / `H` / `M` / `Q` semantics are
 *            untouched. This file only SERIALIZES a LUR.E tree to HTML and
 *            ships the state needed to rebuild it in the browser.
 * INVARIANT: no DOM is required on the server. The renderer works on a plain
 *            object tree, so it runs in Node / Astro SSR without jsdom.
 *
 * Reference: https://docs.astro.build/en/reference/renderer-reference/
 */

export type AstroSlotMap = Record<string, string>;

export type LureRenderOptions = {
    /** Serialize reactive state so the client can restore the same tree. */
    transferState?: boolean;
};

/* ------------------------------------------------------------------------- *
 * LUR.E tree shapes
 * ------------------------------------------------------------------------- */

/** A LUR.E node description produced by {@link describeLureTree}. */
export type LureNode = {
    /** Tag name, or `#text` / `#comment` for non-element nodes. */
    tag: string;
    /** Attributes to emit. */
    attrs: Record<string, string>;
    /** Child nodes. */
    children: LureNode[];
    /** Text payload for `#text`. */
    text?: string;
};

const TEXT_TAG = "#text";
const COMMENT_TAG = "#comment";

/* ------------------------------------------------------------------------- *
 * Serialization
 * ------------------------------------------------------------------------- */

const escapeText = (value: string): string =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");

const escapeAttr = (value: string): string =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;");

const VOID_TAGS = new Set([
    "area", "base", "br", "col", "embed", "hr", "img", "input",
    "link", "meta", "param", "source", "track", "wbr",
]);

/** Serialize a described LUR.E tree to HTML. */
export const serializeLureTree = (node: LureNode): string => {
    if (!node) return "";
    if (node.tag === TEXT_TAG) return escapeText(node.text ?? "");
    if (node.tag === COMMENT_TAG) return `<!--${node.text ?? ""}-->`;

    const tag = node.tag;
    const attrs = Object.entries(node.attrs ?? {})
        .filter(([, value]) => value != null)
        .map(([name, value]) => ` ${name}="${escapeAttr(value)}"`)
        .join("");

    if (VOID_TAGS.has(tag)) return `<${tag}${attrs}>`;

    const inner = (node.children ?? []).map(serializeLureTree).join("");
    return `<${tag}${attrs}>${inner}</${tag}>`;
};

/* ------------------------------------------------------------------------- *
 * Tree description
 * ------------------------------------------------------------------------- */

/** Read the value behind a reactive ref without importing `@fest-lib/object`. */
const readValue = (value: any): any => {
    if (value == null) return value;
    if (typeof value !== "object") return value;
    // object.ts refs expose `value`; DOM nodes expose `element`.
    if ("element" in value && value.element != null) return value.element;
    if ("value" in value) {
        const inner = value.value;
        return inner && typeof inner === "object" && "value" in inner ? inner.value : inner;
    }
    return value;
};

const tagOf = (node: any): string => {
    const tag = String(node?.tagName ?? node?.localName ?? node?.nodeName ?? node?.tag ?? "").toLowerCase();
    return tag || "div";
};

/**
 * Describe a LUR.E tree as plain data.
 *
 * WHY: the server has no DOM. LUR.E's `E()` returns a live element (or a
 * reactive proxy of one), so the renderer walks the resulting node tree and
 * copies tag / attributes / children into plain objects.
 *
 * Two tree shapes are supported:
 * - a DOM-like node (`nodeType`, `tagName`, `attributes`, `childNodes`), and
 * - a plain descriptor (`tag`, `attrs`, `children`) — what a LUR.E component
 *   returns when it builds its tree without a DOM.
 */
export const describeLureTree = (root: any): LureNode => {
    const node = readValue(root);

    if (node == null) return { tag: TEXT_TAG, attrs: {}, children: [], text: "" };

    if (typeof node === "string" || typeof node === "number") {
        return { tag: TEXT_TAG, attrs: {}, children: [], text: String(node) };
    }

    // Plain descriptor shape: { tag, attrs, children }.
    const isPlainDescriptor =
        !node.nodeType && typeof node.tag === "string" && !node.childNodes;
    if (isPlainDescriptor) {
        const attrs: Record<string, string> = {};
        for (const [name, value] of Object.entries(node.attrs ?? {})) {
            if (value != null) attrs[name] = String(value);
        }
        const children = (node.children ?? []).map((child: any) => describeLureTree(child));
        return { tag: String(node.tag).toLowerCase(), attrs, children };
    }

    // DocumentFragment / element-like: walk children.
    const nodeType = node.nodeType;
    if (nodeType === 3) {
        return { tag: TEXT_TAG, attrs: {}, children: [], text: String(node.data ?? node.textContent ?? "") };
    }
    if (nodeType === 8) {
        return { tag: COMMENT_TAG, attrs: {}, children: [], text: String(node.data ?? "") };
    }

    const attrs: Record<string, string> = {};
    const rawAttrs = node.attributes ?? node.getAttributeNames?.() ?? [];
    if (Array.isArray(rawAttrs)) {
        for (const name of rawAttrs) {
            const value = node.getAttribute?.(name);
            if (value != null) attrs[name] = String(value);
        }
    } else if (rawAttrs && typeof rawAttrs.length === "number") {
        for (let i = 0; i < rawAttrs.length; i++) {
            const attr = rawAttrs[i];
            if (attr?.name) attrs[attr.name] = String(attr.value ?? "");
        }
    }

    const children: LureNode[] = [];
    const childNodes = node.childNodes ?? [];
    for (let i = 0; i < (childNodes?.length ?? 0); i++) {
        children.push(describeLureTree(childNodes[i]));
    }

    return { tag: tagOf(node), attrs, children };
};

/* ------------------------------------------------------------------------- *
 * Astro renderer
 * ------------------------------------------------------------------------- */

/** Marker that identifies a LUR.E component to the Astro renderer. */
export const LURE_ASTRO_MARKER = "__festLureAstro";

/**
 * Wrap a LUR.E component so the Astro renderer recognises it.
 *
 * INVARIANT: the wrapper keeps the original call signature — `Component(props)`
 * still builds the same LUR.E tree.
 */
export const lureComponent = <T extends (...args: any[]) => any>(component: T): T => {
    const wrapped = ((props: any) => component(props)) as T & Record<string, unknown>;
    wrapped[LURE_ASTRO_MARKER] = true;
    (wrapped as any).displayName = component.name || "LureComponent";
    return wrapped;
};

export const isLureComponent = (component: any): boolean =>
    typeof component === "function" && component[LURE_ASTRO_MARKER] === true;

type AstroComponentMetadata = {
    displayName?: string;
    hydrate?: string;
    [key: string]: any;
};

/**
 * Astro server entrypoint.
 *
 * Renders a LUR.E component to static markup. Slots are injected as the
 * component's `children` — the same slot shape LUR.E's `E()` understands.
 */
const renderer = {
    name: "@fest-lib/lure",

    async check(Component: any, _props: any, _slots: any, _metadata?: AstroComponentMetadata) {
        return isLureComponent(Component);
    },

    async renderToStaticMarkup(
        Component: any,
        props: Record<string, any>,
        slots: AstroSlotMap,
        metadata?: AstroComponentMetadata,
    ): Promise<{ html: string; attrs?: Record<string, string> }> {
        const willHydrate = !!metadata?.hydrate;

        // Slot HTML is pre-rendered by Astro; feed it to LUR.E as a raw child.
        const slotHtml = slots?.default ?? "";
        const merged = { ...(props ?? {}) };
        if (slotHtml) {
            merged.children = merged.children ?? slotHtml;
        }

        let html = "";
        try {
            const tree = Component(merged);
            const described = describeLureTree(tree);
            html = serializeLureTree(described);
        } catch (error) {
            // WHY: a failing island must not take the whole page down.
            console.error("[fest/lure] Astro render failed:", error);
            html = "";
        }

        const attrs: Record<string, string> = {};
        if (willHydrate) {
            attrs["data-lure-astro"] = metadata?.displayName || Component?.displayName || "lure";
        }

        return { html, attrs };
    },

    supportsAstroStaticSlot: false,
};

export default renderer;
