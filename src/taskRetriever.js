const addTaskBTN = document.querySelector("#add-task");
const todoHolder = document.querySelector("#todo-holder");

function retrieveTask() {
    const taskForm = document.querySelector("#new-task > form");
    const description = taskForm.elements["new-task-desc"].value;
    const title = taskForm.elements["new-task-title"].value;
    const dueDate = document.querySelector("#set-date").textContent;
    console.log(dueDate);

    if (description === "" || title === "") {
        return undefined;
    }

    return { description, title, dueDate };
}

function cloneTask() {
    const progenitorTask = document.querySelector("#progenitor-task");
    const newTask = progenitorTask.cloneNode(true);
    newTask.id = null;

    todoHolder.appendChild(newTask);

    const title = newTask.querySelector("div > h2");
    const description = newTask.querySelector("div > p");
    const dueDate = newTask.querySelector("div > h5");
    const checkBTN = newTask.querySelector("img");

    return { newTask, title, description, checkBTN, dueDate };
}

function resetDialog() {
    const taskForm = document.querySelector("#new-task > form");
    taskForm.reset();

    const dueDate = document.querySelector("#set-date");
    dueDate.textContent = "Set Date";
}

addTaskBTN.addEventListener("click", (event) => {
    event.preventDefault();
    const taskContents = retrieveTask();

    if (taskContents === undefined) {
        return;
    }

    const newTask = cloneTask();

    newTask.title.textContent = taskContents.title;
    newTask.description.textContent = taskContents.description;

    if (taskContents.dueDate.textContent !== "Set Date") {
        newTask.dueDate.textContent = `Due: ${taskContents.dueDate}`;
    }

    resetDialog();
    const newTaskDialog = document.querySelector("#new-task");
    newTaskDialog.close();
});
