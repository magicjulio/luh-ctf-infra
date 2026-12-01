#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>
#include <unistd.h>


void setup(void) {
    setvbuf(stdin, NULL, _IONBF, 0);
    setvbuf(stdout, NULL, _IONBF, 0);
    setvbuf(stderr, NULL, _IONBF, 0);
}

/* -------------------- WIN FUNCTION -------------------- */

void win(void) {
    
    unsigned char enc[] = {
        
        // REDACTED 
        // you can assume the bytes of the flag where here at compile time
    };

    const unsigned char key = 0x42;

    puts("\nCongratulations!");
    puts("You recovered the ancient spell:");

    for (int i = 0; enc[i] != 0; i++)
        enc[i] ^= key;

    puts((char *)enc);

    exit(0);
}

/* -------------------- VULNERABLE -------------------- */

void challenge(void) {
    char buf[64];

    puts("What is your wizard name?");
    read(0, buf, 256);

    printf("Greetings!\n");
}

/* -------------------- MAIN -------------------- */

int main(void) {
    setup();
    challenge();

    puts("Nothing interesting happened...");
    return 0;
}