let number = [10, 20, 30, 40, 50];
//map()
let doubled = number.map(num=> num * 2);

//filter()
let greater25 = number.filter(num=> num > 25);

//reduce()
let total = number.reduce((sum, num) => sum + num, 0);

console.log("Original Array: ", number);
console.log("Map: ", doubled);
console.log("FIlter: ", greater25);
console.log("Reduce: ", total);