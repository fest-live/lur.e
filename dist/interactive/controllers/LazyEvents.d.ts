type AnyHandler<E extends Event = Event> = (ev: E) => any;
export declare const lazyAddEventListener: <E extends Event = Event>(target: EventTarget | null | undefined, type: string, handler: AnyHandler<E>, options?: AddEventListenerOptions) => () => void;
type ProxiedStrategy = "closest" | "bubble";
type When = boolean | "handled";
type ProxiedConfig = {
    strategy?: ProxiedStrategy;
    preventDefault?: When;
    stopPropagation?: When;
    stopImmediatePropagation?: When;
};
/**
 * Proxied events:
 * - Installs **one** real DOM listener on `root` (per event/options/config), but only after the first element handler registers.
 * - Routes events to registered element handlers based on the composed path.
 * - Can conditionally call preventDefault/stop* only when a trigger matches (or when handled).
 */
export declare const addProxiedEvent: <E extends Event = Event>(root: EventTarget | null | undefined, type: string, options?: AddEventListenerOptions, config?: ProxiedConfig) => (_element: any, _handler: AnyHandler<E>) => () => void;
export {};
//# sourceMappingURL=LazyEvents.d.ts.map