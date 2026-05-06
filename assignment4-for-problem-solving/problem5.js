const number =[]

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
const result = resultReport(number);
console.log(result)
