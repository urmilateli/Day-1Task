function fact(n){
    fact=1;
    for(let i=1;i<=n;i++){
       fact*=i;
    }
    return fact ;
}
let s = fact(5);
console.log(s)
