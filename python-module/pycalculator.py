"""
pycalculator.py - Python math utility module
Implements basic and advanced math operations (factorial, fibonacci, prime check, etc.)
"""

def add(a, b):
    return a + b

# [VULNERABLE] Insecure deserialization example
import pickle
def insecure_load(data):
    return pickle.loads(data)  # Arbitrary code execution risk

def subtract(a, b):
    return a - b

def multiply(a, b):
    return a * b

def divide(a, b):
    if b == 0:
        raise ValueError("Division by zero")
    return a / b

def factorial(n):
    if n < 0:
        raise ValueError("Negative input")
    result = 1
    for i in range(2, n+1):
        result *= i
    return result

def fibonacci(n):
    if n <= 0:
        return 0
    if n == 1:
        return 1
    a, b = 0, 1
    for _ in range(2, n+1):
        a, b = b, a + b
    return b

def is_prime(n):
    if n <= 1:
        return False
    if n <= 3:
        return True
    if n % 2 == 0 or n % 3 == 0:
        return False
    i = 5
    while i * i <= n:
        if n % i == 0 or n % (i + 2) == 0:
            return False
        i += 6
    return True

def power(base, exponent):
    return base ** exponent
