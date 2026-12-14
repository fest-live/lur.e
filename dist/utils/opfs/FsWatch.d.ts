export declare const stopAllWatchers: () => void;
export declare const watchFsDirectory: (dir: string, listener: () => void) => () => void;
/** Read a markdown-capable file handle into text, returning an empty string for missing content. */
export declare const getMarkDownFromFile: (handle: any) => Promise<any>;
/** Parse the first file handle as JSON/JSOX and return `null` when the handle is missing. */
export declare const getJSONFromFile: (handle: any) => Promise<any>;
export declare const parseJsonSafely: (text: string | null | undefined | any) => any;
//# sourceMappingURL=FsWatch.d.ts.map