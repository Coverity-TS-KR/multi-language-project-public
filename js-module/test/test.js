/**
 * test.js - Simple test suite for Calculator
 */

const Calculator = require('../src/calculator');

let passed = 0;
let failed = 0;

function assert(condition, testName) {
    if (condition) {
        console.log(`  ✓ ${testName}`);
        passed++;
    } else {
        console.log(`  ✗ ${testName}`);
        failed++;
    }
}

function assertEqual(actual, expected, testName) {
    assert(actual === expected, `${testName} (expected: ${expected}, got: ${actual})`);
}

const calc = new Calculator();

console.log('=== Calculator Tests ===\n');

// Basic arithmetic tests
console.log('[Basic Arithmetic]');
assertEqual(calc.add(2, 3), 5, 'add(2, 3)');
assertEqual(calc.add(-1, 1), 0, 'add(-1, 1)');
assertEqual(calc.subtract(10, 3), 7, 'subtract(10, 3)');
assertEqual(calc.multiply(4, 5), 20, 'multiply(4, 5)');
assertEqual(calc.divide(10, 2), 5, 'divide(10, 2)');

console.log('\n[Division by Zero]');
try {
    calc.divide(1, 0);
    assert(false, 'should throw on divide by zero');
} catch (e) {
    assert(e.message === 'Division by zero', 'throws on divide by zero');
}

// Factorial tests
console.log('\n[Factorial]');
assertEqual(calc.factorial(0), 1, 'factorial(0)');
assertEqual(calc.factorial(1), 1, 'factorial(1)');
assertEqual(calc.factorial(5), 120, 'factorial(5)');
assertEqual(calc.factorial(10), 3628800, 'factorial(10)');

// Fibonacci tests
console.log('\n[Fibonacci]');
assertEqual(calc.fibonacci(0), 0, 'fibonacci(0)');
assertEqual(calc.fibonacci(1), 1, 'fibonacci(1)');
assertEqual(calc.fibonacci(10), 55, 'fibonacci(10)');
assertEqual(calc.fibonacci(15), 610, 'fibonacci(15)');

// Prime tests
console.log('\n[Prime Check]');
assertEqual(calc.isPrime(2), true, 'isPrime(2)');
assertEqual(calc.isPrime(17), true, 'isPrime(17)');
assertEqual(calc.isPrime(97), true, 'isPrime(97)');
assertEqual(calc.isPrime(1), false, 'isPrime(1)');
assertEqual(calc.isPrime(4), false, 'isPrime(4)');
assertEqual(calc.isPrime(100), false, 'isPrime(100)');

// Array tests
console.log('\n[Array Operations]');
assertEqual(calc.arrayAverage([1, 2, 3, 4, 5]), 3, 'arrayAverage');
assertEqual(calc.arrayMax([1, 9, 3, 7]), 9, 'arrayMax');
assertEqual(calc.arrayMin([5, 2, 8, 1]), 1, 'arrayMin');

const sorted = calc.arraySort([3, 1, 4, 1, 5]);
assertEqual(JSON.stringify(sorted), JSON.stringify([1, 1, 3, 4, 5]), 'arraySort');

// Summary
console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
process.exit(failed > 0 ? 1 : 0);
