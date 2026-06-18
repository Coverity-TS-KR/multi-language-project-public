cmake_minimum_required(VERSION 3.10)
project(CppMathLibrary)

set(CMAKE_CXX_STANDARD 17)

include_directories(include)

add_library(mathlib src/mathlib.cpp)
add_executable(math_demo src/main.cpp src/SimpleCalculator.cpp)
target_link_libraries(math_demo mathlib)
