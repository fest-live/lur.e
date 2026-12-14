export declare const isValidColor: (color: string) => boolean;
export declare const registerColorProperty: (name: string, initialValue?: string) => void;
/**
 * Set brand seed on `:root`. Prefer {@link applyThemeFromWallpaper} from `fest/image`
 * when the source is a wallpaper; this helper remains for manual / persisted overrides.
 */
export declare const updateThemeBase: (originColor?: string | null) => Promise<any[] | undefined>;
//# sourceMappingURL=StyleRules.d.ts.map