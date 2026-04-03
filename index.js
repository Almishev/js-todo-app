
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('add-task');
const taskList = document.getElementById('task-list');

loadTasks();

function addTask(){

    const task = taskInput.value.trim();

    if(task){
         createTaskElement(task);
            taskInput.value = '';
            saveTasks();
            

    } else{
        alert('Please enter a task.');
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



