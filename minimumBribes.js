function minimumBribes(q) {
    let bribes = 0;
    let tooChaotic = false;
  
    for (let i = 0; i < q.length; i++) {
      // Check if the current position is more than two ahead of the original position
      if (q[i] - (i + 1) > 2) {
        tooChaotic = true;
        break;
      }
  
      // Count how many times the current person has been bribed
      for (let j = Math.max(0, q[i] - 2); j < i; j++) {
        if (q[j] > q[i]) {
          bribes++;
        }
      }
    }
  
    if (tooChaotic) {
      console.log("Too chaotic");
    } else {
      console.log(bribes);
    }
}

minimumBribes([2, 1, 5, 3, 4]); // Output: 3
minimumBribes([2, 5, 1, 3, 4]); // Output: Too chaotic

