export type Base64Alphabet = "base64" | "base64url";
export type Base64LastChunkHandling = "loose" | "strict" | "stop-before-partial";
export type DataUrlParts = {
    mimeType: string;
    isBase64: boolean;
    data: string;
};
export type DecodeBase64Options = {
    alphabet?: Base64Alphabet;
    lastChunkHandling?: Base64LastChunkHandling;
};
export type EncodeBase64Options = {
    alphabet?: Base64Alphabet;
};
export type BlobToStringOptions = {
    /**
     * When true, encode raw text payload with encodeURIComponent().
     * Common for SVG: data:image/svg+xml,${encodeURIComponent(svg)}.
     */
    uriComponent?: boolean;
    /**
     * If provided, overrides blob.type when producing a data URL.
     */
    mimeType?: string;
    /**
     * Output as base64 (default true for non-text). If false, output as text (optionally URI-encoded).
     */
    base64?: boolean;
    /**
     * Base64 encoding options for base64/base64url.
     */
    base64Options?: EncodeBase64Options;
    /**
     * For text serialization.
     */
    textEncoding?: "utf-8";
};
export type StringToBinaryOptions = {
    /**
     * Prefer/force decoding a URL-encoded payload via decodeURIComponent.
     * If omitted, we auto-detect by trying to decode only when it looks encoded.
     */
    uriComponent?: boolean;
    /**
     * If provided, overrides any mime type derived from a data URL.
     */
    mimeType?: string;
    /**
     * When creating a File, use this filename.
     */
    filename?: string;
    /**
     * When true, return a File. Otherwise return a Blob.
     */
    asFile?: boolean;
    /**
     * If true, treat input as base64 (or base64url) bytes (not UTF-8 text).
     * If omitted, auto-detect via data URL or base64 shape.
     */
    isBase64?: boolean;
    /**
     * Decode options for base64/base64url.
     */
    base64?: DecodeBase64Options;
    /**
     * Max bytes allowed for decoded binary data.
     */
    maxBytes?: number;
};
export type DataAssetInput = File | Blob | string | URL;
export type DataAssetSource = "file" | "blob" | "data-url" | "base64" | "url" | "uri" | "text";
export type DataAsset = {
    hash: string;
    name: string;
    type: string;
    size: number;
    source: DataAssetSource;
    file: File;
};
export type NormalizeDataAssetOptions = {
    mimeType?: string;
    /**
     * Prefix for generated hash-based filenames.
     */
    namePrefix?: string;
    /**
     * Optional explicit filename override.
     */
    filename?: string;
    /**
     * When true, keep input File name instead of hash-name.
     */
    preserveFileName?: boolean;
    uriComponent?: boolean;
    maxBytes?: number;
};
export declare function parseDataUrl(input: string): DataUrlParts | null;
export declare function decodeBase64ToBytes(base64: string, options?: DecodeBase64Options): Uint8Array;
export declare function encodeBytesToBase64(bytes: Uint8Array, options?: EncodeBase64Options): string;
export declare function blobToBytes(blob: Blob): Promise<Uint8Array>;
export declare function blobToText(blob: Blob, encoding?: "utf-8"): Promise<string>;
export declare function blobToBase64(blob: Blob, options?: EncodeBase64Options): Promise<string>;
export declare function blobToDataUrl(blob: Blob, options?: BlobToStringOptions): Promise<string>;
export declare function fileToDataUrl(file: File, options?: BlobToStringOptions): Promise<string>;
export declare function isBase64Like(input: string): boolean;
export declare function normalizeDataAsset(input: DataAssetInput, options?: NormalizeDataAssetOptions): Promise<DataAsset>;
export declare function stringToBlobOrFile(input: string, options?: StringToBinaryOptions): Promise<Blob | File>;
export declare function stringToBlob(input: string, options?: Omit<StringToBinaryOptions, "asFile" | "filename">): Promise<Blob>;
export declare function stringToFile(input: string, filename: string, options?: Omit<StringToBinaryOptions, "asFile" | "filename">): Promise<File>;
//# sourceMappingURL=Base64Data.d.ts.map