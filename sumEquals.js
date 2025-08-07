function  equals(a , arr){
    let s = [];
    index =0;
    for(let i =0;i<arr.length;i++){
        for(let j= i+1;j<arr.length;j++){
           if(arr[i]+arr[j] == a){
            s[index] = [arr[i] , arr[j]];
            index++;
        }
    }
}
    return s;
}

let p = equals(6,[2,3,1,4,7,5]);
console.log(p)
