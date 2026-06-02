export declare const taskList: HTMLUListElement | null;
import type { Task } from '../ModelTS/model.js';
type RenderTasksCallBack = {
    remover: (index: number) => void;
    edit: (task: Task, text: string) => void;
    priority: (task: Task) => void;
};
export declare function renderTasks(tasks: Task[], callBack: RenderTasksCallBack): void;
export {};
//# sourceMappingURL=view.d.ts.map