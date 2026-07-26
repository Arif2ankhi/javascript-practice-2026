// let arr = [ 1, 2, 5, 10];
// let sum = 0;

// for (let i =0 ; i < arr.length ; i ++){
//     // console.log(arr[i]);
//     sum = sum + arr[i];
// }
// console.log(sum);
// let avg = sum /arr.length;
// console.log(avg);



// With function calculate avg


function generateAvg(arr){
    let sum = 0;

for (let i =0 ; i < arr.length ; i ++){
    // console.log(arr[i]);
    sum = sum + arr[i];
}

let avg = sum /arr.length;
return avg;

}
console.log(generateAvg([5, 10, 15, 20]));
console.log(generateAvg([5, 10, 15]));



// problem 12: filter number grater than value


// let arr = [ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

// let value = 65;

// let finteredArray = [];

// for ( let i = 0;  i < arr.length ; i ++){
//     console.log(arr[i]);
//     if(arr[i] > value){
//          finteredArray.push(arr[i])

//     }
       
// // return finteredArray;
// }
// console.log(finteredArray);


// with Function 

function getFilteredArray(arr, value){

    let finteredArray = [];

for ( let i = 0;  i < arr.length ; i ++){
    // console.log(arr[i]);
    if(arr[i] > value){
         finteredArray.push(arr[i]);

    }
       

}
    return finteredArray;
}

console.log(getFilteredArray([ 10, 20, 30, 40, 50, 60, 70, 80, 90, 100], 65));