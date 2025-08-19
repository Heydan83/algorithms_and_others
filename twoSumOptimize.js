var twoSum = function(numbers, target) {
  // using pointers;
  let pointer1 = 0;
  let pointer2 = numbers.length-1;

  while(pointer2 > pointer1){
    let sum = numbers[pointer1] + numbers[pointer2];

    if(sum === target){
       // console.log([pointer1++,pointer2++])
        pointer1++;
        pointer2++;
        return [pointer1,pointer2];
    }
    if(sum > target){
        pointer2--;
    }
    if(sum < target){
        pointer1++;
    }
  }
   return [pointer1,pointer2]
};