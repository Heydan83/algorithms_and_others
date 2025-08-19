function selectionSort(array) {
    for (let current = 0; current <= array.length -2; current++) {
        let minIndex = current;

        for (let i = current + 1; i <= array.length - 1; i++) {
            if (array[i] < array[minIndex]) minIndex = i;
        }

        [array[current], array[minIndex]] = [array[minIndex], array[current]];
    }

    return array;
}

console.log(selectionSort([6,2,4,7,1]));