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

    todoHolder.appendChild(newTask)

    const title = newTask.querySelector('div > h2');
    const description = newTask.querySelector('div > p');
    const checkBTN = newTask.querySelector('img')

    return {newTask, title, description, checkBTN};
}


addTaskBTN.addEventListener('click', event => {
    const newTask = cloneTask();
    const taskContents = retrieveTask();

    if (taskContents === undefined) {
        return
    }

    newTask.title.textContent = taskContents.title;
    newTask.description.textContent = taskContents.description;

    console.log(newTask)

});



