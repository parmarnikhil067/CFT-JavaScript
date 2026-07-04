function stringToNumber(str) {
    let num = 0;

    for (let i = 0; i < str.length; i++) {
        num = num * 10 + (str[i] - "0");
    }

    return num;
}

console.log(stringToNumber("123"));