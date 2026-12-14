import type { AnimationOptions } from "@fest-lib/style-lib";
import type { ExitLayerOptions } from "./ExitLayer";
export type NodeLifecycle = {
    appear?: AnimationOptions | null;
    disappear?: AnimationOptions | null;
    /** true / ExitLayerOptions → play the exit in the fixed top-layer host. */
    exitLayer?: boolean | ExitLayerOptions | null;
};
export type { ExitLayerOptions } from "./ExitLayer";
export declare const KIDNAP_WITHOUT_HANG: (el: any, requestor: any | null) => any;
export declare const isElementValue: (el: any, requestor?: any | null) => any;
declare const __nodeGuard: any;
export { __nodeGuard };
/** Observable / object → cached lure node (Changeable, Text, …). Single-key WeakMap. */
export declare const elMap: any;
export { elMap as nodeElMap };
export declare const tmMap: any;
export declare const $promiseResolvedMap: any;
export declare const $getBase: (el: any, mapper?: Function | null, index?: number, requestor?: any | null) => any;
export declare const isValidElement: (el: any) => any;
export declare const $getLeaf: (el: any, requestor?: any | null) => any;
export declare const $getNode: (el: any, mapper?: Function | null, index?: number, requestor?: any | null) => any;
export declare const getNode: (el: any, mapper?: Function | null, index?: number, requestor?: any | null) => any;
export declare const appendFix: (parent: any, child: any, index?: number) => void;
export declare const appendArray: (parent: any, children: any[], mapper?: Function | null, index?: number) => void;
export declare const appendChild: (element: any, cp: any, mapper?: Function | null, index?: number, lifecycle?: NodeLifecycle) => any;
export declare const dePhantomNode: (parent: any, node: any, index?: number) => any;
export declare const replaceOrSwap: (parent: any, oldEl: any, newEl: any) => void;
export declare const replaceChildren: (element: any, cp: any, mapper?: Function | null, index?: number, old?: any | null, lifecycle?: NodeLifecycle) => any;
export declare const removeChildDirectly: (element: any, node: any, _?: Function | null, index?: number) => any;
export declare const removeChild: (element: any, cp: any, mapper?: Function | null, index?: number, lifecycle?: NodeLifecycle) => any;
export declare const removeNotExists: (element: any, children: any, mapper?: Function | null, lifecycle?: NodeLifecycle) => any;
export declare const T: (ref: any) => any;
export default getNode;
export declare function installLurDOMPatch(realm?: typeof globalThis): void;
export declare function uninstallLurDOMPatch(realm?: typeof globalThis): void;
export declare function isLurDOMPatchInstalled(realm?: typeof globalThis): void;
//# sourceMappingURL=Utils.d.ts.map