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
 * A function that calculates the area of a rectangle
 * @param {int} height 
 * @param {int} width 
 * @return {int} area of the rectangle
 */
//function declaration
function calculateArea(height, width){
    if (height==null){
      console.log("height is missing!")  
    }
    else if (width==null){
        console.log("width is missing!")
    }else{
    let area=height*width;
    return area
    }
    //return value
    //console.log("function calculateArea")
    //alert("function called/executed")
}
//return a value is NOT printing out
//execution-called
calculateArea(20,5)//function call
console.log(calculateArea(20,5))//printing the return value of the function call
console.log(calculateArea(20))//printing the return value of the function call
console.log(calculateArea())//printing the return value of the function call

//function expression
const add=function(num1,num2){
    return num1+num2;
}
console.log(add(5,10))

//arrow function    
const multiply=(x,y)=>x*y;
console.log(multiply(5,10));

/*Javascript Arrays (related) */

const scores =[45, 56, 67, 67,  78];

//access array_name[index]
//78
console.log(scores[4]);
//67
console.log(scores[2]);
//45
console.log(scores[0]);
//56
console.log(scores[1]);
let student_names=["omondi", "wafula", "kiprotich", "nyambane", "toipan"];

//print out kiprotich on the console window
console.log(student_names[2])

let governors=[
    [47,"Johnson Sakaja"],
    [1, "AbdullSwamad Sherrif"],
    [21, "Irungu Kangata"],
];
//the governor of county number 1 is AbdulSwamad Sherrif 
console.log("The governor of the county number", govervors[1][0], "is", governors[1][1])

//map (perfom an operationon each element)
let doubled=scores.map(x => x * 2); //multiply each score by 2
console.log(doubled);

//properties
//The class has j students (student_names)
console.log("The class has", student_names,length, "students");

//Kenya has d governors
console.log("Kenya has",governors,length,"governors");

//for
for(let index in scores){
    console.log (scores[index])
}

//for of
for(let score of scores){
    console.log(score);
}

//forEach
scores.forEach(function(score){
    console.log("score:", score);
});

const sutdent = {
    name:"Alice",
    age:20,
    passed:true,
    grade:'A',
    "admission number":183380,
    course:"BBIT"
    group:"2A"
};
//accessing items
//student name
console.log ('My name is',
    student.name,"from",
    student["admission number"],
    "University"
 );
 //a method in the object
 student .addAtendance();//addAttendance by 1
 
console.log(student.attendance);//21
// array b of objects
let bbit_2b_students = [
    {adm:232251,name:"Blessing"},
    {adm:192977,name:"Ryan"},
    {adm:22024,name:"Ambrose"},
    {adm:220941,name:"Neema"},
];
//print out the names of all the students in bbit 2b using a loop 
bbit_2b_students.forEach(function(student){
    console.log(student.name);
});
//getting the keys of an object as an array
console.log(student.keys())
//getting the values of an object as an array
console.log(student.values())
//getting both keys and values of an object as an array 
console.log(student.entries().toArray()) 
//console.log(student.keys())
console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));   

//DOM- Document Object Model
console.log(document);
console.log(document);

//Elements on our page (varaibles)
const heading = document.querySelector('h1');
console.log(heading);
const previewImage = document.querySelector('img');
console.log(previewImage);
const aboutSection = document.getElementById('about');
console.log(aboutSection);
const allSections = document.querySelectorAll('section');
console.log(allSections);
 const allSections = document.querySelectorAll('section');
console.log(allSections);
const allNavLinks = document.querySelectorAll('nav a');
console.log(allNavLinks);

let aboutParagraph = document.querySelector('#about p');

//change its text
aboutParagraph.textContent ="This text was changed!";
aboutParagraph.style.color = "red";
//setting/setter - updating page from js
const previewImage = document .querySelector('img');
console.log(previewImage);
//via the DOM
previewImage.setAttribute("title","New title of image");
previewImage.setAttribute("alt","New alt text for image");
console.log(previewImage);
console.log(previewImage.getAttribute("title"));
console.log(previewImage.getAttribute("alt"));
//event handling - user events (user vent - click,key even ts,scroll)
//get the element of interest -- button with an id ofchangeTextbtn
let changeTextbtn=document.querySelector('#changeTextbtn');
let demoTextBtn = document.querySelector('#demoTextBtn');
//add an event listener to the button
changeTextbtn.addEventListener("click", function(event){
    console.log("someone clicked me!");
    demoTextBtn.textContent = "I have been changed when clicked!";
    demoTextBtn.style.color = "orange";
    demoTextBtn.style.fontSize = "16px";
});
//use case 2 
let highlightSectionBtn = document.querySelector("#highlightSectionBtn");
highlightSectionBtn.addEventListener("click", function(event){
    document.querySelectorAll("section").classList.toggle("section-highlight");

    //highlight all the sections
    document.querySelectorAll("section").forEach(function(section){
        section.classList.toggle("section-highlight");
        
    });
});

//get the textbox with id nameInput
document.querySelector("#nameInput").addEventListener("input", 
    function(event){
        document.querySelector("#nameOutput").textContent = "Hello " + document.querySelector("#nameInput").value + "!"; 
    });
