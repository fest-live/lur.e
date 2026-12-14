/** Attribute the server renderer writes on a hydratable island. */
export declare const LURE_ASTRO_ATTR = "data-lure-astro";
type AstroSlotMap = Record<string, string>;
/**
 * Astro client entrypoint.
 *
 * @param element - the island root element Astro hands over
 * @returns an async hydrator that mounts the component
 */
declare const hydrate: (element: HTMLElement) => (Component: any, props: Record<string, any>, slots: AstroSlotMap, options?: {
    client?: string;
}) => Promise<void>;
export default hydrate;
//# sourceMappingURL=astro-client.d.ts.map