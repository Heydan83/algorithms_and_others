/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    let insertPos = 0;

    // First pass: move non-zero elements forward
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] !== 0) {
            nums[insertPos] = nums[i];
            insertPos++;
        }
    }

    // Second pass: fill remaining positions with zeroes
    for (let i = insertPos; i < nums.length; i++) {
        nums[i] = 0;
    }

    return nums;
};

console.log(moveZeroes([0,0,0,0,0,0,1,1,1]));