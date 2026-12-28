console.log("Hello, JavaScript!");

const name = "Olaoluwa";
let age = 24;
const city = "Lagos";
const isStudent = false;
const learningFrontend = true;

console.log(typeof name);        // string
console.log(typeof age);         // number
console.log(typeof isStudent);   // boolean

const message = `I am ${name}, I am ${age} years old, and I live in ${city}.`;
console.log(message);
console.log(`Am I a student? ${isStudent}`);
console.log(`Am I learning frontend? ${learningFrontend}`);

const currentYear = 2026;
const birthYear = currentYear - age;
console.log(`I was born around ${birthYear}.`);

console.log("Age + 5 =", age + 5);
console.log("Age - 2 =", age - 2);
console.log("Age x 2 =", age * 2);
console.log("Age / 2 =", age / 2);
console.log("Age % 2 =", age % 2);

age = age + 1;
console.log(`Next year, I will be ${25}.`);