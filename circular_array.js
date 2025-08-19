function printCircularArray(array, arraySize, startFrom) {
    let twiceInfo = new Array(2 * arraySize);

    for (let i = 0; i < arraySize; i++) 
        twiceInfo[i] = twiceInfo[arraySize + i] = array[i];

    let output = '';
    for (let i = startFrom; i < arraySize + startFrom; i++)
        output += twiceInfo[i] + ' ';

    console.log(output);
}

printCircularArray([1,4,6,8], 4, 1);