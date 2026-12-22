const newProjectBTN = document.querySelector("#add-project");

function retrieveProject() {
    const projectForm = document.querySelector("#new-project-dialog > form");
    const title = projectForm.elements["new-task-title"].value;

    if (title === "") {
        return undefined;
    }

    return { title };
}

function createProject(projectContents) {
    const projectHolder = document.querySelector("#projects-holder")
    const newProjectBTN = document.createElement("button")
    newProjectBTN.textContent = projectContents.title
    projectHolder.appendChild(newProjectBTN)
}

function resetDialog() {
    const projectDialog = document.querySelector("#new-project-dialog")
    projectDialog.close()

    const projectForm = document.querySelector("#new-project-dialog > form");
    projectForm.reset();
}

newProjectBTN.addEventListener("click", event => {
    event.preventDefault();
    const projectContents = retrieveProject()
    createProject(projectContents)
    resetDialog()
})