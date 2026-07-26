// Problem: Return all even number and their sum 

let arr = [10, 20, 50, 150, 6, 7, 9, 11, 23];

// let evenNumbers = [];


// for ( let i = 0 ; i < arr.length; i ++){
//     if(arr[i] % 2 === 0){
//         //  console.log(arr[i]);
//          evenNumbers.push(arr[i])
//     }
   
// }

// console.log(evenNumbers);
// let sum = 0;
// for( let key of evenNumbers){
//     console.log(key);
//     sum = sum + key
// }

// console.log(sum);


function getEvenNumbers(arr){
    let evenNumbers = [];


for ( let i = 0 ; i < arr.length; i ++){
    if(arr[i] % 2 === 0){
        //  console.log(arr[i]);
         evenNumbers.push(arr[i])
    }
   
}
    return evenNumbers;

}

function getSum(arr){
    let sum = 0;
for( let key of arr){
    console.log(key);
    sum = sum + key
}

return sum;

}

let evenNumbers = getEvenNumbers(arr);
let sum = getSum(evenNumbers)
console.log(evenNumbers);
console.log('sum: =>', sum);
console.log(sum);