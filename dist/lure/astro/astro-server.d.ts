export type AstroSlotMap = Record<string, string>;
export type LureRenderOptions = {
    /** Serialize reactive state so the client can restore the same tree. */
    transferState?: boolean;
};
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
/** Serialize a described LUR.E tree to HTML. */
export declare const serializeLureTree: (node: LureNode) => string;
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
export declare const describeLureTree: (root: any) => LureNode;
/** Marker that identifies a LUR.E component to the Astro renderer. */
export declare const LURE_ASTRO_MARKER = "__festLureAstro";
/**
 * Wrap a LUR.E component so the Astro renderer recognises it.
 *
 * INVARIANT: the wrapper keeps the original call signature — `Component(props)`
 * still builds the same LUR.E tree.
 */
export declare const lureComponent: <T extends (...args: any[]) => any>(component: T) => T;
export declare const isLureComponent: (component: any) => boolean;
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
declare const renderer: {
    name: string;
    check(Component: any, _props: any, _slots: any, _metadata?: AstroComponentMetadata): Promise<boolean>;
    renderToStaticMarkup(Component: any, props: Record<string, any>, slots: AstroSlotMap, metadata?: AstroComponentMetadata): Promise<{
        html: string;
        attrs?: Record<string, string>;
    }>;
    supportsAstroStaticSlot: boolean;
};
export default renderer;
//# sourceMappingURL=astro-server.d.ts.map