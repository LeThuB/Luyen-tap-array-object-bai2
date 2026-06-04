let str = ["13", " q", "3", "4","a"];
let numbersInStr = [];
for(let i = 0; i < str.length;i= i+ 1 ){
    if(!isNaN(str[i])){
    numbersInStr.push(str[i]);
}}

console.log(`Ký tự số trong mảng là ${numbersInStr}`)