// Name: Kimber Yanquiling
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (operations module)
// Date: November 27, 2026
function add(a, b) {
  return a + b;
}

function subtract(a, b) {
  return a - b;
}

function multiply(a, b) {
  return a * b;
}

function divide(a, b) {
  // Stop and send an error if the user divides by zero
  if (b === 0) {
    throw new Error("Division by zero is not allowed.");
  }
  return a / b;
}

function average(numbers) {
  // Add all the numbers one by one, then divide by how many there are
  let total = 0;
  for (let i = 0; i < numbers.length; i++) {
    total = total + numbers[i];
  }
  return total / numbers.length;
}

// Share the functions so other files can use them with require()
module.exports = { add, subtract, multiply, divide, average };
