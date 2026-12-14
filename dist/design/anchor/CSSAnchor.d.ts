export declare class CSSAnchor {
    source: HTMLElement;
    anchorId: string;
    constructor(source: HTMLElement);
    connectElement(connect: HTMLElement, { placement, zIndexShift, inset, size, transformOrigin, }: {
        placement?: string | undefined;
        zIndexShift?: number | undefined;
        inset?: number | undefined;
        size?: string | undefined;
        transformOrigin?: string | undefined;
    }): this;
    connectWithContainerQuery(connect: HTMLElement, { placement, containerQuery, fallbackPlacement, zIndexShift, inset, size, }: {
        placement?: string | undefined;
        containerQuery?: string | undefined;
        fallbackPlacement?: string | undefined;
        zIndexShift?: number | undefined;
        inset?: number | undefined;
        size?: string | undefined;
    }): () => void | undefined;
}
export declare const makeAnchorElement: (anchorElement: HTMLElement) => any;
//# sourceMappingURL=CSSAnchor.d.ts.map