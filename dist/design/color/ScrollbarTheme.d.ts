export interface ScrollbarTheme {
    trackColor?: string;
    thumbColor?: string;
    thumbHoverColor?: string;
    thumbActiveColor?: string;
    thickness?: number;
    borderRadius?: number;
    minThumbSize?: number;
    showOnHover?: boolean;
    autoHide?: boolean;
    fadeDelay?: number;
    smoothScroll?: boolean;
    transitionDuration?: number;
    transitionEasing?: string;
    focusOutlineColor?: string;
    focusOutlineWidth?: number;
    customCSS?: string;
}
export declare const scrollbarThemes: {
    light: ScrollbarTheme;
    dark: ScrollbarTheme;
    minimal: ScrollbarTheme;
    rounded: ScrollbarTheme;
    colorful: ScrollbarTheme;
};
export declare class ScrollbarThemeManager {
    private currentTheme;
    private scrollbarElement;
    private styleElement?;
    constructor(scrollbarElement: HTMLElement, initialTheme?: ScrollbarTheme);
    setTheme(theme: ScrollbarTheme | keyof typeof scrollbarThemes): void;
    updateTheme(updates: Partial<ScrollbarTheme>): void;
    getCurrentTheme(): ScrollbarTheme;
    private applyTheme;
    private ensureStyleElement;
    static light(): ScrollbarTheme;
    static dark(): ScrollbarTheme;
    static minimal(): ScrollbarTheme;
    static rounded(): ScrollbarTheme;
    static colorful(): ScrollbarTheme;
    destroy(): void;
}
export declare function generateScrollbarCSS(selector: string, theme: ScrollbarTheme): string;
//# sourceMappingURL=ScrollbarTheme.d.ts.map