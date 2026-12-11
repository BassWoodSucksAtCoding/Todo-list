const dayDiv = document.querySelector("#days");

function populateDiv() {
    for (let i = 0; i < 35; i++) {
        const newButton = document.createElement("button");
        newButton.textContent = i;
        if (i < 31) {
            newButton.classList.add("valid-date");
        } else {
            newButton.classList.add("invalid-date");
        }
        dayDiv.appendChild(newButton);
    }
}

populateDiv()