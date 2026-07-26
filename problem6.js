let arr = [500, 120, 20, 5010,7000, 1220];
// let largest = arr[0];


// for (let i = 1; i < arr.length; i++){
//     let currentElement = arr[i];
//     if(currentElement > largest){
//         largest = currentElement;
//     }
//     console.log('current element', currentElement);
    
// }
// console.log('Largest is', largest);



// with function largest number from marray 

function largestNumberFromArray(arr){
    let largest = arr[0];


for (let i = 1; i < arr.length; i++){
    let currentElement = arr[i];
    if(currentElement > largest){
        largest = currentElement;
    }
    // console.log('current element', currentElement);
    
}
    return largest;
}

console.log(largestNumberFromArray([230, 20,2500, 5, 560, 760]));


function smallestNumberFromArray(arr){
    let smallest = arr[0];


for (let i = 1; i < arr.length; i++){
    let currentElement = arr[i];
    if(currentElement < smallest){
        smallest = currentElement;
    }
    // console.log('current element', currentElement);
    
}
    return smallest;
}

console.log(smallestNumberFromArray([230, 20,2500, 5, 2, 560, 760]));