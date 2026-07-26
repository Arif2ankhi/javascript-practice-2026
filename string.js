const numbers = [2, 4, 6, 7, 8, 12, 14, 56];
const location = 'dhaka badda ';
// console.log(numbers.length);
// console.log(location[0]);
numbers[0]= 99;
// console.log(numbers);
location[0]= 'f';
// console.log(location);


const subject = 'chemistry';
const book = 'Chemistry';
// console.log(book.toLowerCase());

if( subject.toLowerCase() === book.toLowerCase()){
    // console.log('Popre pore vaja vaja');
}else{
    // console.log('Pichiye asi aro effort dite hobe ');
}


const emailUserProvided = ' goni@gmail.com ';
const emailInDatabase = 'goni@GMAIL.com';

// console.log(emailUserProvided.trim().toUpperCase());
if(emailUserProvided.toUpperCase() === emailInDatabase.toUpperCase()){
    // console.log('save in database');
}else{
    // console.log('orrect spelling mistake');
}

// includes, concat, slice



const email = 'mama@mami.com';
// if(email.includes('.Com'.toLowerCase())){
if(email.includes('.com')){
    // console.log('has dot');
}

const fileName = 'my final paper.pdf';

// console.log(fileName.endsWith('.pdf'));


const name = 'My Name is SpaceX Tesla Mask';
// console.log(name.slice(3, 9));
// console.log(name.slice(3));
// console.log(name.slice(-3 ,1));

const firstName = 'silver';
const lastName = 'gold';
// console.log(firstName.concat(' ',lastName));


companiesStr = 'Tesla SpaceX Paypal, Solarcity Twitter';
const companies = companiesStr.split('a');
// console.log(companies);

const againStr = companies.join(' ');
// console.log(againStr);


const commitment = 'I will work hard and will nevere give up.';
const parts = commitment.split('');
const reversPart = parts.reverse();
const reversesCommitment = reversPart.join('')
// console.log(parts);
// console.log(reversPart);
console.log(reversesCommitment);

let reversCom = '';
for ( const letter of commitment){
    reversCom = reversCom + letter;
    console.log(letter, reversCom);
}