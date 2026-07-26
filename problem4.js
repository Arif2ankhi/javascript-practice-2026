// problem reverse a string


// without function

// let str = 'I love Bangladesh'

// console.log('string length', str[str.length-3]);
// let reverseWord = '';

// for ( let i = str.length -1; i >= 0; i--){
//     let letter = str[i];
//     console.log('i=>', i, str[i]);
//     reverseWord = reverseWord + letter; 
// }

// console.log(reverseWord);




// with function reverse word 

function  reverseWord(word){
    let reverseWord = '';

    for ( let i = word.length -1; i >= 0; i--){
    let letter = word[i];
    // console.log('i=>', i, letter);
    reverseWord = reverseWord + letter; 
}
return reverseWord

}
// console.log(reverseWord('Programming'));
// console.log(reverseWord('Bangladesh'));




// count vowel without function


// let str = 'Programming hero'
// let vowels = 'aeiou';
// let count = 0;

// for ( let i = 0 ; i <= str.length; i++){
//     let letter = str[i];
//     console.log('i, => letter = >>>', i, letter);
//     if(vowels.includes(letter)){
//         console.log('Vowel');
//         count++;
//     }

// }

// console.log('count', count);

// count vowel with function
let vowels = 'aeiou';
let count = 0;
function countVowels(str){
    for ( let i = 0 ; i <= str.length; i++){
    let letter = str[i];
    console.log('i, => letter = >>>', i, letter);
    if(vowels.includes(letter)){
        console.log('Vowel');
        count++;
    }

}
    return count;
}
console.log(countVowels('Programming Hero'));