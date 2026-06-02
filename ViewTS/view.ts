// view.ts

export const taskList = document.querySelector<HTMLUListElement>('#taskList');

import type { Task } from '../ModelTS/model.js';

type RenderTasksCallBack = {
    remover: (index: number) => void;
    edit: (task: Task, text: string) => void;
    priority: (task: Task) => void;
}

export function renderTasks(tasks: Task[],callBack: RenderTasksCallBack) {
    if(!taskList)return;

        const fragment = document.createDocumentFragment();
        const orderedTasks = tasks
            .map((task, index) => ({ task, index }))
            .sort((firstTask, secondTask) => Number(secondTask.task.priority) - Number(firstTask.task.priority));

        taskList.replaceChildren();

        orderedTasks.forEach(({ task, index }) => {
            const li = document.createElement('li');
            const p = document.createElement('p');
            const menuButton = document.createElement('button');
            const menuIcon = document.createElement('i');

            menuIcon.classList.add('bx', 'bx-menu');
            menuIcon.setAttribute('aria-hidden', 'true');
            p.textContent = task.text;
            menuButton.classList.add('task__menu-button');
            menuButton.type = 'button';
            menuButton.dataset.menuToggle = 'true';
            menuButton.setAttribute('aria-label', `Abrir opciones para ${task.text}`); 
            menuButton.append(menuIcon);

            li.append(p,menuButton);

            menuButton.addEventListener('click', () => {

                const sameMenu = li.querySelector<HTMLDivElement>('.li__options');

                if(sameMenu) {
                    sameMenu.remove();
                    return;
                }

                const liActive = taskList.querySelectorAll<HTMLDivElement>('.li__options')
                liActive.forEach((el) => el.remove());

                const optionsMenu = createOptionsMenu(task,index,callBack,li);

                li.append(optionsMenu);
                setPosition(li,optionsMenu)
            });

            if(task.priority) {
                li.classList.add('priority');
            }

            fragment.appendChild(li);
        });

        taskList.appendChild(fragment);
}


function createOptionButton(text: string, iconClass: string) {
    const button = document.createElement('button');
    const icon = document.createElement('i');

    button.type = 'button';
    button.classList.add('li__option');
    icon.classList.add('bx', iconClass);
    icon.setAttribute('aria-hidden', 'true');
    button.append(text, icon);

    return button;
}

function createOptionsMenu(task: Task,index:number,callback: RenderTasksCallBack,li: HTMLLIElement) {
    const optionsMenu = document.createElement('div');
    optionsMenu.classList.add('li__options');
    optionsMenu.setAttribute('role', 'menu');
    
    const deleteButton = createOptionButton('Eliminar', 'bx-trash');
        deleteButton.addEventListener('click', () => {
            callback.remover(index);
        });

    const editButton = createOptionButton('Editar', 'bx-edit');
        editButton.addEventListener('click', () => {
            editTask(li, task, index, callback);
        });

    const priorityButton = createOptionButton(task.priority ? 'Priorizado' : 'Priorizar', 'bx-star');

    if(task.priority) {
        priorityButton.classList.add('li__option--active');
    }
        
        priorityButton.addEventListener('click', () => {
            callback.priority(task);
        });

    optionsMenu.append(deleteButton, editButton, priorityButton);

    return optionsMenu;
}

document.addEventListener('click', (e) => {
    if(e.target instanceof HTMLElement) {
        if(!e.target.closest('.li__options') && !e.target.closest('[data-menu-toggle]')) {
            const activeMenus = document.querySelectorAll('.li__options');
            activeMenus.forEach((menu) => menu.remove());
        }
    }
});

window.addEventListener("resize", () => {
    const activeMenus = document.querySelectorAll('.li__options');
    activeMenus.forEach((menu) => menu.remove());
});


function editTask(
    li: HTMLLIElement, 
    task: Task, 
    index: number, 
    callback: RenderTasksCallBack
) {
    const edit = document.createElement('textarea');
    let saved = false;
    edit.value = task.text;
    edit.rows = 1;
    edit.setAttribute('aria-label', 'Editar tarea');

    li.innerHTML = '';
    li.append(edit);
    edit.focus();

    const saveEdit = () => {
        if (saved) return;
        saved = true;
        callback.edit(task, edit.value);
    }

    edit.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            saveEdit();
        }

        if (e.key === 'Escape') {
            edit.value = task.text;
            saveEdit();
        }
    });

    edit.addEventListener('blur', () => {
        saveEdit();
    });
}

function setPosition (li: HTMLLIElement, menu: HTMLDivElement) {
    const liLocation = li.getBoundingClientRect();
    const menuWidth = menu.offsetWidth;
    const menuHeight = menu.offsetHeight;   
    const gap = 8;
    let left = liLocation.right - gap;
    let top = liLocation.bottom;

    if(liLocation.right + menuWidth > window.innerWidth) {
        left = liLocation.left - menuWidth - gap;
    }

    if(liLocation.bottom + menuHeight > window.innerHeight) {
        top = liLocation.top - menuHeight;
    }

    // Entender como es que esta funcionando Math.max aqui.
    menu.style.left = `${Math.max(gap, left)}px`;
    menu.style.top = `${Math.max(gap, top)}px`;
    menu.style.position = 'fixed';
    menu.style.zIndex = '1000';
}