var minSubArrayLen = function(target, nums) {
    let numbers = undefined;
    
    for (let i = 0; i < nums.length; i++) {
        let sum = 0;
        let localNumbers = 0;
        if (nums[i] >= target) return 1;
        sum = nums[i];
        localNumbers++
        
        for (let j = 0; j < nums.length; j++) {
            if (j !== i) {
                sum = sum + nums[j];
                localNumbers++
                if (sum >= target) {
                    if (numbers === undefined) numbers = localNumbers;
                    else if (localNumbers < numbers) numbers = localNumbers;
                    sum = 0;
                    localNumbers = 0;
                }
            }
        }
    }
    
    if (numbers === undefined) return 0;
    return numbers;
};

console.log(minSubArrayLen(11, [1,2,3,4,5]));