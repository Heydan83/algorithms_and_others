const a = [22, 9, 60, 12, 4, 56];

console.log(`Valor de a antes de ordernar: ${a}`);

a.sort((a, b) => {
    console.log(`Valor de a: ${a}, valor de b: ${b}`);
    console.log(`Valor de a - b: ${a - b}`);
    return a - b;
});

console.log(`Valor de a despues de ordernar: ${a}`);