// Name: Kimber Yanquiling
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator
// Date: November 27, 2026
const operations = require("./operations");
const formatter = require("./formatter");
const path = require("path");

// process.argv holds what was typed. The first two items are node and this file,
// so slice(2) skips them. Example: node index.js add 12 8 -> ["add", "12", "8"]
const input = process.argv.slice(2);
const operation = input[0];
const numbers = input.slice(1).map(Number); // turn the text into real numbers

console.log("Modular Calculator by Kimber Yanquiling");
// Built-in path module: prints only the folder name
console.log("Program folder:", path.basename(__dirname));

// Check if any of the numbers is not a real number
let hasBadNumber = false;
for (let i = 0; i < numbers.length; i++) {
  if (isNaN(numbers[i])) {
    hasBadNumber = true;
  }
}

try {
  if (operation === undefined || numbers.length === 0 || hasBadNumber) {
    console.log("Usage: node index.js <add|subtract|multiply|divide|average> <number> [number ...]");
  } else {
    let result;

    if (operation === "average") {
      result = operations.average(numbers); // average accepts any amount of numbers
    } else if (
      operation === "add" ||
      operation === "subtract" ||
      operation === "multiply" ||
      operation === "divide"
    ) {
      // These four need exactly two numbers
      if (numbers.length !== 2) {
        throw new Error("This operation requires exactly two numbers.");
      }
      result = operations[operation](numbers[0], numbers[1]);
    } else {
      throw new Error("Unknown operation: " + operation);
    }

    console.log(formatter.formatResult(operation, numbers, result));
  }
} catch (error) {
  // Print a friendly message instead of crashing
  console.log("Error: " + error.message);
}
