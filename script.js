let expression = "";
const expressionEl = document.getElementById("expression");
const resultEl = document.getElementById("result");
const historyList = document.getElementById("history-list");

function press(value) {
  if (expression === "0") expression = "";
  expression += value;
  expressionEl.textContent = expression;
}

function clearAll() {
  expression = "";
  expressionEl.textContent = "0";
  resultEl.textContent = "";
}

function backspace() {
  expression = expression.slice(0, -1);
  expressionEl.textContent = expression || "0";
}

function calculate() {
  try {
    const result = eval(expression.replace(/÷/g, "/").replace(/×/g, "*"));
    resultEl.textContent = "= " + result.toLocaleString();

    const historyItem = document.createElement("div");
    historyItem.textContent = `${expression} = ${result}`;
    historyList.prepend(historyItem);

    expression = result.toString();
  } catch {
    resultEl.textContent = "Error";
  }
}
