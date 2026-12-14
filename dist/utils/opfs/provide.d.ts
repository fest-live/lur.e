/**
 * FIND:provide
 * TAG:idb-fs,opfs
 *
 * Virtual-FS `provide()` pieces: files, directories, and host backends.
 *
 * WHY: `provide` used to mean "OPFS `/user/` file or HTTP". Callers now need
 * `/idb/`, `/mounts/`, and Capacitor `/sdcard/` `/saf/` — plus directory
 * listings, not only `File`. Handle walking stays here so lure does not
 * import fl.ui; Explorer registers native roots via `registerProvideBackend`.
 *
 * INVARIANT: a directory result is never a `Blob`/`File`. Use
 * `isProvidedDirectory` / `asProvidedFile` at call sites that still want bytes.
 */
export type ProvideEntry = {
    name: string;
    kind: "file" | "directory";
    path: string;
};
export type ProvidedDirectory = {
    kind: "directory";
    name: string;
    path: string;
    handle?: any;
    entries: ProvideEntry[];
};
export type ProvideResult = File | FileSystemWritableFileStream | ProvidedDirectory | null;
export type ProvideBackend = {
    root: string;
    list(path: string): Promise<ProvideEntry[]>;
    readFile?(path: string): Promise<File | null>;
    writeFile?(path: string, file: File): Promise<boolean | void>;
};
export type ProvideOptions = {
    asDirectory?: boolean;
};
export declare const isProvidedDirectory: (value: unknown) => value is ProvidedDirectory;
export declare const asProvidedFile: (value: unknown) => File | null;
export declare const registerProvideBackend: (backend: ProvideBackend) => void;
export declare const unregisterProvideBackend: (root: string) => void;
export declare const matchProvideBackend: (path: string) => ProvideBackend | null;
export declare const stripProvideRootPrefix: (path: string, root: string) => string;
export declare const wantsDirectoryProvide: (path: string, options?: ProvideOptions) => boolean;
export declare const listHandleEntries: (dir: any, dirPath: string) => Promise<ProvideEntry[]>;
export declare const toProvidedDirectory: (path: string, handle: any) => Promise<ProvidedDirectory>;
export declare const provideFromHandle: (root: any, virtualPath: string, mappedRoot: string, rw?: boolean, options?: ProvideOptions) => Promise<ProvideResult>;
export declare const provideFromBackend: (backend: ProvideBackend, virtualPath: string, rw?: boolean, options?: ProvideOptions) => Promise<ProvideResult>;
//# sourceMappingURL=provide.d.ts.map