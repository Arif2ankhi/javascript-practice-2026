// Problem 3: Factorial of a number (Gunfol ber kora)

// without function
// let num = 5;

// let result = 1;
// for (let i = 1 ; i <= 5; i++){
//     console.log(i);
//     result = result * i;
// }

// console.log('Result is', result);


// with function


function getFactorial(number){
    let result = 1;
for (let i = 1 ; i <= number; i++){
    // console.log(i);
    result = result * i;

}

return result;
}

// console.log(getFactorial(5));
// console.log(getFactorial(5));
console.log(getFactorial(4));
console.log(getFactorial(6));
console.log(getFactorial(8));



// problem fizzbuzz loop through

// with function 

// let number = 16; 

// for ( let i = 1; i <= 16; i ++){
//     console.log(i);
//      if (i % 3 === 0 && i % 5 === 0){
//         console.log('FizzBuzz');
//     }
//     if(i % 3 === 0){
//         console.log('Fizz');
//     }else if(i % 5 === 0){
//         console.log('Buzz');
//     }else{
//         console.log(i);
//     }
// }


// solution with function
function fizzBuzz(number){
    for ( let i = 1; i <= number; i ++){
    console.log( 'i =>',i);
     if (i % 3 === 0 && i % 5 === 0){
        console.log('FizzBuzz');
    }
    if(i % 3 === 0){
        console.log('Fizz');
    }else if(i % 5 === 0){
        console.log('Buzz');
    }else{
        console.log(i);
    }
}


}

fizzBuzz(15);
