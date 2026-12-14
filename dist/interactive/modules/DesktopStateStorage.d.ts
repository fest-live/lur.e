/**
 * Versioned JSON persistence for the orient-layer speed dial / desktop grid.
 * - Main key: canonical layout + items
 * - Draft key: debounced snapshot while dragging (crash recovery if main never flushed)
 */
export declare const DESKTOP_MAIN_KEY = "cw-oriented-desktop-layout-v1";
export declare const DESKTOP_DRAFT_KEY = "cw-oriented-desktop-layout-v1.draft";
export type DesktopPersistFile = {
    v: 2;
    updatedAt: string;
    columns: number;
    rows: number;
    items: unknown[];
};
/** Encode grid state as compact JSON (ISO timestamp for debugging / sync). */
export declare function encodeDesktopState(columns: number, rows: number, items: unknown[]): string;
/**
 * Decode persisted JSON. Accepts v2 envelope or legacy flat `{ columns, rows, items }`.
 */
export declare function decodeDesktopState(raw: string): DesktopPersistFile | null;
export declare function loadDesktopRaw(): string | null;
/** Write main snapshot and drop draft (commit). */
export declare function persistDesktopMain(columns: number, rows: number, items: unknown[]): void;
/** Intermediate snapshot only (e.g. while dragging). */
export declare function persistDesktopDraft(columns: number, rows: number, items: unknown[]): void;
export declare function clearDesktopDraft(): void;
//# sourceMappingURL=DesktopStateStorage.d.ts.map