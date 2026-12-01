//p --> actual price
//in sale:
//first game will cost actual price i.e. p
//after that all coming games will get a d discount
//until it reaches a limit i.e. m

// function howManyGames(p, d, m, s) {
//     let prices = [];
//     prices.push(p);
//     let count = 0;
//     let remainingMoney = s;

//     while (p > m) { //make an array of prices of games
//         p = p - d;
//         if (p < m) {
//             p = m;
//         }
//         prices.push(p);
//     }

//     for (let price of prices) { // find the count 
//         if (remainingMoney >= price) {
//             remainingMoney -= price;
//             count++;
//         } else {
//             break;
//         }
//     }

//     while (remainingMoney >= m) { //for buying games at the minimum prices
//         remainingMoney -= m;
//         count++;
//     }
//     return count;
// }

function howManyGames(p, d, m, s) {
    let count = 0;

    while (s >= p) {
        s = s - p; //first game purchases
        count++;
        p = Math.max(p - d, m);
    }
    return count;
}
console.log(howManyGames(20, 3, 6, 80)); 
console.log(howManyGames(20, 3, 6, 85));