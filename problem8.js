// object related problem solving

let monitor = {
    color: 'Black',
    brand: 'LG',
    displad:'LED',
    size: '27 inch',
    price: 32000
}

// console.log(monitor.price);
// console.log(monitor['color']);

for (let key in monitor){
    // console.log(key, ' : ', monitor[key]);
}


let objKeys = Object.keys(monitor);
// console.log(objKeys);

for ( let i =0; i< objKeys.length; i++){
    let key = objKeys[i]; 
    // console.log(key, " : ", monitor[key]);

}


for ( let key of objKeys){
    // let key = objKeys[i]; 
    console.log(key, " : ", monitor[key]);

}


let student = {
     name: 'Sakib',
    age: '20',
    university:'Dhaka University',
    department: 'CSE'
   
}


function objOperation(obj){

    for(let key in obj){
        console.log(key);
    }

    for(let key in obj){
        console.log(obj[key]);
    }

    for(let key in obj){
        console.log( key, " : ", obj[key]);
    }

    let objKeyCount = Object.keys(obj).length;
    console.log("Total Proteris:", objKeyCount);

    let hasEmailProperty = obj.hasOwnProperty('email');
    console.log('Has E mail:', hasEmailProperty);


}

objOperation(student);



