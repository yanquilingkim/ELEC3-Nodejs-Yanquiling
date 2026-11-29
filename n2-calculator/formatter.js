// Name: Kimber Yanquiling
// Section: IV-BSIT B
// Activity: N2 - Modular Calculator (formatter module)
// Date: November 27, 2026

function formatResult(operation, numbers, result) {
  // Each operation has its own symbol
  const symbols = { add: "+", subtract: "-", multiply: "*", divide: "/" };

  if (operation === "average") {
    // Example: average of 2, 4, 6 = 4
    return "average of " + numbers.join(", ") + " = " + result;
  }

  // Example: 12 + 8 = 20
  return numbers[0] + " " + symbols[operation] + " " + numbers[1] + " = " + result;
}

module.exports = { formatResult };
