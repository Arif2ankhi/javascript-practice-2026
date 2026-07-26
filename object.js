const sunglass = {
    color: 'white',
    price: 120,
    brand: 'Ray Ban'
}

const phone = {
    brand: 'apple',
    version: 17, 
    price: 15000,
    isThreeCamera: false,
    secondHand:false,
    appsInstaled: ['facebook', 'youtube', 'twitter']
}

// console.log(phone);

// person = {
//     name: 'sakib',
//     profession: 'student',
//     age: 22,
//     location:'dhaka',
//     school:' dhanmondi boys',
//     group: 'science'
// }
//     const age = person.age;
// console.log(person.profession);
// person.age = 30;
// console.log(age);

// console.log(person);

person = {
    name: 'sakib',
    profession: 'student',
    age: 22,
    location:'dhaka',
    school:' dhanmondi boys',
    group: 'science',
    isSingle: true,
    'home address': 'Noakhali'
    
}
console.log(person['home address']);

person ['home address'] ='Dhaka';
console.log(person);


const key = 'profession'
console.log(person[key]);