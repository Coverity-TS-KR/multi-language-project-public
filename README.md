# Multi-Language Sample Project

A sample project demonstrating C, Java, JavaScript, Python, and HTML working together.

## Project Structure

```
├── c-module/              # C native library (math utilities, vulnerabilities)
├── cpp-module/            # C++ math library & class inheritance example
│   ├── include/           # C++ header files (CalculatorBase.h, SimpleCalculator.h, mathlib.h)
│   ├── src/               # C++ source files (main.cpp, SimpleCalculator.cpp, mathlib.cpp)
│   ├── CMakeLists.txt     # C++ build configuration
│   └── README.md          # C++ module documentation
├── java-module/           # Java backend service (vulnerabilities)
├── js-module/             # JavaScript/Node.js middleware (vulnerabilities)
├── python-module/         # Python math utilities (vulnerabilities)
├── web-frontend/          # HTML/CSS/JS frontend
├── Makefile               # Top-level build orchestration
├── coverity.yaml          # Coverity config for multi-language static analysis
├── RELEASE_NOTES.txt      # Release notes
├── TODO.txt               # Project TODOs
├── LICENSE.txt            # License
├── README.md              # Project documentation
├── welcome.xliff          # XLIFF localization sample (welcome message)
├── MathLibrary.cmake      # CMake sample for math library
└── calculator-app.snap    # Snapcraft config for calculator CLI app
```

## Components

| Language   | Module          | Purpose                        | Vulnerabilities/Defects Examples           |
|------------|-----------------|--------------------------------|--------------------------------------------|
| C          | c-module        | High-performance math library  | buffer overflow, use-after-free, memory leak, division by zero, double free, format string, integer overflow, null dereference, dead code |
| Java       | java-module     | Backend REST service           | hardcoded credentials                     |
| JavaScript | js-module       | Node.js middleware & utilities | eval injection, prototype pollution, buffer overflow sim, null dereference, memory leak, dead code |
| Python     | python-module   | Math utilities                  | insecure deserialization (pickle.loads)    |
| HTML/CSS   | web-frontend    | Web-based frontend UI          | --                                         |

## Quick Start

```bash
# Build C module (with vulnerabilities)
make -C c-module

# Compile Java module
cd java-module && javac -d out src/com/sample/**/*.java

# Run Node.js module
cd js-module && node index.js

# Run Python module
cd python-module && python3 pycalculator.py

# Open frontend
open web-frontend/index.html
```

## Static Analysis

- Coverity configuration: `coverity.yaml`
- Includes intentional vulnerabilities/defects for demo and testing
- Run Coverity analysis:

```bash
coverity capture --dir idir
coverity analyze --dir idir
coverity list --dir idir
```

## .txt and Config Files

- `RELEASE_NOTES.txt`: Release notes and features
- `TODO.txt`: Project tasks
- `LICENSE.txt`: MIT License
- `c-module/DESIGN_NOTES.txt`: C module design notes
- `js-module/test/test_results.txt`: JS module test results
- `welcome.xliff`: XLIFF localization file for welcome message (translation example)
- `MathLibrary.cmake`: CMake build configuration sample for a math library
- `calculator-app.snap`: Snapcraft configuration for packaging a calculator CLI app

## Notes

- Each language module contains intentional vulnerabilities for static analysis demonstration.
- Makefile builds both mathlib.c and main.c (main.c calls vulnerable functions).
- Coverity and other tools can be used to detect defects.

## C++ Module (cpp-module)

A C++ module demonstrating a simple math library and class inheritance example.

- Location: `cpp-module/`
- Build: Uses CMake (`CMakeLists.txt`)
- Structure:
  - `include/CalculatorBase.h`: Abstract base class for calculators
  - `include/SimpleCalculator.h`: Inherits from CalculatorBase
  - `src/SimpleCalculator.cpp`: Implementation of SimpleCalculator
  - `src/main.cpp`: Example usage of both function and class-based math operations

### Build and Run Example

```bash
cd cpp-module
mkdir build && cd build
cmake ..
make
./math_demo
```

The output will show both the C-style mathlib functions and the C++ class-based calculator results.
