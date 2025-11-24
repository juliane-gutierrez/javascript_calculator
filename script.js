/*








*/

// let is a variable that can change anytime //

let currentNumber  = ''; // Stores the current number being typed
let previousNumber = ''; // Stores the previous number entered
let operation = ''; // Enables user to select the operation + - * /


const display = document.getElementById('display');   //getElementById is used to access the HTML element with the specified ID, only have one ID per document /
// display is the name of the class we are going to create on html for this / const = only the TEXT inside can be changed

function updateDisplay(value) {
    display.textContent = value;
} //function is a block of code designed to perform a particular task, updateDisplay is the name of the function, value is the parameter passed to the function
/* this functions updates the user on what is displayed on the screen  */


function appendNumber(num) {  //appen means update
    currentNumber += num; // This is the same as saying: the current Number is equal to the currentNumber plus num
    updateDisplay(currentNumber); // this calls the function to update the display with the current number

}

function chooseOperation(op) {
    if (currentNumber === '') return; // if the current number is equal to # return that number

    if (previousNumber !== '') {  // curly {} is used when calling a function
        calculate();
    }


operation = op;

previousNumber = currentNumber ;

currentNumber  = '';


}

// This functions is actually doing the actual math calculations //
function calculate() {
    const prev = parseFloat(previousNumber);
    const current = parseFloat(currentNumber);

    if (isNaN(prev) || isNaN(current)); //isNaN is inbuilt in JS and means "is Not a Number"

    switch (operation) {
        // if the operation is +, add the numbers
        case '+':
            result = prev + current;
            break; // Exit the switch statement

        case '-':
            result = prev - current;
            break;

        case '*':
            result = prev * current;
            break;

        case '/':
            
            if (current === 0) {
                alert('Cannot divide by zero!');  // alert is a popup message builtin JS
                clearCalculator();
                return;
            }
            result = prev / current;
            break;
            default: 
                return;
    }

currentNumber = result.toString();

operation = '';
previousNumber = '';

updateDisplay(currentNumber);

}

function clearCalculator() {
    currentNumber = '';
    previousNumber = '';
    operation = '';

    updateDisplay('0');
}

updateDisplay('0');
