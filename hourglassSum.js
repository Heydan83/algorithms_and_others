function hourglassSum(arr) {
    let maxSum = -63; // Initialize to the minimum possible hourglass sum
    for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 4; j++) {
            // Calculate the sum of the current hourglass
            const currentSum = arr[i][j] + arr[i][j + 1] + arr[i][j + 2] +
                               arr[i + 1][j + 1] +
                               arr[i + 2][j] + arr[i + 2][j + 1] + arr[i + 2][j + 2];
            // Update maxSum if currentSum is greater
            maxSum = Math.max(maxSum, currentSum);
        }
    }
    return maxSum; // Return the maximum hourglass sum found
}

console.log(hourglassSum([
    [0, -4, -6, 0, -7, -6],
    [-1, -2, -6, -8, -3, -1],
    [-8, -4, -2, -8, -8, -6],
    [-3, -1, -2, -5, -7, -4],
    [-3, -5, -3, -6, -6, -6],
    [-3, -6, 0, -8, -6, -7]
]));