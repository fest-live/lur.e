export interface SwitchedParams {
    current?: {
        value: string | number;
    } | null;
    mapped?: any[] | any | Map<any, any> | Set<any> | null;
}
export declare class SwM implements SwitchedParams {
    #private;
    current?: {
        value: string | number;
    } | null;
    mapped?: any[] | any | Map<any, any> | Set<any> | null;
    boundParent: Node | null;
    constructor(params?: SwitchedParams | null, mapped?: any[] | any | Map<any, any> | Set<any> | null);
    get element(): Node;
    elementForPotentialParent(requestor: any): Node;
    _onUpdate(newVal: any, prop: any, oldVal: any): void;
}
export declare const I: (params: SwitchedParams, mapped?: any[] | any | Map<any, any> | Set<any> | null) => any;
export default I;
//# sourceMappingURL=Switched.d.ts.map