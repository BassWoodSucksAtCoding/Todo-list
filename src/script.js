import "./styles.css";
import "./reset.css";
import "./taskRetriever.js"

import radioOn from '../Images/radio-button-on.svg';
import radioOff from '../Images/radio-button-off.svg';

const checkBTN = document.querySelector("#progenitor-task > img")
checkBTN.addEventListener('click', event => {
    if (checkBTN.src === radioOn) {
        checkBTN.src = radioOff;
    } else {
        checkBTN.src = radioOn;
    }

    console.log("hey")
})

