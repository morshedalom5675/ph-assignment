/** Problem 06 :  (Current Salary )  */
var experience = 30;
var startingSalary = 45000;
//write your code here

for(var i = 1;i <= experience; i++){
   
     startingSalary = startingSalary*(1+5/100) ;
}
 var currentSalary = startingSalary.toFixed(2);
console.log(currentSalary);