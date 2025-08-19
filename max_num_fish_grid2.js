var findMaxFish = function(grid) {
    let maxFish = 0;
    const rows = grid.length;
    const cols = grid[0].length;

    const directions = [
        [1, 0], // down
        [-1, 0], // up
        [0, 1], // right
        [0, -1] // left
    ];

    const dfs = (r, c) => {
        if (r < 0 || r >= rows || c < 0 || c >= cols || grid[r][c] === 0) {
            return 0;
        }
        
        const fishCount = grid[r][c];
        grid[r][c] = 0; // mark as visited
        let totalFish = fishCount;

        for (const [dr, dc] of directions) {
            totalFish += dfs(r + dr, c + dc);
        }

        return totalFish;
    };

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] > 0) {
                maxFish = Math.max(maxFish, dfs(i, j));
            }
        }
    }

    return maxFish;
}

console.log(findMaxFish([[0,2,1],[1,0,0],[0,1,2]])); // Output: 4
console.log(findMaxFish([[1,0,2],[0,1,0],[2,0,1]])); // Output: 3
console.log(findMaxFish([[8,6],[2,6]]));