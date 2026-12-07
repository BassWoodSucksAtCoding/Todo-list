const addTaskBTN = document.querySelector("#add-task");
const todoHolder = document.querySelector("#todo-holder")

function retrieveTask() {
    const taskForm = document.querySelector("#new-task > form");
    const description = taskForm.elements["new-task-desc"].value;
    const title = taskForm.elements["new-task-title"].value;

    if ((description === "" || title === "")) {
        return undefined
    }

    return {description, title}
};

function cloneTask() {
    const progenitorTask = document.querySelector("#progenitor-task");
    const newTask = progenitorTask.cloneNode(true);
    newTask.id = null;

    const titleH2 = newTask.querySelector('div > h2');
    const descP = newTask.querySelector('div > p');

    return {titleH2, descP};
}

addTaskBTN.addEventListener('click', event => {
    console.log("aaa")

    const newTask = document.createElement('div');
    newTask.classList.add('task');

    const taskContents = retrieveTask();

    if (taskContents === undefined) {
        return
    }

    const newTitle = document.createElement('h2');
    newTitle.textContent = taskContents.title;
    newTask.appendChild(newTitle);

    const newDesc = document.createElement('p');
    newDesc.textContent = taskContents.description;
    newTask.appendChild(newDesc);

    todoHolder.appendChild(newTask);
});



