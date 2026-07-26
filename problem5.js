
// without function
// let str = 'civic';
// let reverseStr = '';

// for (let i = str.length - 1; i >= 0; i --){
//     let letter = str[i];
//     reverseStr = reverseStr + letter;
// }
// console.log(reverseStr);

// if(str === reverseStr){
//     console.log('Palindrome');
// }else{
//     console.log('Not Pelidrome');
// }


// with function


function isPalindrome(str){
    let reverseStr = '';

for (let i = str.length - 1; i >= 0; i --){
    let letter = str[i];
    reverseStr = reverseStr + letter;
}
console.log(reverseStr);

if(str === reverseStr){
    return true
}else{
    return false
}

}
console.log(isPalindrome('civic'));
console.log(isPalindrome('deed'));
console.log(isPalindrome('right'));


// count words in a sentence 
// without function word count in sentence

// let arr = ['code', 'Bangladesh', 'Dhaka'];
// // console.log(arr.length);


// let str = 'Programming Hero coding magic';
// let strSplitArr = str.split(' ');
// // console.log(str.split(' ').length);
// console.log(strSplitArr.length);

// with function word count in sentence

function  wordCount(str){
    // let str = 'Programming Hero coding magic';
let strSplitArr = str.split(' ');
return strSplitArr.length
}
console.log(wordCount('Hello hello Bangladesh'));
