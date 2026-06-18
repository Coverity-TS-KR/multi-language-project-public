/**
 * index.js - Entry point for JavaScript math module
 */

const Calculator = require('./src/calculator');
const Utils = require('./src/utils');

function main() {
    console.log('=== JavaScript Math Module Demo ===\n');

    const calc = new Calculator();

    // Basic arithmetic
    console.log('[Basic Arithmetic]');
    const operations = [
        { op: 'add', a: 10, b: 20 },
        { op: 'subtract', a: 50, b: 18 },
        { op: 'multiply', a: 7, b: 8 },
        { op: 'divide', a: 22, b: 7 }
    ];

    operations.forEach(({ op, a, b }) => {
        const result = calc[op](a, b);
        const response = Utils.toResponse(op, { a, b }, result);
        console.log(`  ${op}(${a}, ${b}) = ${result}`);
    });
    console.log();

    // Advanced operations
    console.log('[Advanced Operations]');
    console.log(`  factorial(10)  = ${Utils.formatNumber(calc.factorial(10))}`);
    console.log(`  fibonacci(15)  = ${calc.fibonacci(15)}`);
    console.log(`  isPrime(97)    = ${calc.isPrime(97)}`);
    console.log(`  power(2, 10)   = ${Utils.formatNumber(calc.power(2, 10))}`);
    console.log();

    // Array operations
    const arr = [64, 25, 12, 22, 11, 90, 45, 33];
    console.log('[Array Operations]');
    console.log(`  Array:   [${arr.join(', ')}]`);
    console.log(`  Average: ${calc.arrayAverage(arr).toFixed(2)}`);
    console.log(`  Max:     ${calc.arrayMax(arr)}`);
    console.log(`  Min:     ${calc.arrayMin(arr)}`);
    console.log(`  Sorted:  [${calc.arraySort(arr).join(', ')}]`);
    console.log();

    // Generators
    console.log('[Prime Numbers up to 50]');
    const primes = [...calc.primeGenerator(50)];
    console.log(`  ${primes.join(', ')}`);
    console.log();

    console.log('[Fibonacci Sequence (first 15)]');
    const fibs = [...calc.fibonacciSequence(15)];
    console.log(`  ${fibs.join(', ')}`);
    console.log();

    // Table output
    console.log('[Summary Table]');
    const tableData = [
        ['add(10, 20)', calc.add(10, 20), 'integer'],
        ['factorial(10)', Utils.formatNumber(calc.factorial(10)), 'long'],
        ['fibonacci(15)', calc.fibonacci(15), 'integer'],
        ['isPrime(97)', calc.isPrime(97), 'boolean'],
    ];
    console.log(Utils.generateTable(tableData, ['Operation', 'Result', 'Type']));
}

main();
