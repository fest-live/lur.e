export type ClipboardDataType = "text" | "html" | "image" | "blob";
export interface ClipboardWriteOptions {
    type?: ClipboardDataType;
    mimeType?: string;
    fallbackToLegacy?: boolean;
    showFeedback?: boolean;
    /** If true, don't show error toast on failure (for background operations) */
    silentOnError?: boolean;
}
export interface ClipboardResult {
    ok: boolean;
    data?: unknown;
    error?: string;
    method?: "clipboard-api" | "legacy" | "broadcast" | "offscreen";
}
/**
 * Convert data to string safely
 */
export declare const toText: (data: unknown) => string;
/**
 * Write text to clipboard using modern API
 */
export declare const writeText: (text: string) => Promise<ClipboardResult>;
/**
 * Write HTML content to clipboard (with text fallback)
 */
export declare const writeHTML: (html: string, plainText?: string) => Promise<ClipboardResult>;
/**
 * Write image to clipboard
 */
export declare const writeImage: (blob: Blob | string) => Promise<ClipboardResult>;
/**
 * Read text from clipboard
 */
export declare const readText: () => Promise<ClipboardResult>;
/**
 * Unified copy function with automatic type detection
 */
export declare const copy: (data: unknown, options?: ClipboardWriteOptions) => Promise<ClipboardResult>;
/**
 * Request clipboard operation via broadcast (for service worker → client)
 */
export declare const requestCopy: (data: unknown, options?: ClipboardWriteOptions) => void;
/**
 * Listen for clipboard operation requests
 */
export declare const listenForClipboardRequests: () => (() => void);
/**
 * Initialize clipboard listener for receiving copy requests
 */
export declare const initClipboardReceiver: () => (() => void);
/**
 * Check if clipboard API is available
 */
export declare const isClipboardAvailable: () => boolean;
/**
 * Check if clipboard write is available
 */
export declare const isClipboardWriteAvailable: () => boolean;
/**
 * Check if running in Chrome extension context
 */
export declare const isChromeExtension: () => boolean;
export interface CRXCopyOptions {
    tabId?: number;
    /** Optional fallback function for offscreen document copy */
    offscreenFallback?: (data: unknown) => Promise<boolean>;
}
/**
 * Request copy via Chrome extension message (for CRX service worker → content script)
 * Falls back to offscreen document or BroadcastChannel if content script fails
 */
export declare const requestCopyViaCRX: (data: unknown, tabIdOrOptions?: number | CRXCopyOptions) => Promise<ClipboardResult>;
/**
 * COPY_HACK - Legacy API for Chrome extension clipboard operations
 * Now delegates to unified Clipboard module
 */
export declare const COPY_HACK: (data: unknown) => Promise<boolean>;
/**
 * Copy with result - returns full ClipboardResult for more control
 */
export declare const copyWithResult: (data: unknown) => Promise<ClipboardResult>;
declare const _default: {
    copy: (data: unknown, options?: ClipboardWriteOptions) => Promise<ClipboardResult>;
    writeText: (text: string) => Promise<ClipboardResult>;
    writeHTML: (html: string, plainText?: string) => Promise<ClipboardResult>;
    writeImage: (blob: Blob | string) => Promise<ClipboardResult>;
    readText: () => Promise<ClipboardResult>;
    toText: (data: unknown) => string;
    request: (data: unknown, options?: ClipboardWriteOptions) => void;
    requestViaCRX: (data: unknown, tabIdOrOptions?: number | CRXCopyOptions) => Promise<ClipboardResult>;
    listen: () => (() => void);
    init: () => (() => void);
    isAvailable: () => boolean;
    isWriteAvailable: () => boolean;
    isChromeExtension: () => boolean;
};
export default _default;
export interface ClipboardProvider {
    onCopy?(ev: ClipboardEvent): void | boolean;
    onCut?(ev: ClipboardEvent): void | boolean;
    onPaste?(ev: ClipboardEvent): void | boolean;
}
export declare const initGlobalClipboard: () => void;
//# sourceMappingURL=Clipboard.d.ts.map