/**
 * @param {string} s
 * @return {string}
 */
var reverseWords = function(s) {
    let arrayWords = s.split(' ');
    s = '';

    for (let i = arrayWords.length -1; i >= 0; i--) {
        if (arrayWords[i] !== ' ' && arrayWords[i] !== '') {
            if (i > 0) s = s + arrayWords[i] + ' ';
            else s = s + arrayWords[i];
        }
    }

    s = s.trim();
    
    return s;
};

console.log(reverseWords("  hello world  "));