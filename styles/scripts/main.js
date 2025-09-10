// Get elements
const num1El = document.getElementById("num1");
const num2El = document.getElementById("num2");
const opEl = document.getElementById("operation");
const calcBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");
const resultBox = document.getElementById("result");

// Calculate button
calcBtn.addEventListener("click", function () {
  const n1 = parseFloat(num1El.value);
  const n2 = parseFloat(num2El.value);
  const op = opEl.value;

  // Validation
  if (isNaN(n1) || isNaN(n2)) {
    resultBox.textContent = "Please enter valid numbers!";
    return;
  }

  let result;
  switch (op) {
    case "+": result = n1 + n2; break;
    case "-": result = n1 - n2; break;
    case "*": result = n1 * n2; break;
    case "/": result = n2 === 0 ? "Cannot divide by zero" : n1 / n2; break;
    default: result = "Invalid Operation";
  }

  resultBox.textContent = "Result: " + result;
});

// Clear button
clearBtn.addEventListener("click", function () {
  num1El.value = "";
  num2El.value = "";
  resultBox.textContent = "Result will appear here";
});

