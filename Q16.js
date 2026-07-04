function containsDuplicate(arr) {
    let seen = [];

    for (let i = 0; i < arr.length; i++) {
        if (seen.includes(arr[i])) {
            return true;
        }

        seen.push(arr[i]);
    }

    return false;
}

console.log(containsDuplicate([1, 2, 3, 1]));
console.log(containsDuplicate([1, 2, 3, 4]));