/** True for `./assets/x`, `docs/a.md` — not http(s)/blob/data/#. */
export declare const isMarkdownRelativeRef: (value: string) => boolean;
/** Keep the markdown-relative token (`./assets/x.png`) even after the browser resolved it to the PWA origin. */
export declare const originalRelFromRef: (value: string) => string;
/**
 * Main-thread `provide()` of a bound relative path (`/mounts/md-xxx/` + `./assets/logo.png`).
 * WHY: skips OPFS worker + HTTP fetch (JXL hooks those). Mapped `/mounts/` uses `walkExactFile`.
 */
export declare const provideBoundRelative: (mountRoot: string | null | undefined, originalRel: string, sourceUrl?: string | null) => Promise<File | null>;
/** `assets/logo/x.png` → also `logo/x.png`, `x.png` (picker was `assets/` or `logo/`). */
export declare const relPathCandidates: (rel: string) => string[];
export type IndexedDirFile = {
    rel: string;
    file: File;
};
/** Walk a picked folder so the viewer can resolve `./assets/…` by relative path or basename. */
export declare const indexDirectoryFiles: (dir: FileSystemDirectoryHandle, prefix?: string, depth?: number, acc?: IndexedDirFile[]) => Promise<IndexedDirFile[]>;
/** Read a markdown-relative file from a picked directory (any ancestor of the file). */
export declare const resolveFileUnderDirectory: (dir: FileSystemDirectoryHandle | null | undefined, rel: string) => Promise<File | null>;
export type AssetDirectoryPickOptions = {
    startIn?: FileSystemHandle;
    id?: string;
    mode?: "read" | "readwrite";
};
/** Chromium File System Access — pick the folder that holds images / includes. */
export declare const pickAssetDirectory: (options?: AssetDirectoryPickOptions) => Promise<FileSystemDirectoryHandle | null>;
/** Watch a handle with experimental FileSystemObserver. */
export declare const observeFileSystemHandle: (handle: FileSystemHandle, onRecords: (records: unknown[]) => void) => {
    disconnect: () => void;
} | null;
/** Map a picked directory to `/mounts/<id>/` for `provide()` + relative markdown URLs. */
export declare const mountPickedDirectory: (dir: FileSystemDirectoryHandle, prefix?: string) => string;
/** Walk a directory tree for the relative path of a file handle. */
export declare const findEntryRelPath: (dir: FileSystemDirectoryHandle, target: FileSystemFileHandle) => Promise<string | null>;
/** Relative `![](…)` / `src` / `href` refs that need a sibling folder or sidecar files. */
export declare const collectRelativeMarkdownAssetRefs: (markdown: string) => string[];
/** True when the markdown points at local assets that are not already in the transfer. */
export declare const markdownNeedsBoundDirectory: (markdown: string, sidecarNames?: string[]) => boolean;
export type BoundLaunchAssets = {
    root: string;
    virtualPath: string;
};
/**
 * Offer `showDirectoryPicker` (same user-activation as Launch Queue when possible).
 * Cancel / missing API → null; caller continues with the File body alone.
 */
export declare const bindDirectoryForLaunchedFiles: (options: {
    startIn?: FileSystemHandle;
    files: File[];
    markdownText?: string;
    filename?: string;
}) => Promise<BoundLaunchAssets | null>;
export type PickedMarkdownFile = {
    file: File;
    sidecars: File[];
    directory?: FileSystemDirectoryHandle | null;
    virtualPath?: string | null;
    handle?: FileSystemFileHandle | null;
};
/** Capacitor registers ACTION_OPEN_DOCUMENT so Open keeps a writable `/sdcard/` or `content://`. */
export type MarkdownFilePicker = () => Promise<PickedMarkdownFile | null | undefined>;
export declare const registerMarkdownFilePicker: (fn: MarkdownFilePicker | null) => void;
export declare const pickMarkdownFile: () => Promise<PickedMarkdownFile | null>;
/**
 * Folder of images / includes. Chromium FSA first; otherwise `webkitdirectory`
 * (Capacitor WebView + CRX) so relative `![](./assets/…)` can resolve from sidecars.
 */
export declare const pickSidecarDirectoryFiles: () => Promise<{
    files: File[];
    directory: FileSystemDirectoryHandle | null;
    root: string | null;
}>;
export type MarkdownSaveContent = string | Uint8Array;
export type MarkdownSaveResult = "saved" | "downloaded" | "shared" | "cancelled" | "failed";
export type MarkdownSaveOutcome = {
    result: MarkdownSaveResult;
    handle?: FileSystemFileHandle;
};
/** Write through a remembered FSA handle (no second picker when permission holds). */
export declare const writeMarkdownToHandle: (handle: FileSystemFileHandle | null | undefined, content: MarkdownSaveContent) => Promise<boolean>;
/** `showSaveFilePicker` when the browser exposes it (Web / PWA / some CRX). */
export declare const pickMarkdownSaveHandle: (filename: string) => Promise<FileSystemFileHandle | null | "cancelled">;
/**
 * Remembered FSA handle → `showSaveFilePicker` → CRX `chrome.downloads`
 * → Web Share (Capacitor) → `<a download>`.
 * WHY: Save must not re-prompt when the last picker handle is still writable.
 */
export declare const saveMarkdownDocument: (content: MarkdownSaveContent, filename: string, existingHandle?: FileSystemFileHandle | null) => Promise<MarkdownSaveOutcome>;
/** PWA FSA → CRX `chrome.downloads` → Web Share (Capacitor) → `<a download>`. */
export declare const saveMarkdownBlob: (content: MarkdownSaveContent, filename: string) => Promise<MarkdownSaveResult>;
//# sourceMappingURL=markdown-assets.d.ts.map