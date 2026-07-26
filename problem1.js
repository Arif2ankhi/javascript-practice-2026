// problem : 1  chose a number even or odd?

// let number = 10; 

// if( number % 2 === 0){
//     console.log('Even Number' );
// }else{
//     console.log('Odd number');
// }


// with function


function checkEvenOrOdd(number){
    if(number % 2 === 0 ){
         return 'Even';
    }else{
         return 'Odd';
    }
}

console.log(checkEvenOrOdd(25));
console.log(checkEvenOrOdd(250));
console.log(checkEvenOrOdd(255));


// Problem 2: Sum of range of numbers 

// const number = 7;
// let sum  = 0; 
// for (let i = 1; i <= number ; i ++){
//     sum = sum + i

    
// }
// console.log(sum);

let sum = 0; 
function sumRnage(number){
    for (let i = 1; i <= number ; i ++){
    sum = sum + i
    // console.log(i);
    }
    return sum;
}
console.log(sumRnage(4));
console.log(sumRnage(10));
console.log(sumRnage(25));