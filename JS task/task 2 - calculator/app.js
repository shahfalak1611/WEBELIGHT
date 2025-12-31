
let history = [];


const resultElement = document.getElementById("result");
const historyElement = document.getElementById("history");

function calculate(operator) {
  const num1 = Number(document.getElementById("num1").value);
  const num2 = Number(document.getElementById("num2").value);


  if (isNaN(num1) || isNaN(num2)) {
    alert("Please enter valid numbers.");
    return;
  }

  let result;

  // Perform calculation
  switch (operator) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      if (num2 === 0) {
        alert("Division by zero is not allowed.");
        return;
      }
      result = num1 / num2;
      break;
  }

  // Display result
  resultElement.textContent = `Result: ${result}`;

  // Save calculation in session history
  const calculation = `${num1} ${operator} ${num2} = ${result}`;
  history.push(calculation);

  // Update history UI
  const li = document.createElement("li");
  li.textContent = calculation;
  historyElement.appendChild(li);
}
