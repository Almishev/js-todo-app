async function loadPartials() {
    const headerEl = document.getElementById('site-header');
    const footerEl = document.getElementById('site-footer');
    if (!headerEl || !footerEl) return;

    try {
        const [headerHtml, footerHtml] = await Promise.all([
            fetch('header.html').then((r) => r.text()),
            fetch('footer.html').then((r) => r.text()),
        ]);
        headerEl.innerHTML = headerHtml.trim();
        footerEl.innerHTML = footerHtml.trim();
    } catch {
        /* file:// или мрежа — частите остават празни */
    }
}

loadPartials();

const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

loadTasks();

function addTask() {
    const task = taskInput.value.trim();

    if (task) {
        createTaskElement({ text: task, completed: false });
        taskInput.value = '';
        saveTasks();
    } else {
        alert('Моля въведете задача.');
    }
}

addTaskBtn.addEventListener('click', addTask);

function syncCompleteButton(button, listItem) {
    button.textContent = listItem.classList.contains('completed') ? 'Възстанови' : 'Завърши';
}

function createTaskElement(task) {
    const text = typeof task === 'string' ? task : task.text;
    const completed = typeof task === 'string' ? false : !!task.completed;

    const listItem = document.createElement('li');
    if (completed) listItem.classList.add('completed');

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = text;

    const completeBtn = document.createElement('button');
    completeBtn.type = 'button';
    completeBtn.classList.add('complete-btn');
    syncCompleteButton(completeBtn, listItem);
    completeBtn.addEventListener('click', () => {
        listItem.classList.toggle('completed');
        syncCompleteButton(completeBtn, listItem);
        saveTasks();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = 'Изтрий';
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(listItem);
        saveTasks();
    });

    const actions = document.createElement('div');
    actions.className = 'task-actions';
    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    listItem.appendChild(textSpan);
    listItem.appendChild(actions);
    taskList.appendChild(listItem);
}

function normalizeStoredTasks(raw) {
    if (!Array.isArray(raw)) return [];
    return raw
        .map((item) => {
            if (typeof item === 'string') {
                return { text: item, completed: false };
            }
            if (item && typeof item.text === 'string') {
                return { text: item.text, completed: !!item.completed };
            }
            return null;
        })
        .filter(Boolean);
}

function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll('li').forEach((li) => {
        const textEl = li.querySelector('.task-text');
        if (!textEl) return;
        tasks.push({
            text: textEl.textContent.trim(),
            completed: li.classList.contains('completed'),
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasks() {
    let raw;
    try {
        raw = JSON.parse(localStorage.getItem('tasks'));
    } catch {
        raw = [];
    }
    normalizeStoredTasks(raw || []).forEach((task) => createTaskElement(task));
}
