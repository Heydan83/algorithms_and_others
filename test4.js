function getTotalX(a, b) {
    let count = 0;
    for (let i = 1; i <= 100; i++) {
        if (a.every(e => i % e === 0) && b.every(e => e % i === 0)) {
            count++;
        }
    }
    return count;
}

getTotalX([2, 4], [16, 32, 96]); // 3