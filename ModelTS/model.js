// ModelTS/model.ts
const STORAGE_KEY = 'tasks-container-items';
function isTask(value) {
    if (typeof value !== 'object' || value === null)
        return false;
    if ('text' in value === false || 'priority' in value === false)
        return false;
    return typeof value.text === 'string'
        && typeof value.priority === 'boolean';
}
function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks)
        return [];
    try {
        const parsedTasks = JSON.parse(savedTasks);
        return Array.isArray(parsedTasks) ? parsedTasks.filter(isTask) : [];
    }
    catch (_a) {
        return [];
    }
}
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}
export const tasks = loadTasks();
export function addTask(task) {
    if (typeof task === 'string') {
        task = {
            text: task.trim(),
            priority: false
        };
    }
    task.text = task.text.trim();
    if (task.text.trim() === '') {
        console.error('Task cannot be empty');
        return false;
    }
    tasks.push(task);
    saveTasks();
    return true;
}
export function removeTask(index) {
    if (index < 0 || index >= tasks.length) {
        console.error('Task not found');
        return false;
    }
    tasks.splice(index, 1);
    saveTasks();
    return true;
}
export function togglePriority(task) {
    if (!task) {
        console.error('Task not found');
        return false;
    }
    task.priority = !task.priority;
    saveTasks();
    return true;
}
export function updateTask(task, text) {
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
//# sourceMappingURL=model.js.map