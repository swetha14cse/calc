// Simple Calculator in JavaScript

function calculator(num1, num2, operation) {
  let result;

  switch (operation) {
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
      result = num2 !== 0 ? num1 / num2 : "Error! Division by zero";
      break;
    default:
      result = "Invalid operation";
  }

  return result;
}

// Example usage:
console.log("2 + 3 =", calculator(2, 3, "+"));
console.log("10 - 4 =", calculator(10, 4, "-"));
console.log("6 * 7 =", calculator(6, 7, "*"));
console.log("8 / 2 =", calculator(8, 2, "/"));
