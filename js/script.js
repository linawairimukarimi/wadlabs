// VARIABLE DECLARATION
let age = 20;
var course = "BBIT";
const university = "Strathmore University";

// REDECLARE
// let age = 40; // Error: cannot redeclare 'age' in the same scope
var course = "ICS"; // Allowed with var (not recommended)
// const university = "KCA University"; // Error: cannot redeclare const

// REASSIGN
age = 40; // Allowed for let
course = "Computer Science"; // Allowed for var
// university = "KCA University"; // Error: const cannot be reassigned
/**
 * 
 * @param {int} length 
 * @param {int} width
 * @return {int} area of the rectangle 
 */
/*A function that calculates the area of a rectangle*/
function calculateArea(length, width) { if(height == null){
    console.log('height missing!')
}else if (width == null){
    console.log('width missing!')
}else{
    let area = length * width;
    return area;
}                    
 console.log(calculateArea(20, 3))//one output 60
 console.log(calculateArea(20))//one output width missing
console.log(calculateArea() )//height  missing or?
//function expression
const add = functio(number 1,number2){
    return number1 + number2;
}   
console.log(add(4, 2))//output 6
//arow fuctions
const multiply =(x,y) =>  {