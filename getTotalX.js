//every number in first array must divide our choosen number completely i.e. no remainder (% === 0), x / elements
//our choosen number must divide every element of second array, element / x
//Math.min(...b) --> get the minimum element

function getTotalX(a, b) {
    // let result = [];
    let count = 0;

    // for (let i = 1; i <= Math.min(...b); i++) { //gives the choosen numbers
    //     let condition1 = a.every(x => i % x === 0);
    //     let condition2 = b.every(x => x % i === 0);
    //     if (condition1 && condition2){
    //         result.push(i);
    //     }
    // }
    // return result;

    for (let i = 1; i <= Math.min(...b); i++){
        let condition1 = a.every(x => i % x === 0);
        let condition2 = b.every(x => x % i === 0);
        if (condition1 && condition2){
            count++;
        }
    }
    return count;
}
console.log(getTotalX([2, 4], [16, 32, 96]));