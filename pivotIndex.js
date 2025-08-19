var pivotIndex = function(nums) {
    pivotIndex = -1;
    
    for (let i = 0; i < nums.length; i++) {
        let leftMoving = 0;
        for (let moveLeft = i - 1; moveLeft >= 0; moveLeft--) {
            leftMoving += nums[moveLeft];
        }
        
        let rightMoving = 0;
        for (let moveRight = i + 1; moveRight < nums.length; moveRight++) {
            rightMoving += nums[moveRight];
        }
        
        if (leftMoving === rightMoving) {
            pivotIndex = i;
            break;
        }
    }
    
    return pivotIndex;
};

console.log(pivotIndex([1,7,3,6,5,6]));