const memoize = (fn) => {
    const cache = {};
    return (...args) => {
        const strX = JSON.stringify(args);
        return strX in cache ? cache[strX] : (cache[strX] = fn(...args));
    }
}

const fibo = memoize((n) => {
    if (n === 0) return 0;
    else if (n === 1) return 1;
    else return fibo(n -1) + fibo(n - 2);
});

const fibo2 = (n) => {
    if (n === 0) return 0;
    else if (n === 1) return 1;
    else return fibo(n -1) + fibo(n - 2);
};

console.log(fibo2(99));

console.log(fibo2(98));

// console.log(fibo(120));

// console.log(fibo(119));