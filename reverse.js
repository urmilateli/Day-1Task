function reverse(n){
     let result = []; 
    let j = 0;      
    for (let i = n.length - 1; i >= 0; i--) {
        result[j] = n[i];
        j++;
    }
     return result
}
console.log(reverse([1,2,3,4,5,6]));
