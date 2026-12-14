/** INVARIANT: Symbol identity is shared via jsx-dev-runtime → jsx-runtime symlink. */
export declare const Fragment: unique symbol;
export declare const createElement: (type: string | HTMLElement | Node | DocumentFragment | Document | Element | Function | symbol, props?: any, children?: any[] | any | null, ...others: any[] | any | null) => any;
/** Automatic runtime entry used by TS `jsxImportSource` + Vite plugin-react. */
export declare const jsx: (type: any, props: any, _key?: any) => any;
export declare const jsxs: (type: any, props: any, _key?: any) => any;
export declare const jsxDEV: (type: any, props: any, _key?: any, _isStatic?: boolean, _source?: any, _self?: any) => any;
type JsxGlobalHost = {
    createElement?: unknown;
    Fragment?: unknown;
    render?: unknown;
};
/**
 * Publish the classic JSX factory on `globalThis` — opt-in only.
 *
 * WHY: `jsx: "transform"` / `jsxFactory: "createElement"` setups and legacy
 * scripts expect a global factory. Installing it is a deliberate choice, so
 * it never happens on import.
 *
 * @returns a disposer that removes only the globals this call installed.
 */
export declare const installJsxGlobals: (host?: JsxGlobalHost) => (() => void);
/** The JSX globals installed by {@link installJsxGlobals}, if any. */
export declare const getJsxGlobals: () => {
    createElement: typeof createElement;
    Fragment: typeof Fragment;
    render: typeof createElement;
} | null;
export {};
//# sourceMappingURL=index.d.ts.map