function max(n) {
    let maxNumber = n[0];

    for (let i = 1; i <= n.length; i++) {
        if (maxNumber < n[i]) {
            maxNumber = n[i];
        }
    }
    return maxNumber;
}
console.log(max([1, 3, 5, 13, 3]));