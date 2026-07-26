const numbers = [48, 8, 7, 54, 69, 12];
const evens =[];
for (const num of numbers ){
    // console.log(num);
    
    if(num % 2 === 0){
        // console.log('even number', num);
    }
}


function getEvenNumber(array){
    const evens =[];
    for(const num of numbers){
        if(num % 2 === 0){
            evens.push(num);
            
        }
       

    }
     return evens;

}

const result = getEvenNumber(numbers)
console.log('results', result);