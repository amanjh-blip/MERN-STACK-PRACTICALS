// Array of Objects
let students =[
{
rollNo: 101,
name: "Sahil",
marks: 80
},

{
rollNo: 102,
name: "Suraj",

marks: 85
},

{
rollNo: 101,
name: "Harsh",
marks: 90
}

];
// Function to Dispaly Student Details
function display(s){
console.log("Student Details");
console.log("---------------------------");
for (let stud of s)
{
console.log(`Roll No : ${stud.rollNo}`);
console.log(`Name : ${stud.name}`);
console.log(`Marks : ${stud.marks}`);
console.log(`---------------------------`);
}
}
// Function call
display(students);