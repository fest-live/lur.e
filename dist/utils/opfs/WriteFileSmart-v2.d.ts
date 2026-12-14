export declare const sanitizeFileName: (name: string, fallbackExt?: string) => string;
type MergeArrayStrategy = 'union' | 'replace' | 'concat';
export interface WriteSmartOptions {
    forceExt?: string;
    ensureJson?: boolean;
    toLower?: boolean;
    sanitize?: boolean;
    mergeJson?: boolean;
    arrayStrategy?: MergeArrayStrategy;
    arrayKey?: string | string[];
    jsonSpace?: number | string;
}
export declare const writeFileSmart: (root: any | null, dirOrPath: string, file: File | Blob, options?: WriteSmartOptions) => Promise<any>;
export {};
//# sourceMappingURL=WriteFileSmart-v2.d.ts.map