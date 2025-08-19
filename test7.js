function sockMerchant(n, ar) {
  let pairs = 0;
  let sockMap = {};
  ar.forEach(sock => {
    if (sockMap[sock]) {
      pairs++;
      sockMap[sock] = 0;
    } else {
      sockMap[sock] = 1;
    }
  });
  console.log(pairs);
}

sockMerchant(9, [10, 20, 20, 10, 10, 30, 50, 10, 20]);