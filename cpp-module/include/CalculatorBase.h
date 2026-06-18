#pragma once

class CalculatorBase {
public:
    virtual int add(int a, int b) const = 0;
    virtual int subtract(int a, int b) const = 0;
    virtual ~CalculatorBase() = default;
};
