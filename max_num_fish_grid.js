var findMaxFish = function(grid) {
    let bestFishCollected = 0;

    for (let row = 0; row < grid.length; row++) {
        for (let column = 0; column < grid[row].length; column++) {
            if (grid[row][column] > 0) {
                let localFishCollected = grid[row][column];
                let sumFromOneDirection = 0;

                let moveColumn = column + 1;
                while (moveColumn < grid[row].length) {
                    if (grid[row][moveColumn] === 0) break;
                    sumFromOneDirection += grid[row][moveColumn];
                    moveColumn++;
                }

                localFishCollected += sumFromOneDirection;

                moveColumn = column - 1;
                sumFromOneDirection = 0;
                while (moveColumn > -1) {
                    if (grid[row][moveColumn] === 0) break;
                    sumFromOneDirection += grid[row][moveColumn];
                    moveColumn--;
                }

                localFishCollected += sumFromOneDirection;

                let moveRow = row + 1;
                sumFromOneDirection = 0;
                while (moveRow < grid.length) {
                    if (grid[moveRow][column] === 0) break;
                    sumFromOneDirection += grid[moveRow][column];
                    moveRow++;
                }
    

                localFishCollected += sumFromOneDirection;
                
                moveRow = row -1;
                sumFromOneDirection = 0;
                while (moveRow > -1) {
                    if (grid[moveRow][column] === 0) break;
                    sumFromOneDirection += grid[moveRow][column];
                    moveRow--;
                }
                localFishCollected += sumFromOneDirection;

                if (localFishCollected > bestFishCollected) bestFishCollected = localFishCollected;
            }
        }
    }

    return bestFishCollected;
};

console.log(findMaxFish([[8,6],[2,6]]));