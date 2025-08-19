function palindromic(str) {
    // Given an array, gets the longest palindromic substring
    // Time complexity: O(n^2)
    // Space complexity: O(1)
    let longest = '';
    for (let i = 0; i < str.length; i++) {
        // Odd length palindromes
        let left = i;
        let right = i;
        while (left >= 0 && right < str.length && str[left] === str[right]) {
            if (right - left + 1 > longest.length) {
                longest = str.slice(left, right + 1);
            }
            left--;
            right++;
        }
        // Even length palindromes
        left = i;
        right = i + 1;
        while (left >= 0 && right < str.length && str[left] === str[right]) {
            if (right - left + 1 > longest.length) {
                longest = str.slice(left, right + 1);
            }
            left--;
            right++;
        }
    }

    return longest;
}

// console.log(palindromic('racecar')); // racecar
// console.log(palindromic('abccba')); // abccba
console.log(palindromic('dsfgabccbadfg'));