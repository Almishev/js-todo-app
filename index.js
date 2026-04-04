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

const taskInput = document.getElementById('taskInput');const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

loadTasks();

function addTask(){

    const task = taskInput.value.trim();

    if(task){
         createTaskElement(task);
            taskInput.value = '';
            saveTasks();
            

    } else{
        alert('Моля въведете задача.');


    }


}

addTaskBtn.addEventListener('click', addTask);


function createTaskElement(task){

    const listItem = document.createElement('li');
    listItem.textContent = task;

    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.textContent = 'Изтрий';
    deleteBtn.addEventListener('click', () => {
        taskList.removeChild(listItem);
        saveTasks();
    });

    listItem.appendChild(deleteBtn);
    taskList.appendChild(listItem);



}

function saveTasks(){

    let tasks = [];

    taskList.querySelectorAll('li').forEach(task => {
        tasks.push(task.textContent.trim());

    });
    localStorage.setItem('tasks', JSON.stringify(tasks));

}

function loadTasks(){
    const tasks = JSON.parse(localStorage.getItem('tasks')) || [];

    tasks.forEach(task => {
        createTaskElement(task);
    });

}



