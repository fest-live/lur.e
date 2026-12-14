/**
 * Shared mount and back-navigation contract for transient UI overlays.
 * This module deliberately discovers shell hosts by data attribute so LUR.E
 * stays below fl.ui and subsystem in the import hierarchy.
 */
import { ClosePriority } from "../../interactive/tasking/BackNavigation";
export type OverlayHostDocument = Pick<Document, "body" | "querySelector">;
export type ResolveOverlayHostOptions = {
    host?: HTMLElement | null;
    document?: OverlayHostDocument | null;
};
/**
 * Resolve the most specific host available to the current document.
 * INVARIANT: callers may always override discovery with an explicit host.
 */
export declare const resolveOverlayHost: ({ host, document: documentLike, }?: ResolveOverlayHostOptions) => HTMLElement | null;
export type TransientOverlayKind = "context-menu" | "dropdown" | "modal" | "dialog" | "sidebar" | "overlay" | "panel" | "toast";
export type TransientOverlayOptions = {
    id?: string;
    kind: TransientOverlayKind;
    element?: HTMLElement | null;
    isActive?: () => boolean;
    close: () => boolean | void;
    priority?: ClosePriority | number;
    group?: string;
};
/**
 * Register a closeable overlay without initializing or otherwise changing the
 * application's global back-navigation policy. Returns an idempotent disposer.
 */
export declare const registerTransientOverlay: ({ id, kind, element, isActive, close, priority, group, }: TransientOverlayOptions) => (() => void);
//# sourceMappingURL=OverlayHost.d.ts.map