const insertionSortOptimize = (arr, from = 0, to = arr.length - 1) => {
    for (let i = from + 1; i <= to; i++) {
        const temp = arr[i];
        let j;
        for (j = i; j > from && arr[j - 1] > temp; j--) {
            arr[j] = arr[j -1];
        }
        arr[j] = temp;
    }

    return arr;
}

const CUTOFF = 7;

const dualPivot = (arr, left = 0, right = arr.length - 1) => {
    if (left < right) {
        if (right - left < CUTOFF) insertionSortOptimize(arr, left, right);
        else {
            // Choose outermost elements as pivots.
            if (arr[left] > arr[right]) [arr[left], arr[right]] = [arr[right], arr[left]];

            const pivotLeft = arr[left];
            const pivotRight = arr[right];

            let ll = left + 1;
            let rr = right - 1;

            for (let mm = ll; mm <= rr; mm++) {
                if (pivotLeft > arr[mm]) {
                    [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                    ll++;
                } else if (arr[mm] > pivotRight) {
                    while (arr[rr] > pivotRight && mm < rr) rr++;
                    [arr[mm], arr[rr]] = [arr[rr], arr[mm]];
                    rr--;

                    if (pivotLeft > arr[mm]) {
                        [arr[mm], arr[ll]] = [arr[ll], arr[mm]];
                        ll++;
                    }
                }
            }
            ll--;
            rr++;
            [arr[left], arr[ll]] = [arr[ll], arr[left]];
            [arr[right], arr[rr]] = [arr[rr], arr[right]];

            dualPivot(arr, left, ll - 1);
            dualPivot(arr, ll + 1, rr - 1);
            dualPivot(arr, rr + 1, right);
        }
    }
}