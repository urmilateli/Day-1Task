function arr(s){
    let  p =0;
    for(let i =0; i < s.length;i++){
        
        p += s[i];
    }
    return p;
} 
console.log(arr([1,2,3,4,5,6]));
