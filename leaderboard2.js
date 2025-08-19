function climbingLeaderboard(ranked, player) {
    // Eliminar duplicados y mantener el ranking ordenado
    let uniqueRanks = [...new Set(ranked)];
    let positions = [];
    
    let index = uniqueRanks.length - 1; // Empezamos desde el final (el menor ranking)

    for (let score of player) {
        // Mientras el puntaje del jugador sea mayor o igual al ranking actual, nos movemos atrás
        while (index >= 0 && score >= uniqueRanks[index]) {
            index--;
        }
        // La posición en el ranking es el índice + 2 porque los rankings empiezan en 1
        positions.push(index + 2);
    }

    return positions;
}

console.log(climbingLeaderboard([100, 90, 90, 80, 75, 60], [50, 65, 77, 90, 102]));
