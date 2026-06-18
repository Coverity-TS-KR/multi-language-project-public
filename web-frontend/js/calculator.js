/**
 * calculator.js - Browser-side calculator (mirrors the Node.js version)
 */

class Calculator {
    add(a, b) {
        return a + b;
    }

    subtract(a, b) {
        return a - b;
    }

    multiply(a, b) {
        return a * b;
    }

    divide(a, b) {
        if (b === 0) throw new Error('Division by zero');
        return a / b;
    }

    factorial(n) {
        if (n < 0) throw new Error('Negative input');
        if (n > 20) throw new Error('Value too large (max 20)');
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

    generatePrimes(limit) {
        const primes = [];
        for (let i = 2; i <= limit; i++) {
            if (this.isPrime(i)) primes.push(i);
        }
        return primes;
    }
}
