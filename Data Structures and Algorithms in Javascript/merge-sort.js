const mergeSort = (arr, left = 0, right = arr.length - 1) => {
    if (right > left) {
        const split = Math.floor((left + right) / 2);

        const arrL = mergeSort(arr.slice(left, split + 1));
        const arrR = mergeSort(arr.slice(split + 1, right + 1));

        let ll = 0;
        let rr = 0;
        
        for (let i = left; i <= right; i++) {
            if (ll !== arrL.length && (rr === arrR.length || !arrR[ll] > arrL[rr])) {
                arr[i] = arrL[ll];
                ll++;
            } else {
                arr[i] = arrR[rr];
                rr++;
            }
        }
    }

    return arr;
};

const arr = [34, 12, 22, 9, 4, 60, 56, 14];

console.log(`Array before sorting ${arr}`);

mergeSort(arr);

console.log(`Array after sorting ${arr}`);