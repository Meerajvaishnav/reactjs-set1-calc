import React, { useState } from "react";
import "./App.css";

function App() {
  const [display, setDisplay] = useState("");
  const [num1, setNum1] = useState(null);
  const [operator, setOperator] = useState(null);
  const [result, setResult] = useState("");

  // Handle number input
  const handleNumber = (value) => {
    setDisplay(display + value);
  };

  // Handle operator input
  const handleOperator = (op) => {
    if (display === "") return;
    setNum1(parseFloat(display));
    setOperator(op);
    setDisplay("");
  };

  // Clear everything
  const clear = () => {
    setDisplay("");
    setNum1(null);
    setOperator(null);
    setResult("");
  };

  // Remove last character
  const backspace = () => {
    setDisplay(display.slice(0, -1));
  };

  // Calculate result for standard operators
  const calculate = () => {
    if (num1 === null || operator === null || display === "") return;
    const num2 = parseFloat(display);
    let res = 0;

    switch (operator) {
      case "+":
        res = num1 + num2;
        break;
      case "-":
        res = num1 - num2;
        break;
      case "*":
        res = num1 * num2;
        break;
      case "/":
        if (num2 === 0) {
          setResult("Cannot divide by zero");
          return;
        }
        res = num1 / num2;
        break;
      default:
        return;
    }

    setResult(res);
    setDisplay(res.toString());
    setNum1(null);
    setOperator(null);
  };

  // Part a: Evaluate expression (a+b)/(a-b)*(a+b), b = a-15
  const evaluateExpression = () => {
    let a = parseFloat(display);
    if (isNaN(a)) {
      setResult("Enter a number");
      return;
    }
    let b = a - 15;
    if (a - b === 0) {
      setResult("Cannot divide by zero");
      return;
    }
    let value = ((a + b) / (a - b)) * (a + b);
    setResult(value);
  };

  // Part b: Sum of squares of digits
  const modSumSquare = () => {
    let digits = display.toString();
    let sum = 0;
    for (let d of digits) {
      if (!isNaN(d)) sum += Number(d) * Number(d);
    }
    setResult(sum);
  };

  // Part c: Even/Odd check
  const checkEvenOdd = () => {
    let n = parseInt(display);
    if (isNaN(n)) setResult("Enter a number");
    else setResult(n % 2 === 0 ? "Even" : "Odd");
  };

  return (
    <div className="calculator">
      <h2>ReactJS Calculator</h2>

      <div className="display">
        <input type="text" value={display} readOnly />
        <div className="result">{result}</div>
      </div>

      {/* Standard calculator buttons */}
      <div className="buttons">
        <button className="red" onClick={clear}>C</button>
        <button onClick={backspace}>⌫</button>
        <button onClick={() => handleOperator("/")}>÷</button>
        <button onClick={() => handleOperator("*")}>×</button>

        <button onClick={() => handleNumber("7")}>7</button>
        <button onClick={() => handleNumber("8")}>8</button>
        <button onClick={() => handleNumber("9")}>9</button>
        <button onClick={() => handleOperator("-")}>−</button>

        <button onClick={() => handleNumber("4")}>4</button>
        <button onClick={() => handleNumber("5")}>5</button>
        <button onClick={() => handleNumber("6")}>6</button>
        <button onClick={() => handleOperator("+")}>+</button>

        <button onClick={() => handleNumber("1")}>1</button>
        <button onClick={() => handleNumber("2")}>2</button>
        <button onClick={() => handleNumber("3")}>3</button>
        <button className="green" onClick={calculate}>=</button>

        <button className="zero" onClick={() => handleNumber("0")}>0</button>
        <button onClick={() => handleNumber(".")}>.</button>
      </div>

      {/* Extra lab buttons */}
      <div className="extra">
        <button onClick={evaluateExpression}>Evaluate (a+b)/(a-b)*(a+b)</button>
        <button onClick={modSumSquare}>MoD_Sum_square</button>
        <button onClick={checkEvenOdd}>Even_ODD</button>
      </div>
    </div>
  );
}

export default App;
