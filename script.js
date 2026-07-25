let display = document.getElementById("display");
let history = document.getElementById("history");


function addValue(value) {

    display.value += value;

}


function clearDisplay() {

    display.value = "";

}


function calculate() {

    try {

        let result = eval(display.value);

        history.innerHTML += display.value + " = " + result + "<br>";

        display.value = result;

    }

    catch {

        display.value = "Error";


    }

}
function backspace() {

    display.value = display.value.slice(0, -1);

}
document.addEventListener("keydown", function(event) {

    event.preventDefault();

    let key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === "-" ||
        key === "*" ||
        key === "/" ||
        key === "."
    ) {

        addValue(key);

    }

    else if (key === "Enter") {

    event.preventDefault();
    calculate();

    }

    else if (key === "Backspace") {

        backspace();

    }

    else if (key === "Escape") {

        clearDisplay();

    }

});
function clearHistory() {

    history.innerHTML = "";

}