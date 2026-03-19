

// Task 1 – Variables (let vs const)

const course = "Web Programming";
let students = 30;
students += 5;

console.log("Task 1 – Variables");
console.log("Course:", course);
console.log("Students:", students);



// Task 2 – Arrow Functions

const square = (num) => num * num;

console.log("\nTask 2 – Arrow Functions");
console.log("Square of 4:", square(4));
console.log("Square of 7:", square(7));



// Task 3 – Template Literals

const name = "Alice";
const age = 21;
const city = "Dallas";

console.log("\nTask 3 - Template Literals");
console.log(`My name is ${name}, I am ${age} years old, and I live in ${city}.`);


// Task 4 – Array Destructuring

let fruits = ["Apple", "Banana", "Cherry"];
const [firstFruit, secondFruit, thirdFruit] = fruits;

console.log("\nTask 4 – Array Destructuring");
console.log("First Fruit:", firstFruit);
console.log("Second Fruit:", secondFruit);
console.log("Third Fruit:", thirdFruit);


// Task 5 – Object Destructuring

const student = {
    name: "John",
    major: "Computer Science",
    year: 2
};

const { name: studentName, major, year } = student;

console.log("\nTask 5 – Object Destructuring");
console.log("Name:", studentName);
console.log("Major:", major);
console.log("Year:", year);


// Task 6 – Spread Operator

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
const combined = [...arr1, ...arr2];

console.log("\nTask 6 – Spread Operator");
console.log("Combined Array:", combined);


// Task 7 – Array Method (map)

let numbers = [1, 2, 3, 4];
const tripled = numbers.map((num) => num * 3);

console.log("\nTask 7 – Array Method (map)");
console.log("Tripled Numbers:", tripled);


// Task 8 – Array Method (filter)

let numbersList = [5, 10, 15, 20, 25];
const greaterThan15 = numbersList.filter((num) => num > 15);

console.log("\nTask 8 – Array Method (filter)");
console.log("Numbers greater than 15:", greaterThan15);


// Task 9 – Array Method (forEach)

let colors = ["Red", "Green", "Blue"];

console.log("\nTask 9 – Array Method (forEach)");
colors.forEach((color) => console.log(color));
