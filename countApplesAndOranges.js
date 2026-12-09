//s and t are the starting and end point of Sam's house
//a and b are location of apple and orange tree
//apples and oranges are array of distances where they fall

// function countApplesAndOranges(s, t, a, b, apples, oranges) {
//     let disApple = [];
//     let disOrange = [];
//     let countApple = 0;
//     let countOrange = 0;

//     for (let i = 0; i < apples.length; i++){
//         disApple.push(a + apples[i]);
//     }
//     for (let i = 0; i < oranges.length; i++){
//         disOrange.push(b + oranges[i]);
//     }

//     for (let values of disApple){
//         if (values >= s && values <= t){
//             countApple++;
//         }
//     }
//     for (let values of disOrange){
//         if (values >= s && values <= t){
//             countOrange++;
//         }
//     }
//     console.log(countApple);
//     console.log(countOrange);
// }

// function countApplesAndOranges(s, t, a, b, apples, oranges) {
//     let countApple = 0;
//     let countOrange = 0;

//     for (let i = 0; i < apples.length; i++){
//         apples[i] += a;
//         if (apples[i] >= s && apples[i] <= t){
//             countApple++;
//         }
//     }
//     for (let i = 0; i < oranges.length; i++){
//         oranges[i] += b;
//         if (oranges[i] >= s && oranges[i] <= t){
//             countOrange++;
//         }
//     }
//     console.log(countApple);
//     console.log(countOrange);
// }

// function countApplesAndOranges(s, t, a, b, apples, oranges) {
//     let countApple = 0;
//     let countOrange = 0;
//     const disApple = apples.map(apples => a + apples);
//     const disOrange = oranges.map(oranges => b + oranges);

//     for (let value of disApple){
//         if (value >= s && value <= t){
//             countApple++;
//         }
//     }
//     for (let value of disOrange){
//         if (value >= s && value <= t){
//             countOrange++;
//         }
//     }
//     console.log(`${countApple}\n${countOrange}`);
// }

function countApplesAndOranges(s, t, a, b, apples, oranges) {
    let countApple = apples.filter(x => a + x >= s && a + x <= t).length; //.length count how many pass the condition
    let countOrange = oranges.filter(x => b + x >= s && b + x <= t).length;

    console.log(countApple);
    console.log(countOrange);
}
countApplesAndOranges(7, 10, 4, 12, [2, 3, -4], [3, -2, -4]);
