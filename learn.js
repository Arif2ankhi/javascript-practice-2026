function divide(num1, num2){
    const result = num1 /num2;
    console.log('divide result', result);

}


divide(500, 8)

function doMath(a, b, c, d){
    const firstSum = a + b;
    const secondSum = c + d;
    const multiplied = firstSum * secondSum;
    const divided = multiplied / 4;
    return divided;

}


const result = doMath(4, 8, 16, 24);
const denominator = 2; 


divide(result, denominator)

function isEven(number){
    console.log(number, 'vagsesh:', number % 2);
    if(number === 0){
        return true
    }
    else{
        return false;
    }

}

const results = isEven(47); 
console.log('is Even ', results );


function isOdd(number){
    if(number % 2 === 1){
        return true
    }
    else {
        return false;
    }
}

const value = isOdd(78);
// const value = isOdd(77);
console.log('value is', value);