/** Only external public http(s) hosts get an auto favicon ref. */
export declare const isExternalHttpHrefForFavicon: (href: string, baseHref?: string) => boolean;
/** Strip scheme prefix for JSON (`S` = https, `H` = http, `R` = other e.g. mailto). */
export declare const packHrefInline: (href: string) => string;
export declare const unpackHrefInline: (packed: string) => string;
export declare const hostnameToFaviconRef: (hostname: string) => string;
export declare const faviconUrlForHostname: (hostname: string) => string;
/** Favicon ref for an href, or "" when the link is local / view-path / non-http. */
export declare const faviconRefForHref: (href: string, baseHref?: string) => string;
/**
 * Normalize payload from JSON/import: never keep base64/blob; collapse Google favicon URLs to `g:`.
 * WHY: drop persisted `g:192.168.x.x` / same-host refs that blanked tiles after Open-link edits.
 */
export declare const normalizeIconSrcFromPayload: (iconSrcRaw: unknown, hrefRaw: unknown, action: string) => string;
/** Value safe to assign to `<img src>` (never data:/blob:). */
export declare const expandIconSrcForDom: (stored: string) => string;
/** Shrink icon field before JSON.stringify / localStorage. */
export declare const compactIconSrcForStorage: (iconSrc: string, action: string | undefined, href: string | undefined) => string;
/** Compact single-item clipboard / debug (no pretty-print, short keys, packed href). */
export declare const ITEM_COMPACT_KIND = "cw-sdi";
export type DesktopItemLike = {
    id: string;
    label: string;
    icon: string;
    iconSrc?: string;
    viewId: string;
    cell: [number, number];
    action?: string;
    href?: string;
    shape?: string;
};
export declare const serializeDesktopItemCompact: (item: DesktopItemLike) => string;
export declare const parseDesktopItemCompact: (raw: unknown) => Record<string, unknown> | null;
//# sourceMappingURL=DesktopItemIconCodec.d.ts.map