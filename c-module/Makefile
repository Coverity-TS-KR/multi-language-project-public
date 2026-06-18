CC = gcc
CFLAGS = -Wall -Wextra -std=c11 -I include
SRC_DIR = src
BUILD_DIR = build
TARGET = $(BUILD_DIR)/mathlib_demo

SRCS = $(SRC_DIR)/mathlib.c $(SRC_DIR)/main.c
OBJS = $(patsubst $(SRC_DIR)/%.c, $(BUILD_DIR)/%.o, $(SRCS))

.PHONY: all clean run

all: $(TARGET)

$(BUILD_DIR):
	mkdir -p $(BUILD_DIR)

$(BUILD_DIR)/%.o: $(SRC_DIR)/%.c | $(BUILD_DIR)
	$(CC) $(CFLAGS) -c $< -o $@

$(TARGET): $(OBJS)
	$(CC) $(CFLAGS) $^ -o $@ -lm

run: $(TARGET)
	./$(TARGET)

clean:
	rm -rf $(BUILD_DIR)
