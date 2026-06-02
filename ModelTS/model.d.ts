export type Task = {
    text: string;
    priority: boolean;
};
export declare const tasks: Task[];
export declare function addTask(task: string | Task): boolean;
export declare function removeTask(index: number): boolean;
export declare function togglePriority(task: Task): boolean;
export declare function updateTask(task: Task, text: string): boolean;
//# sourceMappingURL=model.d.ts.map