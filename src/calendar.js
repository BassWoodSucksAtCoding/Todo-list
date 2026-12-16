const dayDiv = document.querySelector("#days");

import { getDaysInMonth } from "date-fns";
import { subDays } from "date-fns";
import { addDays } from "date-fns";
import { format } from "date-fns";
import { addMonths } from "date-fns";

function populateDiv(date) {
    const startDate = subDays(date.date, date.day);

    for (let i = 0; i < 42; i++) {
        const newButton = document.createElement("button");
        const newDate = addDays(startDate, i);

        newButton.textContent = newDate.getDate();

        if (newDate.getMonth() === date.date.getMonth()) {
            newButton.classList.add("valid-date");
            newButton.addEventListener("click", (event) => {
                const setDate = document.querySelector("#set-date");
                setDate.textContent = format(newDate, "MM/dd/yyyy");
                setDate.style.width = "fit-content";
            });
        } else {
            newButton.classList.add("invalid-date");
        }

        dayDiv.appendChild(newButton);
    }
}

function dePopulateDiv() {
    const validDates = dayDiv.querySelectorAll(".valid-date");
    const invalidDates = dayDiv.querySelectorAll(".invalid-date");

    validDates.forEach((date) => date.remove());
    invalidDates.forEach((date) => date.remove());
}

function formatDate(title) {
    const date = new Date(title);
    const day = date.getDay(2);
    const dayCount = getDaysInMonth(date);

    return { date, day, dayCount, title };
}

function changeMonth(changeNum) {
    const calendarTitle = document.querySelector("#calendar-title > h3");
    const date = formatDate(calendarTitle.textContent);
    const newDate = addMonths(date.date, changeNum);

    const monthName = format(newDate, "MMMM");
    calendarTitle.textContent = `${monthName} ${newDate.getFullYear()}`;
    return formatDate(newDate);
}

function updateCalendar(changeNum) {
    const newDate = changeMonth(changeNum);
    dePopulateDiv();
    populateDiv(newDate);
}

function initialiseCalendar() {
    const date = new Date();
    const firstDay = new Date(date.getFullYear(), date.getMonth(), 1);
    const formattedFirstDay = formatDate(firstDay);
    populateDiv(formattedFirstDay);
}

initialiseCalendar();

const previousMonth = document.querySelector("#previous-month");
const nextMonth = document.querySelector("#next-month");

previousMonth.addEventListener("click", (event) => {
    updateCalendar(-1);
});

nextMonth.addEventListener("click", (event) => {
    updateCalendar(1);
});


const setDate = document.querySelector("#set-date")
setDate.addEventListener("click", event => {
    const calendar = document.querySelector("#calendar")
    if (calendar.style.display === "block") {
        calendar.style.display = "none"
    } else {
        calendar.style.display = "block"
    }
})