//d = birth date, the sum of segments i.e. m should be equal to this, like if m = 2 we can add two values, if m = 1 have to see single value...
//m = birth month

function birthday(s, d, m) {
    let sum = 0;
    let count = 0;

    for (let i = 0; i <= s.length - m; i++) {
        sum = 0;
        for (let j = 0; j < m; j++) {
            sum += s[i + j];
        }
        if (sum === d){
            count++;
        }
    }
    return count;
}
console.log(birthday([1, 2, 1, 3, 2], 3, 2));
console.log(birthday([1, 1, 1, 1, 1, 1], 3, 2));
