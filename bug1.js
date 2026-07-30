function checkAdult (age){
    if((age >= 18)){
        return 'adult'
    }
    return 'Minor'

}
console.log(checkAdult(18));