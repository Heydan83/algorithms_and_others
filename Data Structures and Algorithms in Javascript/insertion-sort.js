// const insertionSort = (arr, from = 0, to = arr.length - 1) => {
//     for (let i = from + 1; i <= to; i++) {
//         for (let j = i; j > from && arr[j - 1] > arr[j]; j--) {
//             [arr[j -1], arr[j]] = [arr[j], arr[j - 1]];
//         }
//     }
//     return arr;
// }

// console.log(insertionSort([34, 12, 22, 9, 4, 60, 56, 14]));

const insertionSort = (arr, from = 0, to = arr.length - 1) => {
    let cycles = 0;
    for (let i = from + 1; i <= to; i++) {
        cycles++
        for (let j = i; j > from && arr[j - 1] > arr[j]; j--) {
            cycles++
            [arr[j -1], arr[j]] = [arr[j], arr[j - 1]];
        }
    }
    return cycles;
}

console.log(`Non optimiza cycles: ${insertionSort([34, 12, 22, 9, 4, 60, 56, 14])}`);

// const insertionSortOptimize = (arr, from = 0, to = arr.length - 1) => {
//     for (let i = from + 1; i <= to; i++) {
//         const temp = arr[i];
//         let j;
//         for (j = i; j > from && arr[j - 1] > temp; j--) {
//             arr[j] = arr[j -1];
//         }
//         arr[j] = temp;
//     }

//     return arr;
// }

// console.log(insertionSortOptimize([34, 12, 22, 9, 4, 60, 56, 14]));

const insertionSortOptimize = (arr, from = 0, to = arr.length - 1) => {
    let cycles = 0;
    for (let i = from + 1; i <= to; i++) {
        cycles++
        const temp = arr[i];
        let j;
        for (j = i; j > from && arr[j - 1] > temp; j--) {
            cycles++
            arr[j] = arr[j -1];
        }
        arr[j] = temp;
    }

    return cycles;
}

console.log(`Optimiza cycles: ${insertionSortOptimize([34, 12, 22, 9, 4, 60, 56, 14])}`);