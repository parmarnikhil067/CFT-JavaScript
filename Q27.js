function groupAnagrams(words) {
    let groups = {};

    for (let i = 0; i < words.length; i++) {
        let key = words[i].split("").sort().join("");

        if (!groups[key]) {
            groups[key] = [];
        }

        groups[key].push(words[i]);
    }

    return Object.values(groups);
}

console.log(
    groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
);