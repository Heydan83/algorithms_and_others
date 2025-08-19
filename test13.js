function missingNumber(arr) {
    const n = arr.length + 1;
    const sum = n * (n + 1) / 2;
    const actualSum = arr.reduce((sum, num) => sum + num, 0);

    return sum - actualSum;
}

console.log(missingNumber([1, 2, 4, 5, 6]));