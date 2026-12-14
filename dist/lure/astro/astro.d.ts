/** Renderer name Astro knows this integration by. */
export declare const LURE_RENDERER_NAME = "@fest-lib/lure";
export type LureAstroOptions = {
    /**
     * Client entrypoint override.
     * WHY: a host that bundles its own LUR.E build (e.g. a monorepo alias)
     *      can point Astro at that module instead of the package subpath.
     */
    clientEntrypoint?: string;
    /** Server entrypoint override (same rationale as clientEntrypoint). */
    serverEntrypoint?: string;
};
/**
 * Astro integration for LUR.E islands.
 *
 * @example
 * ```js
 * import { defineConfig } from 'astro/config';
 * import lure from '@fest-lib/lure/astro';
 *
 * export default defineConfig({
 *   integrations: [lure()],
 * });
 * ```
 */
export declare const lureAstro: (options?: LureAstroOptions) => {
    name: string;
    hooks: {
        "astro:config:setup": ({ addRenderer }: any) => void;
    };
};
export default lureAstro;
//# sourceMappingURL=astro.d.ts.map