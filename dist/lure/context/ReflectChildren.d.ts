import { type NodeLifecycle } from "./Utils";
export declare const makeUpdater: (defaultParent?: Node | null, mapper?: Function | null, isArray?: boolean, lifecycle?: NodeLifecycle) => (newEl: any, idx: any, oldEl: any, op: string | null, boundParent?: Node | null) => void;
export declare const reflectChildren: (element: HTMLElement | DocumentFragment, children?: any[], mapper?: Function) => HTMLElement | DocumentFragment;
export declare const reformChildren: (element: HTMLElement | DocumentFragment, children?: any[], mapper?: Function) => Promise<HTMLElement | DocumentFragment>;
//# sourceMappingURL=ReflectChildren.d.ts.map