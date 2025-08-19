var pascalsTriangle = function(numRows) {
    let result = [[1]];
    let row = 0;
    let col = 0;
    let cols = 0;
    
    for (let i = 0; i < numRows - 1; i++) {
        row++;
        cols++
        col = 0;
        let array = [];
        for (let j = 0; j <= cols; j++) {
            let left = result[row - 1][col - 1];
            if (left === undefined) left = 0;
            let right = result[row - 1][col];
            if (right === undefined) right = 0;
            
            array.push(left + right);
            col++            
        }

        result.push(array);
    }
    
    return result;
};

console.log(pascalsTriangle(5));