// let array = ['ami', 'tumi', 'she'];
// console.log(array);
// console.log(array.length);
// console.log(array[0]);
//  array [1] = 'Popy'
// console.log(array);
// array.push('Purmina', 'shabnur'); 
// console.log(array);
// array.pop('she');
// console.log(array);
// array.shift/('Priyanka')
// console.log(array);
// array.unshift('shabana')
// console.log(array);

// let inc = array.includes('ami');
// console.log(inc);

// for (let i = 0; i <= array.length; i ++){
    // console.log(array(i));
    // console.log(array[i]);
// }


// let i = 0;
// while(i <= array.length){
//     console.log(array[i]);
//     i++
// }


// let num1 = [1,3,5];
// let num2 = [2, 6, 8]

// let combined = num1.concat(num2);
// // console.log(combined);


// const numbers = [2, 4, 6, 7, 8, 12, 14, 56];

// const name = 'arif';

// numbers.sort((a, b) => b-a);
// console.log(numbers);

// let array = ['ami', 'tumi', 'she'];
// let sentence = array.join('  ');
// console.log(sentence);

// console.log(Array.isArray(numbers));
// console.log(Array.isArray(name));

// numbers.reverse();
// console.log(numbers);

// const names = ['abul', 'milon', 'apu', 'topu', 'habu', 'jony', 'tony']
// const names = ['abul', 'milon',  'topu', 'habu', 'tony']

// numbers.sort((a, b) => a-b);
// console.log(numbers);

// const array = [2, 4, 6, 7, 8, 12, 14, 56, 4, 7, 12, 56, 'abul', 'milon', 'apu', 'topu' ];


// for( i = 0; numbers.length; i ++){
//     if(numbers[i]> 10){
//         console.log(numbers[i]);
//     }
// }

// let sum = 0;
// for( i = 0;i<= numbers.length; i ++){
//     sum  += numbers[i] 
//         console.log(sum);
//     }


// let uniqueNumbers = [];
// for (let i = 0; i < numbers.length; i++){
//     if(!uniqueNumbers.includes(numbers[i])){
//         uniqueNumbers.push(numbers[i])
//     }
// }

// console.log(uniqueNumbers);


// let numbers = [];
// let strings = [];

// for (let i = 0; i < array.length; i++){
//     if(typeof array[i] === 'number'){
//         numbers.push(array[i]);
//     }else if (typeof array[i] === 'string'){
//         strings.push(array[i]);
//     }
// }

// console.log('Numbers:', numbers);
// console.log('Strings:', strings);

const numbers = [2, 4, 6, 7, 8, 12, 14, 56, 4, 7, 12, 56,];

let largest = numbers[0];
let smallest = numbers[0];

for(let i = 1; i < numbers.length ; i ++){
    if(numbers[i] > largest){
        largest = numbers[i];
    }

    if (numbers[i] < smallest){
        smallest = numbers[i]
    }
}

console.log("Largest value:", largest);
console.log("Smallest value:", smallest);