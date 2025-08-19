function minimumSwaps(arr) {
  let swaps = 0;
  const visited = Array(arr.length).fill(false);
  const arrWithIndex = arr.map((value, index) => [value, index]).sort((a, b) => a[0] - b[0]);

  for (let i = 0; i < arr.length; i++) {
    if (visited[i] || arrWithIndex[i][1] === i) {
      continue;
    }

    let cycleSize = 0;
    let j = i;

    while (!visited[j]) {
      visited[j] = true;
      j = arrWithIndex[j][1];
      cycleSize++;
    }

    if (cycleSize > 0) {
      swaps += cycleSize - 1;
    }
  }

  return swaps;
}

console.log(minimumSwaps([4, 3, 1, 2])); // Output: 3
console.log(minimumSwaps([2, 3, 4, 1, 5])); // Output: 3