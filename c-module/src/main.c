#include <stdio.h>
#include <stdlib.h>
#include "mathlib.h"

// 취약성 함수 선언 (헤더에 없다면 직접 선언)
void unsafe_gets();
void unsafe_strcpy(const char *src);
void unsafe_copy(const char *src);
void unsafe_printf(const char *userInput);
void unsafe_double_free();
int unsafe_add_overflow(int a, int b);

int main() {
    printf("[!] Calling unsafe_gets() (입력 대기)\n");
    // unsafe_gets(); // 실제로 실행하면 stdin 입력 필요, 주석처리

    printf("[!] Calling unsafe_strcpy()\n");
    unsafe_strcpy("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA");

    printf("[!] Calling unsafe_copy()\n");
    unsafe_copy("BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB");

    printf("[!] Calling unsafe_printf()\n");
    unsafe_printf("User input: %x %x %x %x\n");

    printf("[!] Calling unsafe_double_free()\n");
    unsafe_double_free();

    printf("[!] Calling unsafe_add_overflow()\n");
    int ov = unsafe_add_overflow(0x7FFFFFFF, 1);
    printf("Overflow result: %d\n", ov);

    printf("[!] Done.\n");
    return 0;
}
