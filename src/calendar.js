const dayDiv = document.querySelector("#days");
import { getDaysInMonth } from "date-fns";
import { subDays } from "date-fns";
import { addDays } from "date-fns";
import { getMonth } from "date-fns";

function populateDiv(date) {
    const startDate = subDays(date.date, date.day)

    for (let i = 0; i < 35; i++){
        const newButton = document.createElement("button");
        const newDate = addDays(startDate, i)

        newButton.textContent = newDate.getDate();

        if (newDate.getMonth() === date.date.getMonth()) {
            newButton.classList.add("valid-date")
        } else {
            newButton.classList.add("invalid-date")
        }


        dayDiv.appendChild(newButton);
    }
}

function formatDate(title) {
    const date = new Date(title)
    const day = date.getDay(2)
    const dayCount = getDaysInMonth(date)

    return {date, day, dayCount, title}
}


const date = formatDate("December 2026")
populateDiv(date)