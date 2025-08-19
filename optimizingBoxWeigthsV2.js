function minimalHeaviestSetA(arr) {
   // Sort descending so we pick the largest values first
   arr.sort((a, b) => b - a);

   const totalSum = arr.reduce((sum, val) => sum + val, 0);
   let aArray = [];
   let bArray = [];
   let aSum = 0;

   const usedValues = new Set<number>();

   for (const num of arr) {
       if (!usedValues.has(num)) {
           aArray.push(num);
           aSum += num;
           usedValues.add(num);
       } else {
           bArray.push(num);
       }

       if (aSum > totalSum - aSum) {
           break;
       }
   }

   return aArray.sort((a, b) => a - b);
}
