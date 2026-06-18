#ifndef MATHLIB_H
#define MATHLIB_H

/**
 * mathlib.h - High-performance math utility library
 * Provides basic and advanced math operations implemented in C.
 */

/* Basic arithmetic */
int add(int a, int b);
int subtract(int a, int b);
int multiply(int a, int b);
double divide(double a, double b);

/* Advanced operations */
long factorial(int n);
int fibonacci(int n);
int is_prime(int n);
double power(double base, int exponent);

/* Array operations */
double array_average(const int *arr, int size);
int array_max(const int *arr, int size);
int array_min(const int *arr, int size);
void array_sort(int *arr, int size);

/* String/number utilities */
int digit_count(int n);
int sum_of_digits(int n);
int reverse_number(int n);

#endif /* MATHLIB_H */
