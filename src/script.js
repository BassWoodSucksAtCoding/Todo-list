import "./styles.css";
import "./reset.css";
import "./taskRetriever.js";
import "./calendar.js";

import radioOn from "../Images/radio-button-on.svg";
import radioOff from "../Images/radio-button-off.svg";

const checkBTN = document.querySelector("#progenitor-task > img");
const progenitorTask = document.querySelector("#progenitor-task");
const title = progenitorTask.querySelector("div > h2");
const description = progenitorTask.querySelector("div > p");

checkBTN.addEventListener("click", (event) => {
    if (checkBTN.src === radioOn) {
        checkBTN.src = radioOff;

        resetStyles(title);
        resetStyles(description);
    } else {
        checkBTN.src = radioOn;

        checkedStyles(title);
        checkedStyles(description);
    }
});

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
