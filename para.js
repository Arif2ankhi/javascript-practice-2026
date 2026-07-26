function chowdurify(name){
    const fullName = name + ' ' + 'Chowdury';
    return fullName;
}

const robunChow = chowdurify('Robin');
// console.log(robunChow);


function fullName(firstName, lastName){
    const fullName = firstName + ' ' + lastName;
    return fullName;
}

const mohabbat = fullName('Mohabbot', 'Ali')
console.log(mohabbat);

function doubleOfHalf(price, isDouble){
    if(isDouble ===true){
        const askingPrice = price * 2;
        return askingPrice;
    }
    else{
        const askingPrice = price /2;
        return askingPrice
    }

}


const myPrice = doubleOfHalf(100, true);
console.log('price for mango people:', myPrice);
const leaderPrice =doubleOfHalf(100, false);
console.log('price for leaders', leaderPrice);


function firstElementDouble(array){
    console.log('got the parameter value', array);
    const firstElement = array[0];
    const double = firstElement * 2;
    return double;

}

const numbers = [45, 8, 7, 541, 69, 12];
const double = firstElementDouble(numbers);

console.log('double of the first element', double);



const student = {
    name: 'monir ', 
    id: 15,
    marks: 75
}

function isStudentAPlus(student){
    console.log('got the student', student);
    const marks = student.marks;
    console.log('his marks', marks);
    if(marks >= 80){
        return true;
    }
    else{
        return false;
    }
}

const isAPlis = isStudentAPlus(student);