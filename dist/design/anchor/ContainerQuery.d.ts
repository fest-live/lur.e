export interface ContainerQueryOptions {
    container?: HTMLElement;
    queries?: {
        [key: string]: string;
    };
    defaultQuery?: string;
}
export declare class ContainerQueryManager {
    container: HTMLElement;
    queries: Map<string, MediaQueryList>;
    activeQueries: Set<string>;
    queryStates: Map<string, any>;
    constructor(options?: ContainerQueryOptions);
    addQuery(name: string, query: string): void;
    removeQuery(name: string): void;
    matches(name: string): boolean;
    getState(name: string): any | undefined;
    getActiveQueries(): string[];
    onQueryChange(name: string, callback: (matches: boolean) => void): Function | undefined;
    destroy(): void;
}
export declare class ContainerSizeTracker {
    container: HTMLElement;
    sizeRef: any;
    widthRef: any;
    heightRef: any;
    aspectRatioRef: any;
    resizeObserver?: ResizeObserver;
    constructor(container: HTMLElement);
    private updateSize;
    get width(): any;
    get height(): any;
    get size(): any;
    get aspectRatio(): any;
    destroy(): void;
}
export declare function createResponsiveScrollbarConfig(container: HTMLElement): {
    sizeTracker: ContainerSizeTracker;
    queryManager: ContainerQueryManager;
    configs: {
        mobile: {
            thickness: number;
            showOnHover: boolean;
            autoHide: boolean;
            fadeDelay: number;
        };
        tablet: {
            thickness: number;
            showOnHover: boolean;
            autoHide: boolean;
            fadeDelay: number;
        };
        desktop: {
            thickness: number;
            showOnHover: boolean;
            autoHide: boolean;
            fadeDelay: number;
        };
    };
    currentConfig: any;
    getCurrentConfig: () => {
        thickness: number;
        showOnHover: boolean;
        autoHide: boolean;
        fadeDelay: number;
    } | {
        thickness: number;
        showOnHover: boolean;
        autoHide: boolean;
        fadeDelay: number;
    } | {
        thickness: number;
        showOnHover: boolean;
        autoHide: boolean;
        fadeDelay: number;
    };
    destroy: () => void;
};
//# sourceMappingURL=ContainerQuery.d.ts.map