/**
 * FIND:idb-fs
 * TAG:opfs,idb
 * IndexedDB FileSystem-handle backend for OPFS.
 *
 * INVARIANT: handles expose the same surface as OPFS
 * (`getDirectoryHandle` / `getFileHandle` / `entries` / `removeEntry` /
 * `getFile` / `createWritable`) so `mappedRoots` can swap backends.
 *
 * WHY: OPFS is missing on some hosts, or can be turned off. Then `/user/`
 * uses this store. When OPFS stays on (default), the same store is `/idb/`.
 */
export declare const IDB_FS_ROOT = "/idb/";
export declare const OPFS_SUPPORT_KEY = "cwsp.opfs.enabled";
declare const IDB_FS_BRAND: unique symbol;
export type IdbFsKind = "file" | "directory";
export type IdbFsNode = {
    path: string;
    name: string;
    parent: string;
    kind: IdbFsKind;
    type?: string;
    lastModified?: number;
    size?: number;
    data?: Blob | ArrayBuffer;
};
export interface IdbFsStore {
    get(path: string): Promise<IdbFsNode | undefined>;
    put(node: IdbFsNode): Promise<void>;
    delete(path: string): Promise<void>;
    list(parent: string): Promise<IdbFsNode[]>;
}
type RootsRefresher = () => void;
/** OPFS.ts binds this so toggling support remounts `/user/` and `/idb/`. */
export declare const bindStorageRootsRefresher: (fn: RootsRefresher) => void;
export declare const normalizeIdbNodePath: (path: string) => string;
export declare const createMemoryIdbFsStore: () => IdbFsStore;
export declare const createIndexedDbFsStore: () => Promise<IdbFsStore>;
export declare const isIdbAvailable: () => boolean;
export declare const isOpfsCapabilityAvailable: () => boolean;
export declare const isOpfsSupportEnabled: () => boolean;
export declare const setOpfsSupportEnabled: (enabled: boolean) => void;
/** OPFS is used for `/user/` only when the API exists and support is on. */
export declare const isOpfsBackendActive: () => boolean;
export declare const isIdbFsHandle: (value: unknown) => boolean;
export declare class IdbFileHandle {
    #private;
    readonly kind: "file";
    readonly [IDB_FS_BRAND] = true;
    readonly name: string;
    constructor(store: IdbFsStore, path: string, name: string, type?: string);
    getFile(): Promise<File>;
    createWritable(): Promise<{
        write: (data: any) => Promise<void>;
        seek: (position: number) => Promise<void>;
        truncate: (size: number) => Promise<void>;
        abort: () => Promise<void>;
        close: () => Promise<void>;
    }>;
}
export declare class IdbDirectoryHandle {
    #private;
    readonly kind: "directory";
    readonly [IDB_FS_BRAND] = true;
    readonly name: string;
    constructor(store: IdbFsStore, path: string, name: string);
    getDirectoryHandle(name: string, options?: {
        create?: boolean;
    }): Promise<IdbDirectoryHandle>;
    getFileHandle(name: string, options?: {
        create?: boolean;
    }): Promise<IdbFileHandle>;
    removeEntry(name: string, options?: {
        recursive?: boolean;
    }): Promise<void>;
    entries(): AsyncGenerator<[string, IdbDirectoryHandle | IdbFileHandle]>;
    keys(): AsyncGenerator<string>;
    values(): AsyncGenerator<IdbDirectoryHandle | IdbFileHandle>;
}
export declare const getIdbRoot: (store?: IdbFsStore) => Promise<IdbDirectoryHandle | null>;
export declare const copyHandleTree: (fromHandle: any, toHandle: any) => Promise<boolean>;
export {};
//# sourceMappingURL=IdbFs.d.ts.map