const stinput = document.getElementById("stinput");
const ndinput = document.getElementById("ndinput");
const operation = document.getElementById("operation");
const calc = document.getElementById("calc");
const result = document.getElementById("result");

calc.addEventListener("click", calculate);

function calculate() {
    switch (operation.value) {
        case "sum":
            result.innerText = "Rezultāts: " + (+stinput.value + +ndinput.value);
            break;
        case "sub":
            result.innerText = "Rezultāts: " + (+stinput.value - +ndinput.value);
            break;
        case "mul":
            result.innerText = "Rezultāts: " + (+stinput.value * +ndinput.value);
            break;
        case "dev":
            result.innerText = "Rezultāts: " + (+stinput.value / +ndinput.value);
            break;
        case "exp":
            result.innerText = "Rezultāts: " + (stinput.value ** ndinput.value);
            break;
    }
}