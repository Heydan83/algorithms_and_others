const negate = (fn) => (...args) => !fn(...args);

function isAdult(age) {
    if (age > 20) return true;
    else return false;
}

people = [1, 2, 3, 4, 21, 6, 7, 8, 9];

// console.log(people.every(negate(isAdult)));

Array.prototype.none = (fn) => (array) => {
    for (let i = 0; i < array.length; i++) {
        const result = fn(array[i]);

        if (result) return false;
    }

    return true;
}

console.log(people.none(isAdult));