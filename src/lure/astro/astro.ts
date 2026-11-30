/*
 * Filename: astro.ts
 * FullPath: modules/projects/lur.e/src/lure/astro/astro.ts
 * FIND:lure-astro
 * TAG:lure,astro,integration
 * WHY: Astro integration that registers the LUR.E island renderer.
 * INVARIANT: the integration only registers a renderer — it does not change
 *            Astro's build, does not inject globals, and does not pull the
 *            LUR.E DOM model into the server bundle.
 *
 * Usage (astro.config.mjs):
 *   import lure from '@fest-lib/lure/astro';
 *   export default defineConfig({ integrations: [lure()] });
 *
 * Reference: https://docs.astro.build/en/reference/integrations-reference/
 */

/** Renderer name Astro knows this integration by. */
export const LURE_RENDERER_NAME = "@fest-lib/lure";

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

const DEFAULT_CLIENT = "@fest-lib/lure/astro-client";
const DEFAULT_SERVER = "@fest-lib/lure/astro-server";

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
export const lureAstro = (options: LureAstroOptions = {}) => ({
    name: LURE_RENDERER_NAME,
    hooks: {
        "astro:config:setup": ({ addRenderer }: any) => {
            addRenderer({
                name: LURE_RENDERER_NAME,
                clientEntrypoint: options.clientEntrypoint ?? DEFAULT_CLIENT,
                serverEntrypoint: options.serverEntrypoint ?? DEFAULT_SERVER,
            });
        },
    },
});

export default lureAstro;
