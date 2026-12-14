import type { ITask, ITaskOptions } from "./Types";
export declare class Task implements ITask {
    $active: boolean;
    $action: () => boolean | void;
    payload: any;
    taskId: string;
    list?: ITask[] | null;
    _unregisterBack?: () => void;
    constructor(taskId: string, list?: ITask[] | null, state?: ITaskOptions | null, payload?: any, action?: any);
    addSelfToList(list?: ITask[] | null, doFocus?: boolean): ITask;
    get active(): boolean;
    get order(): number;
    get focus(): boolean;
    set active(activeStatus: boolean);
    set focus(activeStatus: boolean);
    takeAction(): boolean | void;
    removeFromList(): this;
}
export declare const makeTask: (taskId: string | Task, list?: ITask[] | null, state?: ITaskOptions | null, payload?: any, action?: any) => import("@fest-lib/object").observeValid<Task>;
export declare const makeTasks: (createCb: any) => import("@fest-lib/object").observeValid<never[]>;
//# sourceMappingURL=Tasks.d.ts.map