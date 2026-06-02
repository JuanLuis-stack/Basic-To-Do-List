// ControllerTS/controller.ts
import { renderTasks } from '../ViewTS/view.js';
import { tasks, addTask, removeTask, updateTask, togglePriority } from '../ModelTS/model.js';
const input = document.querySelector('#taskInput');
const button = document.querySelector('#addTaskButton');
function render() {
    renderTasks(tasks, {
        remover: (index) => {
            removeTask(index);
            render();
        },
        edit: (task, text) => {
            updateTask(task, text);
            render();
        },
        priority: (task) => {
            togglePriority(task);
            render();
        },
    });
}
function submitTask() {
    if (!input) {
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
button === null || button === void 0 ? void 0 : button.addEventListener('click', () => {
    submitTask();
});
input === null || input === void 0 ? void 0 : input.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        submitTask();
    }
});
render();
//# sourceMappingURL=controller.js.map