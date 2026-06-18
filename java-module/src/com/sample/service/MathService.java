package com.sample.service;

import com.sample.calculator.Calculator;
import com.sample.model.CalculationHistory;
import java.util.Arrays;
import java.util.stream.Collectors;

/**
 * MathService.java - Service layer combining calculator and history
 */
public class MathService {

    private final Calculator calculator;
    private final CalculationHistory history;

    public MathService() {
        this.calculator = new Calculator();
        this.history = new CalculationHistory();
    }

    public String evaluate(String operation, double a, double b) {
        double result;
        switch (operation.toLowerCase()) {
            case "add":
                result = calculator.add((int) a, (int) b);
                break;
            case "subtract":
                result = calculator.subtract((int) a, (int) b);
                break;
            case "multiply":
                result = calculator.multiply((int) a, (int) b);
                break;
            case "divide":
                result = calculator.divide(a, b);
                break;
            default:
                return "Unknown operation: " + operation;
        }

        String expression = String.format("%s(%s, %s)", operation, a, b);
        String resultStr = String.valueOf(result);
        history.addEntry(expression, resultStr);
        return resultStr;
    }

    public String factorial(int n) {
        long result = calculator.factorial(n);
        history.addEntry("factorial(" + n + ")", String.valueOf(result));
        return String.valueOf(result);
    }

    public String fibonacci(int n) {
        int result = calculator.fibonacci(n);
        history.addEntry("fibonacci(" + n + ")", String.valueOf(result));
        return String.valueOf(result);
    }

    public String checkPrime(int n) {
        boolean result = calculator.isPrime(n);
        history.addEntry("isPrime(" + n + ")", String.valueOf(result));
        return String.valueOf(result);
    }

    public String generatePrimes(int limit) {
        String primes = java.util.stream.IntStream.rangeClosed(2, limit)
                .filter(calculator::isPrime)
                .mapToObj(String::valueOf)
                .collect(Collectors.joining(", "));
        history.addEntry("primes(1.." + limit + ")", primes);
        return primes;
    }

    public CalculationHistory getHistory() {
        return history;
    }
}
