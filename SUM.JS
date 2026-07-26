const numbers = [45, 8, 7, 541, 69, 12];

let sum = 0;
for(const number of numbers){
    sum = sum + number;
    console.log(number, sum); 
}

console.log(sum);


const odds = [23, 15, 71, 29, 97];




const even = [22, 42, 72, 22, 62];


function sumOfArray(array){
    console.log('inside the function', array);
     let sum = 0;
     for(const number of array){
        console.log(number);
        sum = sum + number;

       
     }
      return sum
}

const result = sumOfArray(numbers)
console.log('sum of array',result);
const resultOdd = sumOfArray(odds);
console.log('odds numbers sum', resultOdd);
const resultEven = sumOfArray(even);
console.log('evens numbers sum', resultEven);