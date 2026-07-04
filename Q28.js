function longestPalindrome(str) {
    if (str.length < 2) {
        return str;
    }

    let start = 0;
    let maxLength = 1;

    function expand(left, right) {
        while (
            left >= 0 &&
            right < str.length &&
            str[left] === str[right]
        ) {
            if (right - left + 1 > maxLength) {
                start = left;
                maxLength = right - left + 1;
            }

            left--;
            right++;
        }
    }

    for (let i = 0; i < str.length; i++) {
        expand(i, i); // Odd-length palindrome
        expand(i, i + 1); // Even-length palindrome
    }

    return str.substring(start, start + maxLength);
}

console.log(longestPalindrome("babad"));