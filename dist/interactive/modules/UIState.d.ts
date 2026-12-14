export declare const reloadInto: (items: any | any[] | Set<any> | Map<any, any>, map: any) => any;
export declare const mergeByKey: (items: any | any[] | Set<any> | Map<any, any>, key?: string) => any;
/** Call the registered saver for a makeUIState storage key (preferred over `(state).$save`). */
export declare const saveUIState: (storageKey: string, ev?: any) => void;
export declare const makeUIState: (storageKey: any, initialCb: any, unpackCb: any, packCb?: (items: any) => any, key?: string, saveInterval?: number) => null;
//# sourceMappingURL=UIState.d.ts.map