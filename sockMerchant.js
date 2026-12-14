function sockMerchant(n, ar) {
    let result = [];

    for (let i = 0; i < ar.length; i++){
        for (let j = i + 1; j < ar.length; j++){
            if (ar[i] === ar[j]){
                result.push([ar[i], ar[j]]); 
                ar.splice(j, 1);//(index, item quantity)
                ar.splice(i, 1);
                i--;//decrement so number of iterations decreases
                break;
            }
        }
    }
    return result.length; //return the count
}
console.log(sockMerchant(7, [1, 2, 1, 2, 1, 3, 2]));
