#include <iostream>
#include "../include/mathlib.h"
#include "../include/CalculatorBase.h"
#include "../include/SimpleCalculator.h"

int main() {
    int a = 5, b = 3;
    // 기존 함수 사용
    std::cout << "Add: " << mathlib::add(a, b) << std::endl;
    std::cout << "Subtract: " << mathlib::subtract(a, b) << std::endl;

    // 상속 구조 사용
    CalculatorBase* calc = new SimpleCalculator();
    std::cout << "(Class) Add: " << calc->add(a, b) << std::endl;
    std::cout << "(Class) Subtract: " << calc->subtract(a, b) << std::endl;
    delete calc;
    return 0;
}
