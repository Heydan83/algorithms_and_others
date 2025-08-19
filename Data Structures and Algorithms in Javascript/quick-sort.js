const quickSort = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        const pivot = arr[right];

        let p = left;
        for (let j = left; j < right; j++) {
            if (pivot > arr[j]) {
                [arr[p], arr[j]] = [arr[j], arr[p]];
                p++;
            }
        }
        [arr[p], arr[right]] = [arr[right], arr[p]];

        //Recursively sort the two partitions
        quickSort(arr, left, p - 1);
        quickSort(arr, p + 1, right);
    }
}

const arr = [34, 12, 22, 9, 4, 60, 56, 14];

console.log(`Array before sorting ${arr}`);

quickSort(arr);

console.log(`Array after sorting ${arr}`);

