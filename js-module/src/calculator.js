/**
 * calculator.js - Core calculator module
 * Mirrors the C and Java implementations with JavaScript idioms.
 */

class Calculator {
    // ===== Basic Arithmetic =====

    add(a, b) {
        return a + b;
    }

    // [VULNERABLE] Dangerous eval (command injection)
    dangerousEval(userInput) {
        // eslint-disable-next-line no-eval
        return eval(userInput); // Never do this in production!
    }

    // [VULNERABLE] Prototype pollution
    prototypePollution(obj) {
        obj.__proto__.polluted = true;
    }

    // [VULNERABLE] Buffer overflow simulation (not real in JS, but for static analysis)
    bufferOverflow(input) {
        let buf = new Array(8);
        for (let i = 0; i < input.length; i++) {
            buf[i] = input[i]; // No bounds check
        }
    }

    // [VULNERABLE] Null dereference
    nullDereference() {
        let p = null;
        return p.length;
    }

    // [VULNERABLE] Memory leak simulation
    memoryLeak() {
        let arr = [];
        for (let i = 0; i < 1e6; i++) {
            arr.push(new Array(1000));
        }
        // arr is never released
    }

    // [VULNERABLE] Dead code
    deadCode(x) {
        if (x < 0) {
            return -1;
            x = 1234; // Dead code
        }
        return x;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) {
            throw new Error('Division by zero');
        }
        return a / b;
    }

    // ===== Advanced Operations =====

    factorial(n) {
        if (n < 0) throw new Error('Negative input');
        let result = 1;
        for (let i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    fibonacci(n) {
        if (n <= 0) return 0;
        if (n === 1) return 1;
        let a = 0, b = 1;
        for (let i = 2; i <= n; i++) {
            [a, b] = [b, a + b];
        }
        return b;
    }

    isPrime(n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 === 0 || n % 3 === 0) return false;
        for (let i = 5; i * i <= n; i += 6) {
            if (n % i === 0 || n % (i + 2) === 0) return false;
        }
        return true;
    }

    power(base, exponent) {
        return Math.pow(base, exponent);
    }

    // ===== Array Operations =====

    arrayAverage(arr) {
        if (arr.length === 0) return 0;
        return arr.reduce((sum, val) => sum + val, 0) / arr.length;
    }

    arrayMax(arr) {
        return Math.max(...arr);
    }

    arrayMin(arr) {
        return Math.min(...arr);
    }

    arraySort(arr) {
        return [...arr].sort((a, b) => a - b);
    }

    // ===== Generators =====

    *primeGenerator(limit) {
        for (let i = 2; i <= limit; i++) {
            if (this.isPrime(i)) {
                yield i;
            }
        }
    }

    *fibonacciSequence(count) {
        let a = 0, b = 1;
        for (let i = 0; i < count; i++) {
            yield a;
            [a, b] = [b, a + b];
        }
    }
}

module.exports = Calculator;
