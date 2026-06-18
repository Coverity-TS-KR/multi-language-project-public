package com.sample;

import com.sample.service.MathService;
import com.sample.model.CalculationHistory;

/**
 * Main.java - Entry point for the Java math service demo
 */
public class Main {

    public static void main(String[] args) {
        System.out.println("=== Java Math Service Demo ===\n");

        MathService service = new MathService();

        // Basic arithmetic
        System.out.println("[Basic Arithmetic]");
        System.out.println("  add(10, 20)      = " + service.evaluate("add", 10, 20));
        System.out.println("  subtract(50, 18) = " + service.evaluate("subtract", 50, 18));
        System.out.println("  multiply(7, 8)   = " + service.evaluate("multiply", 7, 8));
        System.out.println("  divide(22, 7)    = " + service.evaluate("divide", 22, 7));
        System.out.println();

        // Advanced operations
        System.out.println("[Advanced Operations]");
        System.out.println("  factorial(10)  = " + service.factorial(10));
        System.out.println("  fibonacci(15)  = " + service.fibonacci(15));
        System.out.println("  isPrime(97)    = " + service.checkPrime(97));
        System.out.println("  isPrime(100)   = " + service.checkPrime(100));
        System.out.println();

        // Generate primes
        System.out.println("[Prime Numbers up to 50]");
        System.out.println("  " + service.generatePrimes(50));
        System.out.println();

        // Show history
        CalculationHistory history = service.getHistory();
        System.out.println("[Calculation History] (" + history.size() + " entries)");
        for (CalculationHistory.Entry entry : history.getEntries()) {
            System.out.println("  " + entry.getExpression() + " = " + entry.getResult());
        }
    }
}
