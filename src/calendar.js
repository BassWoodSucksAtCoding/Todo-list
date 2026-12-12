const dayDiv = document.querySelector("#days");
import { getDaysInMonth } from "date-fns";
import { subDays } from "date-fns";
import { addDays } from "date-fns";

function populateDiv(date) {
    // for (let i = 0; i < 35; i++) {
    //     const newButton = document.createElement("button");
    //     newButton.textContent = i + 1;
    //     if (i < 31) {
    //         newButton.classList.add("valid-date");
    //     } else {
    //         newButton.classList.add("invalid-date");
    //     }
    //     dayDiv.appendChild(newButton);
    // }

    const startDate = subDays(date.date, date.day)

    for (let i = 0; i < 35; i++){
        const newButton = document.createElement("button");
        const newDate = addDays(startDate, i)
        newButton.textContent = newDate.getDate();


        dayDiv.appendChild(newButton);
    }
}

function formatDate(title) {
    const date = new Date(title)

    const day = date.getDay(2)
    const dayCount = getDaysInMonth(date)

    return {date, day, dayCount, title}
}

function printDates(date) {
    const startDate = subDays(date.date, date.day)
    console.log(startDate)

    for (let i = 0; i < 35; i++){
        console.log(addDays(startDate, i).getDate())
    }
}

const date = formatDate("December 2026")
populateDiv(date)