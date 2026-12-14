//256th day in normal years = 13th september
//256th day in leap year = 12th september
//1700–1917: Julian calendar → leap year if divisible by 4.
//transitional year 1918
//1919–2700: Gregorian calendar

function dayOfProgrammer(year) {
    if (year === 1918){
        return (`26.09.${year}`);
    }

    if (year >= 1700 && year <= 1917){
        if (year % 4 === 0){
            return (`12.09.${year}`);
        } else {
            return (`13.09.${year}`);
        }
    }
    if (year >= 1919){
        if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)){ //leap year
            return (`12.09.${year}`);
        } else {
            return (`13.09.${year}`);
        }
    }
}
console.log(dayOfProgrammer(1800));
console.log(dayOfProgrammer(2016));
console.log(dayOfProgrammer(1918));