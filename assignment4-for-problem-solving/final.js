
// problem no: 01
function totalFine( fare ) {
    if( typeof fare !== 'number'|| fare <= 0){
        return "invalid"
    }
   const result = fare + fare*(20/100) + 30;
   return result;
          
}



// problem no: 02
function  onlyCharacter( str ) {
    if(typeof str !== "string"){
        return  "Invalid";
    }
    let result = '';
    for (const st of str) {
        if(st !== ' '){ 
            result = result + st;
        }
        
    }
    const upr = result.toUpperCase();
    return result,upr;    
}




// problem no: 03
function  bestTeam( player1, player2 ) {
    if(typeof player1 !== "object"  ){
        return "Invalid";
    }
    if(typeof player2 !== "object"){
        return "Invalid";
    }
        const result1 = (player1.foul + player1.cardY + player1.cardR);
        const result2 = (player2.foul + player2.cardY + player2.cardR);
        if(result1 < result2){
            return player1.name;
        } else if (result1 > result2){
            return player2.name
        } else if(result1 === result2){
            return  "Tie";
        }
}




// problem no: 04
function  isSame(arr1 , arr2 ) {
    if(Array.isArray(arr1) !== true|| Array.isArray(arr2) !== true){
        return "Invalid";

    }
    let array1 = arr1.length;
    let array2 = arr2.length;
    if(array1 !== array2){
        return false;
    }
    for (let i = 0; i < array1; i++ ) {
        if(arr1 [i] !== arr2 [i]){
            return false;
        }
    }
    return true;
        
}



// problem no: 05
function  resultReport( marks ) {
    if(Array.isArray(marks) !== true){
        return "Invalid";
    }
    let totalMark = 0;
    for (const mark of marks) {
        totalMark = totalMark + mark;
    }
    const length = marks.length;
    const finalScore = marks.length > 0 ? Math.round (totalMark/length):0;
    let pass = 0;
    for (const Passes of marks) {
        if(Passes > 40){
            pass++;
        }
    }
    let fail = 0;
    for (const fails of marks) {
        if(fails < 40){
            fail++;
        }
    }
    return {
        finalScore,
        pass,
        fail
    }
    
}