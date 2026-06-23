// script.js – Modern, beginner‑friendly calculator logic
// -----------------------------------------------------------
// Grab the display element once – avoid repeated DOM queries
const display = document.getElementById('display');

// State variables
let firstOperand = null; // number before an operator
let operator = null;      // '+', '-', '*', '/'
let awaitingSecond = false; // true after an operator is pressed

/**
 * Reset the calculator to its initial state.
 */
function clearAll() {
  display.value = '';
  firstOperand = null;
  operator = null;
  awaitingSecond = false;
}

/**
 * Show an error message on the display for a short period.
 * @param {string} msg Human‑readable message
 */
function showError(msg) {
  const previous = display.value;
  display.value = msg;
  setTimeout(() => {
    display.value = previous;
  }, 1500);
}

/**
 * Perform the pending calculation and show the result.
 */
function compute() {
  const secondOperand = parseFloat(display.value);
  if (firstOperand === null || operator === null || isNaN(secondOperand)) {
    return; // nothing to compute
  }

  let result;
  switch (operator) {
    case '+':
      result = firstOperand + secondOperand;
      break;
    case '-':
      result = firstOperand - secondOperand;
      break;
    case '*':
      result = firstOperand * secondOperand;
      break;
    case '/':
      if (secondOperand === 0) {
        showError('÷ by 0');
        clearAll();
        return;
      }
      result = firstOperand / secondOperand;
      break;
    default:
      return;
  }

  // Trim unnecessary trailing zeros
  display.value = Number.isInteger(result) ? result : result.toFixed(4);

  // Reset state for a new calculation chain
  firstOperand = null;
  operator = null;
  awaitingSecond = false;
}

/**
 * Append a digit or decimal point to the current entry.
 * @param {string} val Digit ("0"‑"9") or decimal point (".")
 */
function appendDigit(val) {
  if (awaitingSecond) {
    // Starting a new operand after an operator
    display.value = '';
    awaitingSecond = false;
  }

  // Prevent multiple decimal points in the same number
  if (val === '.' && display.value.includes('.')) return;

  display.value += val;
}

/**
 * Handle operator button press.
 * @param {string} op One of '+', '-', '*', '/'
 */
function setOperator(op) {
  if (display.value === '' && firstOperand === null) return; // nothing to operate on

  // If the user presses an operator after entering a number, store it
  if (firstOperand === null) {
    firstOperand = parseFloat(display.value);
  } else if (!awaitingSecond) {
    // User pressed another operator without pressing '=' – chain calculation
    compute();
    firstOperand = parseFloat(display.value);
  }
  operator = op;
  awaitingSecond = true;
}

/**
 * Delete the last character (Backspace behavior).
 */
function backspace() {
  if (awaitingSecond) return; // don't delete when waiting for second operand
  display.value = display.value.slice(0, -1);
}

// -----------------------------------------------------------
// Event listeners – one delegated listener for all buttons
document.querySelector('.buttons').addEventListener('click', e => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const value = btn.getAttribute('data-value');
  if (!value) return;

  if (/[0-9]/.test(value)) {
    appendDigit(value);
  } else if (value === '.') {
    appendDigit('.');
  } else if (value === 'C') {
    clearAll();
  } else if (value === '=') {
    compute();
  } else if (['+', '-', '*', '/'].includes(value)) {
    // Prevent entering two operators consecutively
    if (awaitingSecond) return;
    setOperator(value);
  }
});

// -----------------------------------------------------------
// Keyboard support – mirrors button functionality
window.addEventListener('keydown', e => {
  const key = e.key;
  if (/[0-9]/.test(key)) {
    const btn = document.querySelector(`button[data-value="${key}"]`);
    btn && btn.click();
  } else if (key === '.') {
    const btn = document.querySelector('button[data-value="."]');
    btn && btn.click();
  } else if (key === 'Enter') {
    const btn = document.querySelector('button[data-value="="]');
    btn && btn.click();
  } else if (key === 'Escape') {
    clearAll();
  } else if (key === 'Backspace') {
    backspace();
  } else if (['+', '-', '*', '/'].includes(key)) {
    const btn = document.querySelector(`button[data-value="${key}"]`);
    btn && btn.click();
  }
});

// -----------------------------------------------------------
// Initialise display to 0 for a polished look
if (display.value === '') display.value = '0';
