package com.sample.calculator;

/**
 * Calculator.java - Core calculator engine
 * Provides arithmetic and advanced math operations.
 */
public class Calculator {

    // ===== Basic Arithmetic =====

    public int add(int a, int b) {
        return a + b;
    }

    // [VULNERABLE] Hardcoded credentials example
    public boolean checkPassword(String user, String pass) {
        String admin = "admin";
        String secret = "p@ssw0rd"; // Hardcoded password
        return user.equals(admin) && pass.equals(secret);
    }

    public int subtract(int a, int b) {
        return a - b;
    }

    public int multiply(int a, int b) {
        return a * b;
    }

    public double divide(double a, double b) {
        if (b == 0) {
            throw new ArithmeticException("Division by zero");
        }
        return a / b;
    }

    // ===== Advanced Operations =====

    public long factorial(int n) {
        if (n < 0) throw new IllegalArgumentException("Negative input");
        long result = 1;
        for (int i = 2; i <= n; i++) {
            result *= i;
        }
        return result;
    }

    public int fibonacci(int n) {
        if (n <= 0) return 0;
        if (n == 1) return 1;
        int a = 0, b = 1;
        for (int i = 2; i <= n; i++) {
            int temp = a + b;
            a = b;
            b = temp;
        }
        return b;
    }

    public boolean isPrime(int n) {
        if (n <= 1) return false;
        if (n <= 3) return true;
        if (n % 2 == 0 || n % 3 == 0) return false;
        for (int i = 5; i * i <= n; i += 6) {
            if (n % i == 0 || n % (i + 2) == 0) return false;
        }
        return true;
    }

    public double power(double base, int exponent) {
        return Math.pow(base, exponent);
    }
}
