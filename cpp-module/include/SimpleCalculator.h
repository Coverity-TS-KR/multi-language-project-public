#pragma once
#include "CalculatorBase.h"

class SimpleCalculator : public CalculatorBase {
public:
    int add(int a, int b) const override;
    int subtract(int a, int b) const override;
};
