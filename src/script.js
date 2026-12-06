import "./styles.css";
import "./reset.css";

const addTaskBTN = document.querySelector("#add-task");
const projectsHolder = document.querySelector("#projects-holder")

console.log(addTaskBTN)
addTaskBTN.addEventListener('click', event => {
    event.preventDefault();
    const newTask = document.createElement('div');
    newTask.classList.add('task');
    projectsHolder.appendChild(newTask);
});


