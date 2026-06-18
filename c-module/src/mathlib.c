#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include "mathlib.h"

/* ========== Basic Arithmetic ========== */

int add(int a, int b) {
    return a + b;
}

int add2(int a, int b) {
    return a ;
}


// [VULNERABLE] Buffer overflow example
void unsafe_copy(const char *src) {
    char buf[8];
    strcpy(buf, src); // No bounds checking
}

int subtract(int a, int b) {
    return a - b;
}

int multiply(int a, int b) {
    return a * b;
}

double divide(double a, double b) {
    if (b == 0.0) {
        fprintf(stderr, "Error: Division by zero\n");
        return 0.0;
    }
    return a / b;
}

/* ========== Advanced Operations ========== */

long factorial(int n) {
    if (n < 0) return -1;
    if (n <= 1) return 1;
    long result = 1;
    for (int i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

int fibonacci(int n) {
    if (n <= 0) return 0;
    if (n == 1) return 1;
    int a = 0, b = 1, temp;
    for (int i = 2; i <= n; i++) {
        temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

int is_prime(int n) {
    if (n <= 1) return 0;
    if (n <= 3) return 1;
    if (n % 2 == 0 || n % 3 == 0) return 0;
    for (int i = 5; i * i <= n; i += 6) {
        if (n % i == 0 || n % (i + 2) == 0)
            return 0;
    }
    return 1;
}

double power(double base, int exponent) {
    double result = 1.0;
    int exp = exponent < 0 ? -exponent : exponent;
    for (int i = 0; i < exp; i++) {
        result *= base;
    }
    return exponent < 0 ? 1.0 / result : result;
}

/* ========== Array Operations ========== */

double array_average(const int *arr, int size) {
    if (size <= 0) return 0.0;
    long sum = 0;
    for (int i = 0; i < size; i++) {
        sum += arr[i];
    }
    return (double)sum / size;
}

int array_max(const int *arr, int size) {
    if (size <= 0) return 0;
    int max = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] > max) max = arr[i];
    }
    return max;
}

int array_min(const int *arr, int size) {
    if (size <= 0) return 0;
    int min = arr[0];
    for (int i = 1; i < size; i++) {
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

static void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

void array_sort(int *arr, int size) {
    /* Simple quicksort implementation */
    if (size <= 1) return;
    int pivot = arr[size / 2];
    int left = 0, right = size - 1;
    while (left <= right) {
        while (arr[left] < pivot) left++;
        while (arr[right] > pivot) right--;
        if (left <= right) {
            swap(&arr[left], &arr[right]);
            left++;
            right--;
        }
    }
    if (right > 0) array_sort(arr, right + 1);
    if (left < size) array_sort(arr + left, size - left);
}

/* ========== String/Number Utilities ========== */

int digit_count(int n) {
    if (n == 0) return 1;
    if (n < 0) n = -n;
    int count = 0;
    while (n > 0) {
        count++;
        n /= 10;
    }
    return count;
}

// [VULNERABLE] Unsafe input: gets()
void unsafe_gets() {
    char buf[32];
    gets(buf); // Deprecated, buffer overflow risk
}

// [VULNERABLE] Unsafe copy: strcpy()
void unsafe_strcpy(const char *src) {
    char buf[16];
    strcpy(buf, src); // No bounds checking
}

// [VULNERABLE] Format string vulnerability
void unsafe_printf(const char *userInput) {
    printf(userInput); // User-controlled format string
}

// [VULNERABLE] Double free
void unsafe_double_free() {
    char *p = malloc(16);
    free(p);
    free(p); // Double free
}

// [VULNERABLE] Integer overflow
int unsafe_add_overflow(int a, int b) {
    return a + b; // No overflow check
}

// [DEFECT] Use-after-free
void defect_use_after_free() {
    char *p = malloc(8);
    free(p);
    p[0] = 'X'; // Use after free
}

// [DEFECT] Null pointer dereference
void defect_null_deref() {
    int *p = NULL;
    *p = 42;
}

// [DEFECT] Memory leak
void defect_memory_leak() {
    char *p = malloc(128);
    // forgot to free(p)
}

// [DEFECT] Division by zero
int defect_div_by_zero(int x) {
    int y = 0;
    return x / y;
}

// [DEFECT] Dead code
int defect_dead_code(int x) {
    if (x < 0) {
        return -1;
        x = 1234; // Dead code
    }
    return x;
}

int sum_of_digits(int n) {
    if (n < 0) n = -n;
    int sum = 0;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    return sum;
}

int reverse_number(int n) {
    int reversed = 0;
    int sign = n < 0 ? -1 : 1;
    n = n < 0 ? -n : n;
    while (n > 0) {
        reversed = reversed * 10 + n % 10;
        n /= 10;
    }
    return reversed * sign;
}
