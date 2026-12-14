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
export declare const mappedRoots: Map<string, () => void>;
export declare function handleError(logger: any, status: any, message: any): null;
export declare function defaultLogger(status: any, message: any): void;
export declare function getFileExtension(path: any): any;
export declare function detectTypeByRelPath(relPath: any): "file" | "directory";
export declare function getMimeTypeByFilename(filename: any): any;
export declare function getDirectoryHandle(rootHandle: any, relPath: any, { create }?: {
    create?: boolean | undefined;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function getFileHandle(rootHandle: any, relPath: any, { create }?: {
    create?: boolean | undefined;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function getHandler(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<{
    type: string;
    handle: any;
} | null>;
export declare function createHandler(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<any>;
export declare function openDirectory(rootHandle: any, relPath: any, options?: {
    create: boolean;
}, logger?: typeof defaultLogger): any;
export declare function readFile(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<any>;
export declare function readAsObjectURL(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<string | null>;
export declare function readFileUTF8(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<"" | Uint8Array<ArrayBuffer> | null>;
export declare function writeFile(rootHandle: any, relPath: any, data: any, logger?: typeof defaultLogger): Promise<true | null>;
export declare function getFileWriter(rootHandle: any, relPath: any, options?: {
    create: boolean;
}, logger?: typeof defaultLogger): Promise<any>;
export declare function removeFile(rootHandle: any, relPath: any, options?: any, logger?: typeof defaultLogger): Promise<any>;
export declare function removeDirectory(rootHandle: any, relPath: any, options?: any, logger?: typeof defaultLogger): Promise<any>;
export declare function remove(rootHandle: any, relPath: any, options?: {}, logger?: typeof defaultLogger): Promise<any>;
export declare const openImageFilePicker: () => Promise<FileSystemFileHandle[]>;
export declare const downloadFile: (file: any) => Promise<void>;
export declare const provide: (req?: string | Request, rw?: boolean) => Promise<any>;
export declare const getLeast: (item: any) => any;
export declare const dropFile: (file: any, dest?: string, current?: any) => Promise<string | undefined>;
export declare const uploadFile: (dest?: string, current?: any) => Promise<string | undefined>;
export declare const ghostImage: HTMLImageElement | null;
export declare const attachFile: (transfer: any, file: any, path?: string) => void;
export declare const dropAsTempFile: (data: any) => Promise<string | undefined>;
export declare const clearAllInDirectory: (rootHandle?: any, relPath?: string, options?: {}, logger?: typeof defaultLogger) => Promise<any[] | undefined>;
export declare const copyFromOneHandlerToAnother: (fromHandle: FileSystemDirectoryHandle | FileSystemFileHandle, toHandle: FileSystemDirectoryHandle | FileSystemFileHandle, options?: {}, logger?: typeof defaultLogger) => any;
//# sourceMappingURL=OPFS-backup.d.ts.map