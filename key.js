
// delete person.profession;
// delete person['age'];
// console.log(person);

// const keys = Object.keys(person);
// console.log(keys);

// const values = Object.values(person);
// console.log(values);



const college = {
    name: 'vne',
    address: 'baily road',
    students: 800,
    events: ['21 feb', 'Independent day', 'victory day'],
    people: {
        principle: {
            name: 'sakib',
            profession: 'teaching',
            age: 52,
            isMarried: true,
        }
    }

}


// console.log(college.people.principle.profession);
// console.log(college['people']['principle'].name);
// console.log(college.events[2]);
// console.log(Object.entries(college));

const numbers = [2, 4, 6, 7, 8, 12, 14, 56]

for (const number of numbers){
    // console.log(number);
}

const student = {
    name: 'sakib',
    id: 111,

    profession: 'student',
    age: 22,
   favSubjects: ['physics', 'chemistry','maths']
    
    
}

for(const key in student){
    console.log(key);
    const key1 = 'name';
    const value = student[key];
    console.log(key, value);

}
