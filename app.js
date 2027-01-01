const add = (a, b) => a + b;
const subtract = (a, b) => a - b;
const multiply = (a, b) => a * b;
const divide = (a, b) => (b === 0 ? 'Cannot divide by zero' : a / b);
const modulo = (a, b) => (b === 0 ? 'Cannot modulo by zero' : a % b);
const power = (a, b) => Math.pow(a, b);

const OPERATIONS = {
  add: { symbol: '+', fn: add },
  subtract: { symbol: '-', fn: subtract },
  multiply: { symbol: '*', fn: multiply },
  divide: { symbol: '/', fn: divide },
  modulo: { symbol: '%', fn: modulo },
  power: { symbol: '^', fn: power },
};

function calculate(a, b, opKey) {
  const op = OPERATIONS[opKey];
  if (!op) throw new Error('Unsupported operation');
  return { symbol: op.symbol, value: op.fn(a, b) };
}

const numAEl = document.getElementById('numA');
const numBEl = document.getElementById('numB');
const opEl = document.getElementById('op');
const resultEl = document.getElementById('result');
const historyEl = document.getElementById('history');

document.getElementById('calcBtn').addEventListener('click', () => {
  const a = Number(numAEl.value);
  const b = Number(numBEl.value);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    resultEl.textContent = 'Please enter valid numbers.';
    return;
  }
  const { symbol, value } = calculate(a, b, opEl.value);
  const formatted = typeof value === 'number' ? Number(value.toFixed(4)) : value;
  resultEl.textContent = 'Result: ' + formatted;

  const li = document.createElement('li');
  li.textContent = a + ' ' + symbol + ' ' + b + ' = ' + formatted;
  historyEl.prepend(li);
});
