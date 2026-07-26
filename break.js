for(let i =0; i <=10; i++){
    if(i > 7 ){
        break;
    }
    console.log(i);
}


let count = 0; 

while( count< 10){
    if( count > 4){ 
        console.log('going to break up');
        break;
    }

    console.log('value of count', count);
    count++
}

console.log('masti after break up');