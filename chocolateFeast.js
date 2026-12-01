//n --> total budget he can spend
//c --> cost of per chocolate
//m --> total wrapers he can trade to get 1 free

function chocolateFeast(n, c, m) {
    let bought = Math.floor(n / c);
    let wrapers = bought;
    let count = 0;

    while (wrapers >= m){
        wrapers = wrapers - m; //wrapers after exchange	i.e. case 3, wrapers = 3 and can exchange 2 wrapers, so he exchange 2 and 1 left, then count++ gets 1 free chocolate and 1 wraper also so at the end wrapers get 2 and he again exchanges and get 1 more free chocolate 
        count++;
        wrapers++;
    }
    return count + bought;
}
console.log(chocolateFeast(10, 2, 5));
console.log(chocolateFeast(12, 4, 4));
console.log(chocolateFeast(6, 2, 2));
console.log(chocolateFeast(7, 3, 2));