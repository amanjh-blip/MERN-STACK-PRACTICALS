//1. creating a Object
let student = {
name: "Sahil",
marks: 80
};
console.log("Original Object");
console.log(student);

// 2.Accessing Properties
console.log("\nAccessing Properties:");
console.log("Name:", student.name);
console.log("Marsk:", student.marks);

// 3.Updating a Property
student.marks = 90;

console.log("\nAfter Updating Marks:");
console.log(student);

// 4.Adding a New Property
student.city = "Mumbai";

console.log("\nAfter Adding City:");
console.log(student);

// 5.Deleting a Property
delete student.rollNo;

console.log("\nAfter Deleting Roll Number:");

console.log(student);