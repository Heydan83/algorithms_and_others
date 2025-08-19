/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function(nums) {
    let nextPosition = 1;

    for (let i = 1; i < nums.length; i++) {
        if (nums[i] > nums[i - 1]) {
            nums[nextPosition] = nums[i];
            nextPosition++;
        }
    }

    return nextPosition;
};

console.log(removeDuplicates([1, 1, 2]));
