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

// DATA TYPES
let name = "Lina"; // string
let isStudent = true; // boolean
let score = 95; // number
let hobbies = ["reading", "coding"]; // array