function arrayManipulation(n, queries) {
    const arr = new Array(n).fill(0);
    for (const [a, b, k] of queries) {
        arr[a - 1] += k;
        if (b < n) arr[b] -= k;
    }
    let max = 0;
    let sum = 0;
    for (const num of arr) {
        sum += num;
        if (sum > max) max = sum;
    }
    return max;
}

// Example usage:
const n = 5;    // Size of the array
const queries = [
    [1, 2, 100],
    [2, 5, 100],
    [3, 4, 100]
];

console.log(arrayManipulation(n, queries)); // Output: 200