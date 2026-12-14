/**
 * BackNavigation - Priority-based back gesture/button navigation manager
 *
 * Handles mobile/browser back gestures/buttons for closing:
 * - Context menus (highest priority)
 * - Modal dialogs
 * - Sidebars/overlays
 * - Tasks/views (lowest priority)
 *
 * Usage:
 * 1. Register closable elements/callbacks with priority
 * 2. On back navigation, closes the highest priority active element first
 * 3. Supports custom close handlers and visibility checks
 */
export declare enum ClosePriority {
    CONTEXT_MENU = 100,
    DROPDOWN = 90,
    MODAL = 80,
    DIALOG = 70,
    SIDEBAR = 60,
    OVERLAY = 50,
    PANEL = 40,
    TOAST = 30,
    TASK = 20,
    VIEW = 10,
    DEFAULT = 0
}
export interface CloseableEntry {
    hashId?: string;
    id: string;
    priority: ClosePriority | number;
    isActive: (view?: string) => boolean;
    close: (view?: string) => boolean | void;
    element?: WeakRef<HTMLElement> | null;
    group?: string;
}
interface BackNavigationOptions {
    preventDefaultNavigation?: boolean;
    pushInitialState?: boolean;
    skipPopstateHandler?: boolean;
    debug?: boolean;
}
export declare let ignoreNextPopState: boolean;
export declare const setIgnoreNextPopState: (value: boolean) => void;
export declare const getIgnoreNextPopState: () => boolean;
/**
 * Register a closeable element/callback with the back navigation system
 */
export declare const registerCloseable: (entry: Omit<CloseableEntry, "id"> & {
    id?: string;
}) => (() => void);
/**
 * Unregister a closeable by ID
 */
export declare const unregisterCloseable: (id: string) => boolean;
/**
 * Get all active closeables sorted by priority (highest first)
 */
export declare const getActiveCloseables: (view?: string) => CloseableEntry[];
/**
 * Get the highest priority active closeable
 */
export declare const getActiveCloseable: (view?: string) => CloseableEntry | null;
/**
 * Attempt to close the highest priority active closeable
 * @returns true if something was closed, false otherwise
 */
export declare const closeHighestPriority: (view?: string) => CloseableEntry | null;
/**
 * Close all active closeables in a specific group
 */
export declare const closeByGroup: (group: string) => number;
/**
 * Check if any closeable is currently active
 */
export declare const hasActiveCloseable: (view?: string) => boolean;
/**
 * Initialize back navigation handling
 */
export declare const initBackNavigation: (opts?: BackNavigationOptions) => (() => void);
/**
 * Register a context menu as closeable
 */
export declare const registerContextMenu: (element: HTMLElement, visibleRef: {
    value: boolean;
}, onClose?: () => void) => (() => void);
/**
 * Register a modal dialog as closeable
 */
export declare const registerModal: (element: HTMLElement, isActiveCheck?: () => boolean, onClose?: () => void) => (() => void);
/**
 * Register a sidebar as closeable
 */
export declare const registerSidebar: (element: HTMLElement, openedRef: {
    value: any;
}, onClose?: () => void) => (() => void);
/**
 * Register an overlay/panel as closeable
 */
export declare const registerOverlay: (element: HTMLElement, isActiveCheck: () => boolean, onClose: () => void, priority?: ClosePriority) => (() => void);
/**
 * Create a modal backdrop with back navigation support
 * Wraps an existing modal creation pattern
 */
export declare const createBackNavigableModal: (content: HTMLElement | DocumentFragment, options?: {
    backdropClass?: string;
    closeOnBackdropClick?: boolean;
    closeOnEscape?: boolean;
    onClose?: () => void;
}) => {
    element: HTMLElement;
    close: () => void;
    unregister: () => void;
};
declare const _default: {
    register: (entry: Omit<CloseableEntry, "id"> & {
        id?: string;
    }) => (() => void);
    unregister: (id: string) => boolean;
    init: (opts?: BackNavigationOptions) => (() => void);
    close: (view?: string) => CloseableEntry | null;
    hasActive: (view?: string) => boolean;
    getActive: (view?: string) => CloseableEntry | null;
    getAllActive: (view?: string) => CloseableEntry[];
    closeByGroup: (group: string) => number;
    registerContextMenu: (element: HTMLElement, visibleRef: {
        value: boolean;
    }, onClose?: () => void) => (() => void);
    registerModal: (element: HTMLElement, isActiveCheck?: () => boolean, onClose?: () => void) => (() => void);
    registerSidebar: (element: HTMLElement, openedRef: {
        value: any;
    }, onClose?: () => void) => (() => void);
    registerOverlay: (element: HTMLElement, isActiveCheck: () => boolean, onClose: () => void, priority?: ClosePriority) => (() => void);
    createBackNavigableModal: (content: HTMLElement | DocumentFragment, options?: {
        backdropClass?: string;
        closeOnBackdropClick?: boolean;
        closeOnEscape?: boolean;
        onClose?: () => void;
    }) => {
        element: HTMLElement;
        close: () => void;
        unregister: () => void;
    };
    ClosePriority: typeof ClosePriority;
};
export default _default;
//# sourceMappingURL=BackNavigation.d.ts.map