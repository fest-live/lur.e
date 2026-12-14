/**
 * Storage Module
 *
 * Unified storage utilities for persistent state.
 * Provides wrappers for localStorage, sessionStorage, and IndexedDB.
 */
/**
 * Common storage keys used across the app
 */
export declare const StorageKeys: {
    readonly FRONTEND_CHOICE: "rs-frontend-choice";
    readonly FRONTEND_REMEMBER: "rs-frontend-choice-remember";
    readonly THEME: "rs-theme";
    readonly SETTINGS: "rs-settings";
    readonly BOOT_STYLE: "rs-boot-style";
    readonly BOOT_SHELL: "rs-boot-shell";
    /** Last-focused app window shell (JSON `{ shell, t }`); see shell-preference.ts */
    readonly BOOT_SHELL_LAST_ACTIVE: "rs-boot-shell-last-active";
    readonly BOOT_VIEW: "rs-boot-view";
    readonly BOOT_REMEMBER: "rs-boot-remember";
    readonly SHELL_CHOICE: "rs-shell-choice";
    readonly SHELL_REMEMBER: "rs-shell-remember";
    readonly WORKCENTER_STATE: "rs-workcenter-state";
    readonly VIEWER_STATE: "rs-viewer-state";
    readonly EDITOR_STATE: "rs-editor-state";
    readonly EXPLORER_STATE: "view-explorer-state";
    readonly EXPLORER_PATH: "view-explorer-path";
    readonly LAST_MARKDOWN: "rs-last-markdown";
    readonly HISTORY: "rs-history";
    readonly RECENT_FILES: "rs-recent-files";
    readonly AI_CONFIG: "rs-ai-config";
};
export type StorageKey = typeof StorageKeys[keyof typeof StorageKeys];
/**
 * Get item from localStorage with type safety
 */
export declare function getItem<T>(key: string, defaultValue: T): T;
/**
 * Set item in localStorage
 */
export declare function setItem<T>(key: string, value: T): boolean;
/**
 * Remove item from localStorage
 */
export declare function removeItem(key: string): boolean;
/**
 * Get raw string from localStorage
 */
export declare function getString(key: string, defaultValue?: string): string;
/**
 * Set raw string to localStorage
 */
export declare function setString(key: string, value: string): boolean;
/**
 * Check if localStorage is available
 */
export declare function isLocalStorageAvailable(): boolean;
/**
 * Get item from sessionStorage
 */
export declare function getSessionItem<T>(key: string, defaultValue: T): T;
/**
 * Set item in sessionStorage
 */
export declare function setSessionItem<T>(key: string, value: T): boolean;
/**
 * Remove item from sessionStorage
 */
export declare function removeSessionItem(key: string): boolean;
/**
 * Get value from IndexedDB
 */
export declare function getIDBItem<T>(key: string): Promise<T | null>;
/**
 * Set value in IndexedDB
 */
export declare function setIDBItem<T>(key: string, value: T): Promise<boolean>;
/**
 * Remove value from IndexedDB
 */
export declare function removeIDBItem(key: string): Promise<boolean>;
/**
 * IndexedDB wrapper for structured object storage
 */
export declare class IDBStorage {
    private dbName;
    private storeName;
    private db;
    constructor(dbName: string, storeName: string);
    open(): Promise<IDBDatabase>;
    get<T>(id: string): Promise<T | null>;
    set<T extends object>(id: string, value: T): Promise<void>;
    delete(id: string): Promise<void>;
    getAll<T>(): Promise<T[]>;
    clear(): Promise<void>;
    close(): void;
}
/** WorkCenter data storage */
export declare const workCenterStorage: IDBStorage;
/** History entries storage */
export declare const historyStorage: IDBStorage;
/** Settings/config storage */
export declare const settingsStorage: IDBStorage;
export * from "./content-addressed-store";
//# sourceMappingURL=index.d.ts.map