function pickingNumbers(a) {
  let count = 0;
  const numCount = Array(101).fill(0);

  for (let i = 0; i < a.length; i++) {
    numCount[a[i]]++;
  }

  for (let i = 0; i < numCount.length - 1; i++) {
    count = Math.max(count, numCount[i] + numCount[i + 1]);
  }

  return count;
}

console.log(pickingNumbers([4, 6, 5, 3, 3, 1])); // Output: 3
console.log(pickingNumbers([1, 2, 2, 3, 1, 2])); // Output: 5