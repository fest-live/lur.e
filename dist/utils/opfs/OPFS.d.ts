import { type ProvideOptions, type ProvideResult } from './provide';
export { asProvidedFile, isProvidedDirectory, matchProvideBackend, registerProvideBackend, unregisterProvideBackend, wantsDirectoryProvide } from './provide';
export type { ProvideBackend, ProvideEntry, ProvideOptions, ProvideResult, ProvidedDirectory } from './provide';
export declare const ensureWorker: () => Promise<any>;
export declare const directHandlers: Record<string, (payload: any) => Promise<any>>;
export declare const post: (type: string, payload?: any, transfer?: any[]) => Promise<any>;
export declare const getDir: (dest: any) => any;
export declare const imageImportDesc: {
    startIn: string;
    multiple: boolean;
    types: {
        description: string;
        accept: {
            "image/*": string[];
        };
    }[];
};
export declare const generalFileImportDesc: {
    startIn: string;
    multiple: boolean;
    types: {
        description: string;
        accept: {
            "application/*": string[];
        };
    }[];
};
export declare const mappedRoots: Map<string, () => Promise<any>>;
export declare const refreshMappedStorageRoots: () => void;
export declare const isFsDirectoryHandle: (handle: any) => boolean;
export declare const currentHandleMap: Map<string, any>;
/** Virtual Explorer / OPFS roots that `provide()` can read without HTTP. */
export declare const isVirtualFsPath: (path: string) => boolean;
export declare const matchMappedRoot: (path: string) => {
    root: string;
    resolver: () => Promise<any>;
} | null;
/**
 * WHY: `getFileHandle` hyphen-rewrites OPFS `/user/` names. Local
 * `showDirectoryPicker` trees must keep exact filenames (`My Image.png`).
 */
export declare const walkExactFile: (root: FileSystemDirectoryHandle, rel: string) => Promise<FileSystemFileHandle | null>;
/** Register a directory handle as a virtual root (`/mounts/<id>/`, etc.). */
export declare const registerDirectoryRoot: (root: string, handle: FileSystemDirectoryHandle) => void;
export declare const unregisterDirectoryRoot: (root: string) => void;
export declare const mountAsRoot: (forId: string, copyFromInternal?: boolean) => Promise<any>;
export declare const unmountAsRoot: (forId: string) => Promise<void>;
export declare function resolveRootHandle(rootHandle: any, relPath?: string): Promise<any>;
export declare function normalizePath(basePath: string | undefined, relPath: string): string;
export declare function resolvePath(rootHandle: any, relPath: string, basePath?: string): Promise<{
    rootHandle: any;
    resolvedPath: string;
}>;
export declare function handleError(logger: any, status: any, message: any): null;
export declare function defaultLogger(status: any, message: any): void;
export declare function getFileExtension(path: any): any;
export declare function detectTypeByRelPath(relPath: any): "file" | "directory";
export declare function getMimeTypeByFilename(filename: any): any;
export declare const hasFileExtension: (path: string) => boolean;
export declare function getDirectoryHandle(rootHandle: any, relPath: any, { create, basePath }?: {
    create?: boolean | undefined;
    basePath?: string | undefined;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function getFileHandle(rootHandle: any, relPath: any, { create, basePath }?: {
    create?: boolean | undefined;
    basePath?: string | undefined;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function getHandler(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<{
    type: string;
    handle: any;
} | null>;
export declare function createHandler(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<any>;
interface DirectoryState {
    mapCache: Map<string, any>;
    dirHandle: Promise<any>;
    resolvePath: string;
    observationId: string;
    refCount: number;
    cleanup: () => void;
    updateCache: () => Promise<any>;
}
export declare const directoryCacheMap: Map<string, DirectoryState>;
export declare const mayNotPromise: (pms: any, cb: (pms: any) => any, errCb?: (e: any) => any) => any;
export declare function openDirectory(rootHandle: any, relPath: any, options?: {
    create: boolean;
    basePath?: string;
}, logger?: typeof defaultLogger): any;
export declare function readFile(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function readAsObjectURL(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<string | null>;
export declare function readFileUTF8(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function writeFile(rootHandle: any, relPath: any, data: any, logger?: typeof defaultLogger): Promise<any>;
export declare function getFileWriter(rootHandle: any, relPath: any, options?: {
    create?: boolean;
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function removeFile(rootHandle: any, relPath: any, options?: {
    recursive?: boolean;
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<boolean | null>;
export declare function removeDirectory(rootHandle: any, relPath: any, options?: {
    recursive?: boolean;
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<boolean | null>;
export declare function remove(rootHandle: any, relPath: any, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger): Promise<boolean | null>;
export declare const openImageFilePicker: () => Promise<FileSystemFileHandle[]>;
export declare const downloadFile: (file: File | Blob | string, filename?: string) => Promise<any>;
export declare const provide: (req?: string | Request, rw?: boolean, options?: ProvideOptions) => Promise<ProvideResult>;
export declare const getLeast: (item: any) => any;
export declare const dropFile: (file: any, dest?: string, current?: any) => Promise<string>;
export declare const uploadDirectory: (dest?: string, id?: any) => Promise<any>;
export declare const uploadFile: (dest?: string, current?: any) => Promise<void>;
export declare const ghostImage: HTMLImageElement | null;
export declare const attachFile: (transfer: any, file: any, path?: string) => void;
export declare const dropAsTempFile: (data: any) => Promise<string>;
export declare const clearAllInDirectory: (rootHandle?: any, relPath?: string, options?: {
    basePath?: string;
}, logger?: typeof defaultLogger) => Promise<boolean | null | undefined>;
export declare const copyFromOneHandlerToAnother: (fromHandle: FileSystemDirectoryHandle | FileSystemFileHandle, toHandle: FileSystemDirectoryHandle | FileSystemFileHandle, options?: {}, logger?: typeof defaultLogger) => Promise<any>;
export declare const handleIncomingEntries: (data: DataTransfer | FileList | File[] | any, destPath?: string, rootHandle?: any, onItemHandled?: (file: File, path: string) => void | Promise<void>) => Promise<void>;
//# sourceMappingURL=OPFS.d.ts.map