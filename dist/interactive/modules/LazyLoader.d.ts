/**
 * Lazy loading utility for components and their styles
 */
export interface LazyComponent<T> {
    component: T;
    dispose?: () => void;
}
export interface LazyLoaderOptions {
    cssPath?: string;
    componentName: string;
}
/**
 * Lazy load a component and its CSS
 */
export declare function lazyLoadComponent<T>(importFn: () => Promise<T>, options: LazyLoaderOptions): Promise<LazyComponent<T>>;
/**
 * Get or load a cached component
 */
export declare function getCachedComponent<T>(cacheKey: string, importFn: () => Promise<T>, options: LazyLoaderOptions): Promise<LazyComponent<T>>;
/**
 * Clear component cache (useful for development/testing)
 */
export declare function clearComponentCache(): void;
/**
 * Dispose of cached components
 */
export declare function disposeCachedComponents(): void;
//# sourceMappingURL=LazyLoader.d.ts.map