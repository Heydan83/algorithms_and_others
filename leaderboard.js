function climbingLeaderboard(ranked, player) {
    let currentPosition = -1;
    let currentRank = 0;
    let positions = [];
    
    for (let i = 0; i <= player.length - 1; i++) {
        for (let j = 0; j <= ranked.length - 1; j++) {
            if (ranked[j - 1] > ranked[j] || j === 0) currentRank++;
            if (player[i] >= ranked[j]) {
                if (i === 0) {
                    ranked = [...ranked.slice(0, j), player[i], ...ranked.slice(j, ranked.length)];
                    currentPosition = j;
                    positions.push(currentRank);
                } else {
                    [ranked[currentPosition], ranked[j]] = [ranked[j], ranked[currentPosition]];
                    currentPosition = j;
                    positions.push(currentRank);
                }

                break;
            } else if (j === ranked.length - 1) {
                ranked.push(player[i]);
                currentPosition = j;
                currentRank++
                positions.push(currentRank);
                break;
            }
        }
        currentRank = 0;
    }
    
    console.log(positions);
}

climbingLeaderboard([100, 90, 90, 80, 75, 60], [50, 65, 77, 90, 102]);