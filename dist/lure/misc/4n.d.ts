export declare function detectIndentation(text: string, { ignoreFirstLine, tabWidth }?: {
    ignoreFirstLine?: boolean | undefined;
    tabWidth?: number | undefined;
}): {
    min: number;
    last: number;
    step: number;
    multipleOf4: boolean;
};
export declare function cleanupInterTagWhitespaceAndIndent(html: string, { normalizeIndent, ignoreFirstLine, tabWidth }?: {
    normalizeIndent?: boolean;
    ignoreFirstLine?: boolean;
    tabWidth?: number;
}): string;
export declare function cleanupInterTagWhitespace(html: string): string;
//# sourceMappingURL=4n.d.ts.map