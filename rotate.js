var rotate = function(nums, k) {
    let newRotatedArray = [];
    let arrayLength = nums.length - 1;
    
    for (let i = 0; i < k; i++) {
        newRotatedArray.push(nums[arrayLength]);
        arrayLength--;
    }
    
    for (let i = 0; i <= nums.length -1 - k; i++) {
        newRotatedArray.push(nums[i]);
    }
    
    nums = new Array(...newRotatedArray);
};

let nums = [1,2,3,4,5,6,7];
rotate(nums, 3); 
console.log(nums);