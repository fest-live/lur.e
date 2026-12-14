/**
 * File Utilities
 *
 * Common file handling utilities used across views.
 */
/**
 * Check if a file is a markdown file
 */
export declare function isMarkdownFile(file: File | string): boolean;
/**
 * Check if a file is a text file
 */
export declare function isTextFile(file: File | string): boolean;
/**
 * Check if a file is an image
 */
export declare function isImageFile(file: File | string): boolean;
/**
 * Check if a file is a code file
 */
export declare function isCodeFile(file: File | string): boolean;
/**
 * Read a file as text
 */
export declare function readFileAsText(file: File): Promise<string>;
/**
 * Read a file as data URL
 */
export declare function readFileAsDataURL(file: File): Promise<string>;
/**
 * Read a file as array buffer
 */
export declare function readFileAsArrayBuffer(file: File): Promise<ArrayBuffer>;
/**
 * Create a text file
 */
export declare function createTextFile(content: string, filename: string, mimeType?: string): File;
/**
 * Create a markdown file
 */
export declare function createMarkdownFile(content: string, filename?: string): File;
/**
 * Create a JSON file
 */
export declare function createJsonFile(data: unknown, filename?: string): File;
/**
 * Trigger a file download
 */
/**
 * Download text content as a file
 */
export declare function downloadTextFile(content: string, filename: string, mimeType?: string): void;
/**
 * Download markdown content
 */
export declare function downloadMarkdown(content: string, filename?: string): void;
/**
 * Open a file picker dialog
 */
export declare function pickFile(accept?: string): Promise<File | null>;
/**
 * Open a file picker for multiple files
 */
export declare function pickFiles(accept?: string): Promise<File[]>;
/**
 * Save file using File System Access API (with fallback)
 */
export declare function saveFile(content: string, suggestedName?: string, types?: {
    description: string;
    accept: {
        "text/markdown": string[];
    };
}[]): Promise<boolean>;
/**
 * Open file using File System Access API (with fallback)
 */
export declare function openFile(types?: {
    description: string;
    accept: {
        "text/markdown": string[];
    };
}[]): Promise<{
    content: string;
    filename: string;
} | null>;
//# sourceMappingURL=file-utils.d.ts.map