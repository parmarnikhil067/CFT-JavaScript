function longestSubstring(str) {
    let seen = {};
    let left = 0;
    let maxLength = 0;

    for (let right = 0; right < str.length; right++) {

        if (seen[str[right]] >= left) {
            left = seen[str[right]] + 1;
        }

        seen[str[right]] = right;

        let currentLength = right - left + 1;

        if (currentLength > maxLength) {
            maxLength = currentLength;
        }
    }

    return maxLength;
}

console.log(longestSubstring("abcabcbb"));