
const number = 552
function totalFine( fare ) {
    if( typeof fare !== 'number'|| fare <= 0){
        return "invalid"
    }
   const result = fare + fare*(20/100) + 30;
   return result
          
}
const result = totalFine(number);
console.log(result);

