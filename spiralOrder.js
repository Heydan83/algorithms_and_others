var spiralOrder = function (matrix) {
    let rows = matrix.length;
    let cols = matrix[0].length;
    let currentRow = 0;
    let currentCol = 0;
    let result = [];
    let dir = 'r';
    let lastCol = cols;
    let lastRow = rows;
    let firstRow = 0;
    let firstCol = -1;

    for (let i = 0; i < rows * cols; i++) {
        let itMoved = false;
        result.push(matrix[currentRow][currentCol]);

        do {
            if (dir === 'r') {
                if (currentCol + 1 <= lastCol - 1) {
                    currentCol++;
                    itMoved = true;
                }
                else {
                    dir = 'd';
                    lastCol--;
                }
            }

            if (dir === 'd') {
                if (currentRow + 1 <= lastRow - 1) {
                    currentRow++;
                    itMoved = true;
                }
                else {
                    dir = 'l';
                    lastRow--;
                }

            }

            if (dir === 'l') {
                if (currentCol - 1 > firstCol) {
                    currentCol--
                    itMoved = true;
                }
                else {
                    dir = 'u';
                    firstCol++;
                }
            }

            if (dir === 'u') {
                if (currentRow - 1 > firstRow) {
                    currentRow--
                    itMoved = true;
                }
                else {
                    dir = 'r';
                    firstRow++;
                }
            }
        } while (itMoved === false && i < ((rows * cols) - 1))
    }

    return result;
};

console.log(spiralOrder([[1, 2, 3], [4, 5, 6], [7, 8, 9]]));