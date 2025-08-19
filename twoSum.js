var twoSum = function(numbers, target) {
    let result = []
    for (let i = 0; i < numbers.length -1; i++) {
        for (let j = 1 + i; j < numbers.length; j++) {
            if (numbers[i] + numbers[j] === target) {
                result.push(i + 1);
                result.push(j + 1);
                
                return result;
            }
        }
    }
};

console.log(twoSum([1, 2, 3, 4, 4, 9, 56, 90], 8));