import {initialiseTasks} from "./taskRetriever.js"

const newProjectBTN = document.querySelector("#add-project");

function retrieveProject() {
    const projectForm = document.querySelector("#new-project-dialog > form");
    const title = projectForm.elements["new-task-title"].value;

    if (title === "") {
        return undefined;
    }

    return { title };
}

function addEvent(newProjectBTN) {
    newProjectBTN.addEventListener('click', event => {
        const projectTitle = document.querySelector("#main > h1")
        projectTitle.textContent = newProjectBTN.textContent

        const todoHolder = document.querySelector("#todo-holder");
        while (todoHolder.lastElementChild) {
            todoHolder.removeChild(todoHolder.lastElementChild);
        }
        initialiseTasks()
    })
}

function createProject(projectContents) {
    const projectHolder = document.querySelector("#projects-holder")
    const newProjectBTN = document.createElement("button")
    newProjectBTN.textContent = projectContents.title
    newProjectBTN.classList.add("invisible-buttons")
    projectHolder.appendChild(newProjectBTN)

    addEvent(newProjectBTN)
}

function resetDialog() {
    const projectDialog = document.querySelector("#new-project-dialog")
    projectDialog.close()

    const projectForm = document.querySelector("#new-project-dialog > form");
    projectForm.reset();
}

function initialiseProjects() {
  
    const projectContentsArray = JSON.parse(localStorage.getItem("projectContentsArray")) || [];
        
    if (Array.isArray(projectContentsArray) === false) {
        localStorage.setItem("projectContentsArray", JSON.stringify([]))
    } else {
        projectContentsArray.forEach(projectContents => {
            createProject(projectContents)
        })
    }
}

newProjectBTN.addEventListener("click", event => {
    event.preventDefault();
    const projectContents = retrieveProject()
    if (projectContents === undefined) {
        return;
    }
    createProject(projectContents)

    const projectContentsArray = JSON.parse(localStorage.getItem("projectContentsArray")) || [];
    projectContentsArray.push(projectContents)
    localStorage.setItem("projectContentsArray", JSON.stringify(projectContentsArray))
    resetDialog()
})

initialiseProjects()

const inbox = document.querySelector("#inbox-btn")
addEvent(inbox)