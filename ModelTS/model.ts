// ModelTS/model.ts

export type Task = {
    text: string;
    priority: boolean;
}

const STORAGE_KEY = 'tasks-container-items';

function isTask(value: unknown): value is Task {
    if (typeof value !== 'object' || value === null) return false;

    if('text' in value === false || 'priority' in value === false) return false;

    return typeof value.text === 'string' 
        && typeof value.priority === 'boolean';
}

function loadTasks(): Task[] {
    const savedTasks = localStorage.getItem(STORAGE_KEY); 
    if (!savedTasks) return []; 

    try {
        const parsedTasks: unknown = JSON.parse(savedTasks);
        return Array.isArray(parsedTasks) ? parsedTasks.filter(isTask) : [];
    } catch {
        return [];
    }
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export const tasks: Task[] = loadTasks(); 

export function addTask(task: string | Task): boolean {
    if(typeof task === 'string') {
        task = { 
            text: task.trim(), 
            priority: false 
        };
    }

    task.text = task.text.trim();

    if(task.text.trim() === '') { 
        console.error('Task cannot be empty');
        return false;
    }

    tasks.push(task);
    saveTasks();
    return true;
}

export function removeTask(index: number): boolean {
    if (index < 0 || index >= tasks.length) {
        console.error('Task not found');
        return false;
    }

    tasks.splice(index, 1); 
    saveTasks();
    return true;
}

export function togglePriority(task: Task): boolean {
    if(!task) {
        console.error('Task not found');
        return false;
    }

    task.priority = !task.priority; 
    saveTasks();
    return true;
}

export function updateTask(task: Task, text: string): boolean {
    if (text.trim() === '') {  
        console.error('Task cannot be empty');
        return false;
    }

    if (!task) { 
        console.error('Task not found');
        return false;
    }

    task.text = text; 
    saveTasks();
    return true;
}
