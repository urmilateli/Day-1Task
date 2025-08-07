function frequency(n){
    let target = 2;
    let count = 0;
    for(let i=0;i<n.length;i++){
       if(n[i]==target){
           count++;
       }
    }
    return count
}
console.log(frequency([1,2,3,4,2,5,2]));
