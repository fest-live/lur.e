export declare function getIndentColumns(line: string, tabWidth?: number): number;
export declare function stripIndentColumns(line: string, columns: number, tabWidth?: number): string;
export declare function pickEOL(s: string): string;
export declare function gcd(a: number, b: number): number;
export declare function detectIndentStep(text: string, { ignoreFirstLine, tabWidth }?: {
    ignoreFirstLine?: boolean | undefined;
    tabWidth?: number | undefined;
}): {
    min: number;
    step: number;
    allEven: boolean;
    allDiv4: boolean;
};
export declare function adjustIndentToGrid(line: string, step: number, mode?: 'floor' | 'nearest' | 'ceil', tabWidth?: number): string;
export declare function normalizeStartTagWhitespace(html: string, { scope }?: {
    scope?: "all" | "void-only" | "input-only" | undefined;
}): string;
export declare function collapseInterTagWhitespaceSmart(html: string, { preserveCommentGaps }?: {
    preserveCommentGaps?: boolean | undefined;
}): string;
export declare function cleanupInterTagWhitespaceAndIndent(html: string, { normalizeIndent, // убрать общий минимальный отступ
ignoreFirstLine, // первую строку не учитываем при детекте
tabWidth, // ширина таба в колонках
alignStep, // сетка 2n/4n/1n
quantize, }?: {
    normalizeIndent?: boolean | undefined;
    ignoreFirstLine?: boolean | undefined;
    tabWidth?: number | undefined;
    alignStep?: 1 | 4 | 2 | "auto" | undefined;
    quantize?: "floor" | "none" | "nearest" | "ceil" | undefined;
}): string;
export declare function checkInsideTagBlock(contextParts: string[], ...str: string[]): boolean;
//# sourceMappingURL=Normalizer.d.ts.map