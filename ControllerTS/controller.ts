// ControllerTS/controller.ts

import { 
    renderTasks 
} from '../ViewTS/view.js';

import { 
    tasks,
    addTask,
    removeTask,
    updateTask,
    togglePriority
} from '../ModelTS/model.js';

import type { Task } from '../ModelTS/model.js';

const input = document.querySelector<HTMLInputElement>('#taskInput');
const button = document.querySelector<HTMLButtonElement>('#addTaskButton');

function render() {
    renderTasks(tasks, {
        remover: (index: number) => {
            removeTask(index);
            render()
        },
        edit: (task: Task, text: string) => {
            updateTask(task, text);
            render();
        },
        priority: (task: Task) => {
            togglePriority(task);
            render()
        },
    });
}

function submitTask() {
    if(!input){
        console.log("input is not working");
        return;
    }

    const wasAdded = addTask(input.value);
    if (wasAdded) {
        render();
        input.value = '';
        input.focus();
    }
}

button?.addEventListener('click', () => {
    submitTask();
});

input?.addEventListener('keydown', (event) => {
    if(event.key === 'Enter') {
        submitTask();
    }
}); 

render();