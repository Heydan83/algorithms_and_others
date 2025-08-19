var reverseString = function(s) {
    let endSide = s.length - 1;  
    for (let i = 0; i < s.length; i++) {
        if (i < endSide) {
            let copy = s[i];
            s[i] = s[endSide];
            s[endSide] = copy;
        }
        endSide--;
    }

    return s;
};

console.log(reverseString(["h","e","l","l","o"]));