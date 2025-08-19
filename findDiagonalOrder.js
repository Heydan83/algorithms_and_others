var findDiagonalOrder = function(mat) {
    if (!mat || mat.length === 0 || mat[0].length === 0) return [];

  const m = mat.length;
  const n = mat[0].length;
  const result = [];
  let row = 0, col = 0;

  for (let i = 0; i < m * n; i++) {
    result.push(mat[row][col]);

    if ((row + col) % 2 === 0) {
      // moving up-right
      if (col === n - 1) {
        row++;
      } else if (row === 0) {
        col++;
      } else {
        row--;
        col++;
      }
    } else {
      // moving down-left
      if (row === m - 1) {
        col++;
      } else if (col === 0) {
        row++;
      } else {
        row++;
        col--;
      }
    }
  }

  return result;
};

console.log(findDiagonalOrder([[1,2,3],[4,5,6],[7,8,9]]));