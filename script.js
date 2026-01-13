// My First Calculator Project
// This calculator can do basic math operations

// Get the display element
let display = document.getElementById('display');
let currentValue = '0';

// Get all the buttons
let numberButtons = document.querySelectorAll('.num');
let operatorButtons = document.querySelectorAll('.op');
let equalsButton = document.getElementById('equals');
let clearButton = document.getElementById('clear');
let deleteButton = document.getElementById('delete');

// Function to update the display
function updateDisplay() {
    display.innerText = currentValue;
}

// Add click listeners to number buttons
numberButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        let number = button.innerText;

        // If display shows 0 or ERROR, replace it
        if (currentValue === '0' || currentValue === 'ERROR') {
            currentValue = number;
        } else {
            currentValue = currentValue + number;
        }

        updateDisplay();
    });
});

// Add click listeners to operator buttons
operatorButtons.forEach(function (button) {
    button.addEventListener('click', function () {
        let operator = button.innerText;

        // Don't add operator if there's an error
        if (currentValue === 'ERROR') {
            return;
        }

        // Add the operator to current value
        currentValue = currentValue + operator;
        updateDisplay();
    });
});

// Equals button - calculate the result
equalsButton.addEventListener('click', function () {
    try {
        // Replace calculator symbols with JavaScript operators
        let expression = currentValue.replace(/×/g, '*').replace(/÷/g, '/');

        // Calculate the result
        let result = eval(expression);

        // Update the display with result
        currentValue = result.toString();
        updateDisplay();
    } catch (error) {
        // If something goes wrong, show error
        currentValue = 'ERROR';
        updateDisplay();
    }
});

// Clear button - reset everything
clearButton.addEventListener('click', function () {
    currentValue = '0';
    updateDisplay();
});

// Delete button - remove last character
deleteButton.addEventListener('click', function () {
    if (currentValue.length > 1) {
        currentValue = currentValue.slice(0, -1);
    } else {
        currentValue = '0';
    }
    updateDisplay();
});