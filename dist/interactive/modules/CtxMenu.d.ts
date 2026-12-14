export interface RefBool {
    value?: boolean;
}
export interface MenuItem {
    id: string;
    label: string;
    icon: string;
    action?: (initiator: HTMLElement, item: MenuItem, ev: MouseEvent) => void;
}
export interface CtxMenuDesc {
    items?: MenuItem[][];
    defaultAction?: (initiator: HTMLElement, item: MenuItem, ev: MouseEvent) => void;
    buildItems?: (details: {
        event: MouseEvent;
        initiator: HTMLElement;
        trigger: HTMLElement;
        menu: HTMLElement;
        ctxMenuDesc: CtxMenuDesc;
    }) => MenuItem[][] | void;
    onBeforeOpen?: (details: {
        event: MouseEvent;
        initiator: HTMLElement;
        trigger: HTMLElement;
        menu: HTMLElement;
        ctxMenuDesc: CtxMenuDesc;
    }) => boolean | void;
    context?: any;
    openedWith?: {
        event: MouseEvent;
        initiator: HTMLElement;
        element: HTMLElement;
        close: () => void;
        context?: any;
    } | null;
}
export declare const itemClickHandle: (ev: MouseEvent, ctxMenuDesc: CtxMenuDesc) => void;
export declare const bindMenuItemClickHandler: (menuElement: HTMLElement, menuDesc: CtxMenuDesc) => () => any;
export declare const getGlobalContextMenu: (parent?: HTMLElement | Document) => HTMLElement;
export declare const makeMenuHandler: (triggerElement: HTMLElement, placement: any, ctxMenuDesc: CtxMenuDesc, menuElement?: HTMLElement) => (ev: MouseEvent) => boolean;
export declare const ctxMenuTrigger: (triggerElement: HTMLElement, ctxMenuDesc: CtxMenuDesc, menuElement?: HTMLElement) => () => void;
export declare const dropMenuTrigger: (triggerElement: HTMLElement, ctxMenuDesc: CtxMenuDesc, menuElement?: HTMLElement) => () => void;
//# sourceMappingURL=CtxMenu.d.ts.map