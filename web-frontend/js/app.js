/**
 * app.js - Main application logic for the web frontend
 */

const calc = new Calculator();
const history = [];

// ===== Basic Calculator =====
function calculate() {
    const a = parseFloat(document.getElementById('num-a').value);
    const b = parseFloat(document.getElementById('num-b').value);
    const op = document.getElementById('operation').value;
    const resultBox = document.getElementById('calc-result');

    try {
        if (isNaN(a) || isNaN(b)) throw new Error('Invalid input');
        const result = calc[op](a, b);
        const display = `${op}(${a}, ${b}) = ${formatNumber(result)}`;
        resultBox.textContent = display;
        resultBox.className = 'result-box success';
        addHistory(op, `${a}, ${b}`, result);
    } catch (e) {
        resultBox.textContent = `Error: ${e.message}`;
        resultBox.className = 'result-box error';
    }
}

// ===== Advanced Operations =====
function calcFactorial() {
    const n = parseInt(document.getElementById('factorial-input').value);
    const resultBox = document.getElementById('factorial-result');
    try {
        const result = calc.factorial(n);
        resultBox.textContent = `${n}! = ${formatNumber(result)}`;
        resultBox.className = 'result-box small success';
        addHistory('factorial', n, result);
    } catch (e) {
        resultBox.textContent = e.message;
        resultBox.className = 'result-box small error';
    }
}

function calcFibonacci() {
    const n = parseInt(document.getElementById('fib-input').value);
    const resultBox = document.getElementById('fib-result');
    try {
        const result = calc.fibonacci(n);
        resultBox.textContent = `F(${n}) = ${formatNumber(result)}`;
        resultBox.className = 'result-box small success';
        addHistory('fibonacci', n, result);
    } catch (e) {
        resultBox.textContent = e.message;
        resultBox.className = 'result-box small error';
    }
}

function checkPrime() {
    const n = parseInt(document.getElementById('prime-input').value);
    const resultBox = document.getElementById('prime-result');
    const result = calc.isPrime(n);
    resultBox.textContent = `${n} is ${result ? '' : 'NOT '}prime`;
    resultBox.className = `result-box small ${result ? 'success' : ''}`;
    addHistory('isPrime', n, result);
}

function calcPower() {
    const base = parseFloat(document.getElementById('power-base').value);
    const exp = parseInt(document.getElementById('power-exp').value);
    const resultBox = document.getElementById('power-result');
    try {
        const result = calc.power(base, exp);
        resultBox.textContent = `${base}^${exp} = ${formatNumber(result)}`;
        resultBox.className = 'result-box small success';
        addHistory('power', `${base}, ${exp}`, result);
    } catch (e) {
        resultBox.textContent = e.message;
        resultBox.className = 'result-box small error';
    }
}

// ===== Prime Generator =====
function generatePrimes() {
    const limit = parseInt(document.getElementById('prime-limit').value);
    const resultBox = document.getElementById('prime-gen-result');
    if (limit < 2 || limit > 10000) {
        resultBox.textContent = 'Please enter a number between 2 and 10,000';
        resultBox.className = 'result-box scrollable error';
        return;
    }
    const primes = calc.generatePrimes(limit);
    resultBox.textContent = `Found ${primes.length} primes: ${primes.join(', ')}`;
    resultBox.className = 'result-box scrollable success';
    addHistory('generatePrimes', `2..${limit}`, `${primes.length} primes`);
}

// ===== History Management =====
function addHistory(operation, params, result) {
    history.push({
        operation: `${operation}(${params})`,
        result: String(result),
        time: new Date().toLocaleTimeString()
    });
    renderHistory();
}

function renderHistory() {
    const tbody = document.getElementById('history-body');
    if (history.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" class="empty">No calculations yet</td></tr>';
        return;
    }
    tbody.innerHTML = history
        .slice()
        .reverse()
        .map((entry, i) => `
            <tr>
                <td>${history.length - i}</td>
                <td>${escapeHtml(entry.operation)}</td>
                <td><strong>${escapeHtml(entry.result)}</strong></td>
                <td>${entry.time}</td>
            </tr>
        `)
        .join('');
}

function clearHistory() {
    history.length = 0;
    renderHistory();
}

// ===== Utilities =====
function formatNumber(num) {
    if (Number.isInteger(num)) {
        return num.toLocaleString();
    }
    return parseFloat(num.toFixed(6)).toLocaleString();
}

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

// ===== Keyboard Support =====
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        const active = document.activeElement;
        if (active.id === 'num-a' || active.id === 'num-b' || active.id === 'operation') {
            calculate();
        }
    }
});
