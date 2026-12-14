/**
 * Content-addressed OPFS storage for durable local application state.
 *
 * FIND:opfs-content-store
 * WHY: A manifest can safely reference immutable blobs without serializing
 * File data into localStorage or duplicating equal clipboard/drop payloads.
 */
export type StoredBlobRef = {
    hash: string;
    path: string;
    name: string;
    type: string;
    size: number;
    lastModified: number;
};
export interface ContentStoreBackend {
    read(path: string): Promise<Blob | null>;
    write(path: string, data: Blob | string): Promise<void>;
    removeTree(prefix: string): Promise<void>;
}
export interface ContentAddressedStore {
    put(file: File): Promise<StoredBlobRef>;
    get(ref: StoredBlobRef): Promise<File | null>;
    readJson<T>(path: string): Promise<T | null>;
    writeJson(path: string, value: unknown): Promise<void>;
    clear(prefix?: string): Promise<void>;
}
/** SHA-256 file identity, stable across filename and MIME changes. */
export declare const hashBlob: (blob: Blob) => Promise<string>;
/**
 * Creates an isolated blob/manifest store under an OPFS namespace.
 *
 * `backend` exists for deterministic tests and must implement the same
 * namespace behavior as the native OPFS bridge.
 */
export declare const createContentAddressedStore: (namespace: string, backend?: ContentStoreBackend) => ContentAddressedStore;
//# sourceMappingURL=content-addressed-store.d.ts.map