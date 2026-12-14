export type NavigationAction = "PUSH" | "REPLACE" | "POP" | "BACK" | "FORWARD" | "MANUAL";
export interface IHistoryState {
    index: number;
    depth: number;
    action: NavigationAction;
    view: string;
    timestamp: number;
    [key: string]: any;
}
export interface IHistoryManager {
    index: number;
    length: number;
    action: NavigationAction;
    view: string;
    canBack: boolean;
    canForward: boolean;
    entries: IHistoryState[];
}
export declare const historyState: IHistoryManager;
export declare const originalPush: ((data: any, unused: string, url?: string | URL | null) => void) | undefined;
export declare const originalReplace: ((data: any, unused: string, url?: string | URL | null) => void) | undefined;
export declare const originalGo: ((delta?: number) => void) | undefined;
export declare const originalForward: (() => void) | undefined;
export declare const originalBack: (() => void) | undefined;
export declare const initHistory: (initialView?: string) => void;
export declare const navigate: (view: string, replace?: boolean) => void;
export declare const historyViewRef: (initialValue?: string, options?: {
    ignoreBack?: boolean;
    withoutHashPrefix?: boolean;
}) => {
    value: string;
};
//# sourceMappingURL=History.d.ts.map