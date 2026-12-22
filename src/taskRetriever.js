const addTaskBTN = document.querySelector("#add-task");
const todoHolder = document.querySelector("#todo-holder");

import radioOn from "../Images/radio-button-on.svg";
import radioOff from "../Images/radio-button-off.svg";

function addCheckEvent(newTask) {
    const checkBTN = newTask.newTask.querySelector("img")
    checkBTN.addEventListener("click", (event) => {
        if (checkBTN.src === radioOn) {
            checkBTN.src = radioOff;

            resetStyles(newTask.title);
            resetStyles(newTask.description);
        } else {
            checkBTN.src = radioOn;

            checkedStyles(newTask.title);
            checkedStyles(newTask.description);
        }
    });
}

function resetStyles(component) {
    component.style.textDecoration = "none";
    component.style.fontStyle = "";
    component.style.color = "#ffffff";
}

function checkedStyles(component) {
    component.style.textDecoration = "line-through";
    component.style.fontStyle = "italic";
    component.style.color = "#ffffff67";
}

function retrieveTask() {
    const taskForm = document.querySelector("#new-task > form");
    const description = taskForm.elements["new-task-desc"].value;
    const title = taskForm.elements["new-task-title"].value;
    const dueDate = document.querySelector("#set-date").textContent;
    const projectTitle = document.querySelector("#main > h1").textContent

    if (description === "" || title === "") {
        return undefined;
    }

    return { description, title, dueDate, projectTitle};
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

    return { newTask, title, description, checkBTN, dueDate};
}

function resetDialog() {
    const taskForm = document.querySelector("#new-task > form");
    taskForm.reset();

    const dueDate = document.querySelector("#set-date");
    dueDate.textContent = "Set Date";

    const newTaskDialog = document.querySelector("#new-task");
    newTaskDialog.close();
}

function addDataToTask(taskContents) {
    const newTask = cloneTask();
    addCheckEvent(newTask)

    newTask.title.textContent = taskContents.title;
    newTask.description.textContent = taskContents.description;

    if (taskContents.dueDate !== "Set Date") {
        newTask.dueDate.textContent = `Due: ${taskContents.dueDate}`;
    } else {
        newTask.dueDate.textContent = `Due: No due date`;
    }
}

addTaskBTN.addEventListener("click", (event) => {
    event.preventDefault();
    const taskContents = retrieveTask();

    if (taskContents === undefined) {
        return;
    }

    addDataToTask(taskContents);
    resetDialog();

    const taskContentsArray = JSON.parse(localStorage.getItem("taskContentsArray")) || [];
    
    taskContentsArray.push(taskContents)
    localStorage.setItem("taskContentsArray", JSON.stringify(taskContentsArray))
});

export function initialiseTasks() {
    const taskContentsArray = JSON.parse(localStorage.getItem("taskContentsArray")) || [];
    const projectTitle = document.querySelector("#main > h1").textContent
    
        
    if (Array.isArray(taskContentsArray) === false) {
        localStorage.setItem("taskContentsArray", JSON.stringify([]))
    } else {
        taskContentsArray.forEach(taskContents => {
            // console.log(`Taskcontent projectitle: ${taskContents.projectTitle}`)
            if (taskContents.projectTitle === projectTitle || projectTitle === "Inbox") {
                addDataToTask(taskContents)
            }

            if(taskContents.projectTitle === undefined) {
                taskContents.projectTitle = "Inbox"
            }
        })
    }
}

initialiseTasks()
