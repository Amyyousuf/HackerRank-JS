function bonAppetit(bill, k, b) {
    //let actual = [];
    let sum = 0;

    for (let i = 0; i < bill.length; i++){
        if (i !== k) {
            //actual.push(bill[i]);
            sum += bill[i];
        }
    }
    const share = sum / 2;
    const refund = b - share;

    if (share === b){
        console.log ('Bon Appetit');
    } else if (b > share) {
        console.log (refund);
    }
}
bonAppetit([3, 10, 2, 9], 1, 12);