import "./styles.css";
import "./reset.css";

const addTaskBTN = document.querySelector("#add-task");
const todoHolder = document.querySelector("#todo-holder")

console.log(addTaskBTN)
addTaskBTN.addEventListener('click', event => {
    event.preventDefault();
    const newTask = document.createElement('div');
    newTask.classList.add('task');
    newTask.textContent = "Lorem Ipsum"
    todoHolder.appendChild(newTask);

});


