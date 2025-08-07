function plad(arr){
    let str = "";
    for(let i=arr.length-1;i>=0;i--){
        str+=arr[i];
    }
    if(arr == str){
        return "palindrome number";
    }
    else{
        return "not palindrome number"
    }
}
let p = plad("papa");
console.log(p);
