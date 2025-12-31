const display = document.querySelector('.display');
const buttons = document.querySelectorAll('button');

let currentInput = "";
let operator = "";
let previousInput = "";   

// add event listeners to button goes through each button
buttons.forEach(button => {
    button.addEventListener("click", ()  => {
        const value = button.textContent


// clear 
if (value === "C") {
    currentInput = "";
    operator = "";
    previousInput = "";
    display.textContent = "0";
    return;
}
// Operator buttons
if (value === "+" || value === "-" || value === "*" || value === "/") {
    operator = value;
    previousInput = currentInput;
    currentInput = "";
    display.textContent = previousInput + `${operator}` + currentInput; // display with all the expression
    return;
}

// Equals to 

if (value === "="){
    if (currentInput && operator && previousInput) {
    const result = calculate(previousInput, operator, currentInput)
    display.textContent = result; // Update display
    currentInput = result.toString();
    operator = "";
    previousInput = "";
    }
    return;
}


// Number buttons 
currentInput += value;
display.textContent = previousInput + `${operator}` + currentInput; // Update
});
});

// function to perform calculations
function calculate (a, operator, b) {
    a= Number(a);
    b= Number(b);

    switch (operator) {
        case "+": return a+b;
        case "-": return a-b;
        case "*": return a*b;
        case "/": return a/b;
        default: return 0;
        
    }}
