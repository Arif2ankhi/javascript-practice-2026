function cutHalf(number){
    const half = number /2;
    // console.log(object);
    return half;
}

console.log('-----------------------------------');
const result =cutHalf(100);
console.log('value of the result', result);


const number2 = cutHalf(80);
function add(num1, num2){
    const sum = num1 + num2;
    return sum;
}

const total = add(12, 16);
console.log('value of total:', total);
const total2 = add(result, number2);
console.log('value of total2', total2);

for ( let i = 20; i >= 1 ;i--){
    console.log(i);
}