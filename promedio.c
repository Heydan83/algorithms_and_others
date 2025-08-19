#include <stdio.h>

int main()
{
    const float minAprobar = 6.0;

    char nombre[25];
    printf("Cual es tu nombre? ");
    scanf("%s", nombre);

    float cal1;
    float cal2;
    float cal3;
    float cal4;
    float cal5;

    printf("Ingresa calificacion 1: ");
    scanf("%f", &cal1);
    printf("Ingresa calificacion 2: ");
    scanf("%f", &cal2);
    printf("Ingresa calificacion 3: ");
    scanf("%f", &cal3);
    printf("Ingresa calificacion 4: ");
    scanf("%f", &cal4);
    printf("Ingresa calificacion 5: ");
    scanf("%f", &cal5);

    float promedio = (cal1 + cal2 + cal3 + cal4 + cal5) / 5;

    if (promedio >= minAprobar)
    {
        printf("Felicidades %s, aprobaste con un promedio de %.2f\n", nombre, promedio);
    }
    else
    {
        printf("Lo siento %s, reprobaste con un promedio de %.2f\n", nombre, promedio);
    }

    return 0;
}