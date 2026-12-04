// ============================================
// FUNCTION DECLARATION
// Traditional way of creating a function
// ============================================

// function myFun() {
//     document.write('<p>This is my Function...</p>');
// }


// ============================================
// FUNCTION EXPRESSION
// Function stored inside a variable
// ============================================

// const myFun = function () {
//     document.write('<p>This is my Function...</p>');
// }


// ============================================
// ARROW FUNCTION
// Modern ES6 syntax for creating functions
// ============================================

const myFun = () => {
    // Display a paragraph on the webpage
    document.write('<p>This is my Function...</p>');
};


// ============================================
// FUNCTION WITH PARAMETERS
// Receives two values and displays their sum
// ============================================

function total(num1, num2) {

    // Calculate addition of both numbers
    let res = num1 + num2;

    // Display result using template literals
    document.write(`<p>${num1} + ${num2} = ${res}</p>`);
}


// ============================================
// FUNCTION WITH RETURN VALUE
// Returns the square of a number
// ============================================

function squarer(num) {

    // Calculate square
    let sq = num * num;

    // Return result back to caller
    return sq;
}


// ============================================
// CALLING THE ARROW FUNCTION
// The function executes each time it is called
// ============================================

myFun();
myFun();
myFun();


// ============================================
// CALLING total() FUNCTION
// Arguments are passed to parameters
// ============================================

total(12, 37);
total(10, 7);
total(1, 107);


// ============================================
// USING FUNCTION RETURN VALUE
// ============================================

// Store a value in variable
let num = 14;

// Call squarer() and save returned value
let res = squarer(num);

// Display result
document.write(`<p>The square of ${num} is ${res}</p>`);


// Directly using returned value inside template literal
num = 7;
document.write(`<p>The square of ${num} is ${squarer(num)}</p>`);

num = 9;
document.write(`<p>The square of ${num} is ${squarer(num)}</p>`);

num = 5;
document.write(`<p>The square of ${num} is ${squarer(num)}</p>`);

num = 13;
document.write(`<p>The square of ${num} is ${squarer(num)}</p>`);


// ============================================
// OUTPUT SUMMARY
// ============================================
// 1. myFun() displays a message.
// 2. total() accepts parameters and performs addition.
// 3. squarer() accepts a number and returns its square.
// 4. Returned values can be stored in variables or used directly.
// ============================================