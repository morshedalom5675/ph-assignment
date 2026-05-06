const array1 =[1, undefined , 3] 
const array2 = [1,null ,3]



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
const result = isSame(array1,array2);
console.log(result)
