function getMoneySpent(keyboards, drives, b) {
    let max = -1;
    keyboards.forEach(k => {
        drives.forEach(d => {
            if (k + d <= b && k + d > max) {
                max = k + d;
            }
        });
    });
    return max;
}