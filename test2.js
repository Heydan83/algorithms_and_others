function calculateCoins(coins, total) {
  let result = 0;
  for (let i = coins.length - 1; i >= 0; i--) {
    const coin = coins[i];
    console.log('coin', coin);
    const count = Math.floor(total / coin);
    console.log('count', count);
    result += count;
    console.log('result', result);
    total -= count * coin;
    console.log('total', total);
  }
  console.log(result);
}

calculateCoins([1, 2, 10], 28);