const str = "  h e llo wor   ld"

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
    const upr = result.toUpperCase()
    return result,upr
         
}
const result = onlyCharacter(str);
console.log(result)


