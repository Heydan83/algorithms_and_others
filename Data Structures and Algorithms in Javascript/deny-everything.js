const negate = (fn) => (...args) => console.log(!fn(...args));

function isAdult(age) {
    if (age > 20) return true;
    else return false;
}

console.log(isAdult(20));

negate(isAdult)(20);