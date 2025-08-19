var dominantIndex = function(nums) {
    const largestNum = Math.max(...nums);
    const largestIndex = nums.indexOf(largestNum);
    
    nums.splice(largestIndex, 1);
    
    const nextLargestNum = Math.max(...nums);
    
    if (nextLargestNum * 2 <= largestNum) return largestIndex
    else return -1
};

console.log(dominantIndex([1,2,3,4]));