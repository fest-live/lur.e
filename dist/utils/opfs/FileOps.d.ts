/** Bind drag-and-drop ingestion for a directory target and emit a local `dir-dropped` event on success. */
export declare const bindDropToDir: (host: HTMLElement, dir: string) => () => void;
/** Write every provided file into the target directory using the canonical smart-write helper. */
export declare const writeFilesToDir: (dir: string, files: File[] | FileList) => Promise<number>;
/** Open a native file picker and write the selected files into the target directory. */
export declare const openPickerAndWrite: (dir: string, accept?: string, multiple?: boolean) => Promise<number>;
/** Download a file that already exists in OPFS by path. */
export declare const downloadByPath: (path: string, suggestedName?: string) => Promise<void>;
//# sourceMappingURL=FileOps.d.ts.map