let number = 50;

// Check Even or Odd
if (number % 2 === 0) {
  console.log("Even Number");
} else {
  console.log("Odd Number");
}

// Check Positive, Negative or Zero
if (number > 0) {
  console.log("Positive Number");
} else if (number < 0) {
  console.log("Negative Number");
} else {
  console.log("Zero");
}

// Square and Half
let square = number * number;
let half = number / 2;

console.log("Square = " + square);
console.log("Half = " + half);

// Check Greater than 100
if (number > 100) {
  console.log("Greater than 100");
} else {
  console.log("Not Greater than 100");
}