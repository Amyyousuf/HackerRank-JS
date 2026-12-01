
function timeInWords(h, m) {
    let numbers = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen", "twenty", "twenty one", "twenty two", "twenty three", "twenty four", "twenty five", "twenty six", "twenty seven", "twenty eight", "twenty nine"];

    if (m === 0){
        return numbers[h] + " o' clock";
    } else if (m === 15){
        return "quarter past " + numbers[h];
    } else if (m === 30){
        return "half past " + numbers[h];
    } else if (m === 45) {
        return "quarter to " + numbers[h + 1];
    } else if (m < 30) {
        if (m === 1) {
            return numbers[m] + " minute past " + numbers[h];
        }
        return numbers[m] + " minutes past " + numbers[h];
    } else {
        let remaining = 60 - m;

        if (remaining === 1) {
            return numbers[remaining] + " minute to " + numbers[h + 1];
        }
        return numbers[remaining] + " minutes to " + numbers[h + 1];
    }
}
console.log(timeInWords(5, 47));
console.log(timeInWords(3, 0));
console.log(timeInWords(7, 15));