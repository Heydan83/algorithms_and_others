// Find the greatest common divisor (GDC)

function gdc(a, b) {
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }

    return a;
}

console.log(gdc(48, 17));