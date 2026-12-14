import type { ITask } from "./Types";
export declare const getBy: (tasks: ITask[] | undefined, taskId: ITask | string | any) => ITask | undefined;
export declare const historyBack: (tasks?: ITask[]) => ITask[];
export declare const getFocused: (tasks?: ITask[], includeHash?: boolean) => ITask | null | undefined;
/**
 * Register a task with the back navigation system
 * Tasks have lower priority than modals/menus and can be closed via back gesture
 */
export declare const registerTask: (task: ITask, onClose?: () => void) => (() => void);
export declare const navigationEnable: (tasks: ITask[], taskEnvAction?: (task?: ITask | null) => boolean | void) => ITask[];
//# sourceMappingURL=Manager.d.ts.map