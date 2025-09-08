<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Simple Calculator</title>
  <style>
    body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
    input, select, button { margin: 5px; padding: 8px; font-size: 16px; }
  </style>
</head>
<body>
  <h2>Simple Calculator</h2>

  <!-- Input numbers -->
  <input type="number" id="num1" placeholder="First Number">
  <input type="number" id="num2" placeholder="Second Number">

  <!-- Operation -->
  <select id="operation">
    <option value="+">+</option>
    <option value="-">-</option>
    <option value="*">*</option>
    <option value="/">/</option>
  </select>

  <!-- Button -->
  <button onclick="calculate()">Calculate</button>

  <!-- Result -->
  <h3 id="result">Result: </h3>

  <script>
    function calculate() {
      let num1 = parseFloat(document.getElementById("num1").value);
      let num2 = parseFloat(document.getElementById("num2").value);
      let op = document.getElementById("operation").value;
      let result;

      if (isNaN(num1) || isNaN(num2)) {
        result = "Please enter valid numbers.";
      } else {
        switch(op) {
          case "+": result = num1 + num2; break;
          case "-": result = num1 - num2; break;
          case "*": result = num1 * num2; break;
          case "/": result = num2 !== 0 ? num1 / num2 : "Error! Division by zero"; break;
          default: result = "Invalid Operation";
        }
      }

      document.getElementById("result").innerText = "Result: " + result;
    }
  </script>
</body>
</html>
