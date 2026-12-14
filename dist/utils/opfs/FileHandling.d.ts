export interface FileHandlingOptions {
    onFilesAdded: (files: File[]) => void | Promise<void>;
    onError?: (error: string) => void;
    onProgress?: (file: File, loaded: number, total: number) => void;
}
export declare class FileHandler {
    private options;
    private dragOverElements;
    constructor(options: FileHandlingOptions);
    /**
     * Programmatically add files into the same pipeline as UI selection / DnD / paste.
     * Used by PWA share-target and launchQueue ingestion.
     */
    addFiles(files: File[]): void | Promise<void>;
    /**
     * Set up file input element with file selection
     */
    setupFileInput(container: HTMLElement, accept?: string): HTMLInputElement;
    /**
     * Set up drag and drop handling for an element
     */
    setupDragAndDrop(element: HTMLElement): void;
    /**
     * Set up paste handling for an element
     */
    setupPasteHandling(element: HTMLElement): void;
    /**
     * Set up all file handling for a container (file input button, drag & drop, paste)
     */
    setupCompleteFileHandling(container: HTMLElement, fileSelectButton: HTMLElement, dropZone?: HTMLElement, accept?: string): void;
    /**
     * Validate file types and sizes
     */
    validateFiles(files: File[], options?: {
        maxSize?: number;
        allowedTypes?: string[];
        maxFiles?: number;
    }): {
        valid: File[];
        invalid: {
            file: File;
            reason: string;
        }[];
    };
    /**
     * Read file content as text
     */
    readFileAsText(file: File, onProgress?: (loaded: number, total: number) => void): Promise<string>;
    /**
     * Read file content as ArrayBuffer
     */
    readFileAsArrayBuffer(file: File): Promise<ArrayBuffer>;
    /**
     * Read file content as Data URL
     */
    readFileAsDataURL(file: File): Promise<string>;
    /**
     * Read multiple files as text
     */
    readFilesAsText(files: File[], onProgress?: (file: File, loaded: number, total: number) => void): Promise<{
        file: File;
        content: string;
    }[]>;
    /**
     * Get file icon based on MIME type
     */
    getFileIcon(mimeType: string): string;
    /**
     * Format file size for display
     */
    formatFileSize(bytes: number): string;
    /**
     * Check if a file is likely a markdown file
     */
    isMarkdownFile(file: File): boolean;
    /**
     * Check if a file is an image
     */
    isImageFile(file: File): boolean;
    /**
     * Check if a file is a text file
     */
    isTextFile(file: File): boolean;
    /**
     * Check if a file is a binary file
     */
    isBinaryFile(file: File): boolean;
    /**
     * Get file metadata
     */
    getFileMetadata(file: File): {
        name: string;
        extension: string;
        size: number;
        type: string;
        lastModified: number;
        isText: boolean;
        isImage: boolean;
        isBinary: boolean;
        formattedSize: string;
        icon: string;
    };
    /**
     * Get files metadata for multiple files
     */
    getFilesMetadata(files: File[]): Array<ReturnType<FileHandler['getFileMetadata']>>;
    private addDragOver;
    private removeDragOver;
    /**
     * Manually trigger file processing with the provided files
     */
    processFiles(files: File[]): void;
    /**
     * Create a downloadable file from content
     */
    createDownloadableFile(content: string | Blob | ArrayBuffer, filename: string, mimeType?: string): void;
    /**
     * Create a shareable file URL
     */
    createFileURL(file: File): string;
    /**
     * Revoke a file URL to free memory
     */
    revokeFileURL(url: string): void;
    /**
     * Clean up event listeners and references
     */
    destroy(): void;
}
/**
 * Utility function to create a file handler with default options
 */
export declare function createFileHandler(options: FileHandlingOptions): FileHandler;
/**
 * Utility function to read markdown file from URL
 */
export declare function readMarkdownFromUrl(url: string): Promise<string | null>;
/**
 * Extract text from DataTransfer (for paste/drop operations)
 */
export declare function extractTextFromDataTransfer(dt: DataTransfer): Promise<string | null>;
//# sourceMappingURL=FileHandling.d.ts.map