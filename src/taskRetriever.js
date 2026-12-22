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

function deleteTask(newTask, taskContents) {
    const taskContentsArray = JSON.parse(localStorage.getItem("taskContentsArray")) || [];

    let counter = 0
    for (let item of taskContentsArray){
        console.log(item)
        if (item.id === taskContents.id) {
            taskContentsArray.splice(counter,1)
        }
        counter += 1
    }
    newTask.newTask.remove()

    localStorage.setItem("taskContentsArray", JSON.stringify(taskContentsArray))
}

function addButtonEvents(newTask, taskContents) {
    newTask.deleteBTN.addEventListener('click', event =>{
        deleteTask(newTask, taskContents) 
    })

    newTask.editBTN.addEventListener('click', event => {
        const newTaskDialog = document.querySelector("#new-task")
        newTaskDialog.showModal()

        const confirmBTN = newTaskDialog.querySelector("#add-task")
        const closeBTN = newTaskDialog.querySelector(".close")

        const newConfirmBTN = confirmBTN.cloneNode(true)
        const newCloseBTN = closeBTN.cloneNode(true)
        const newTaskButtons = newTaskDialog.querySelector(".new-task-buttons")

        newTaskButtons.appendChild(newConfirmBTN)
        newTaskButtons.appendChild(newCloseBTN)

        confirmBTN.style.display = "none"
        closeBTN.style.display = "none"


        const taskForm = document.querySelector("#new-task > form");
        const description = taskForm.elements["new-task-desc"];
        description.value = taskContents.description
        const title = taskForm.elements["new-task-title"];
        title.value = taskContents.title
        const dueDate = document.querySelector("#set-date");
        dueDate.textContent = taskContents.dueDate
        const projectTitle = document.querySelector("#main > h1")
        projectTitle.textContent = taskContents.projectTitle
        const priority = taskForm.elements["set-priority"];
        priority.value = taskContents.priority


        newConfirmBTN.addEventListener('click', event => {
            event.preventDefault()

            const newTaskContents = retrieveTask()
            if (newTaskContents === undefined) {
                return
            }

            deleteTask(newTask, newTaskContents) 
            newTaskContents.id = taskContents.id  
            addDataToTask(newTaskContents);         

            newCloseBTN.remove()
            newConfirmBTN.remove()
            newTaskDialog.close()
            resetDialog()

            confirmBTN.style.display = "block"
            closeBTN.style.display = "block"
        })

        newCloseBTN.addEventListener('click', event=> {
            event.preventDefault()
            newCloseBTN.remove()
            newConfirmBTN.remove()
            newTaskDialog.close()
            resetDialog()

            confirmBTN.style.display = "block"
            closeBTN.style.display = "block"
        })
    })
}

function resetStyles(component) {
    component.style.textDecoration = "none";
    component.style.color = "#ffffff";
}

function checkedStyles(component) {
    component.style.textDecoration = "line-through";
    component.style.color = "#ffffff67";
}

function retrieveTask() {
    const taskForm = document.querySelector("#new-task > form");
    const description = taskForm.elements["new-task-desc"].value;
    const title = taskForm.elements["new-task-title"].value;
    const dueDate = document.querySelector("#set-date").textContent;
    const projectTitle = document.querySelector("#main > h1").textContent
    const priority = taskForm.elements["set-priority"].value;
    const id = crypto.randomUUID();

    if (description === "" || title === "") {
        return undefined;
    }

    return { description, title, dueDate, projectTitle, priority, id};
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
    const deleteBTN = newTask.querySelector("#delete-btn")
    const editBTN = newTask.querySelector("#edit-btn")

    return { newTask, title, description, checkBTN, dueDate, deleteBTN, editBTN};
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
        newTask.dueDate.textContent = `Due: ${taskContents.dueDate}\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Priority: ${taskContents.priority}`;
    } else {
        newTask.dueDate.textContent = `Due: No due date\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0Priority: ${taskContents.priority}`;
    }

    if (taskContents.priority === "2") {
        newTask.dueDate.style.color = "#d47b0e"
    } else if (taskContents.priority === "3") {
        newTask.dueDate.style.color = "#bb4534"
    }

    addButtonEvents(newTask, taskContents)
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
        })
    }
}

initialiseTasks()
