export declare const getFileSystemRoot: (id?: string) => Promise<FileSystemDirectoryHandle>;
export declare const normalizePath: (path: string) => string;
export declare const resolveFileSystemHandle: (root: FileSystemDirectoryHandle, path: string, create?: boolean) => Promise<any>;
export declare const getDirHandle: (root: FileSystemDirectoryHandle, path: string, create: boolean) => Promise<FileSystemDirectoryHandle>;
export declare const handlers: Record<string, (payload: any) => Promise<any>>;
//# sourceMappingURL=OPFS.worker.d.ts.map