const dayDiv = document.querySelector("#days");
import { getDaysInMonth } from "date-fns";
import { da } from "date-fns/locale";

function populateDiv() {
    for (let i = 0; i < 35; i++) {
        const newButton = document.createElement("button");
        newButton.textContent = i + 1;
        if (i < 31) {
            newButton.classList.add("valid-date");
        } else {
            newButton.classList.add("invalid-date");
        }
        dayDiv.appendChild(newButton);
    }
}

function formatDate(title) {
    const date = new Date(title)

    const day = date.getDay(2)
    const dayCount = getDaysInMonth(date)

    return {day, dayCount}
}

populateDiv()
console.log(formatDate("February 2024"))