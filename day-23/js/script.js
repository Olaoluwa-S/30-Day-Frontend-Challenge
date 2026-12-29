// 1. Function with a parameter and a default value
function greet(name = "friend") {
  return `Hello, ${name}!`;
}

console.log(greet("Olaoluwa"));
console.log(greet("Olatokewa"));
console.log(greet()); // uses default value

// 2. Function that returns a value
function add(a, b) {
  return a + b;
}

const sum = add(7, 5);
console.log("Sum:", sum);

// 3. Discount calculator
function calculateDiscount(price, percent) {
  return price - (price * percent) / 100;
}

console.log("Discounted price:", calculateDiscount(5000, 10));

// 4. Function returning true or false, used in an if
function isAdult(age) {
  return age >= 18;
}

console.log("Is 17 an adult?", isAdult(17));
console.log("Is 21 an adult?", isAdult(21));

if (isAdult(21)) {
  console.log("You can enter.");
} else {
  console.log("You cannot enter yet.");
}

// 5. Arrow function version of add
const addArrow = (a, b) => a + b;
console.log("Arrow sum:", addArrow(10, 15));

// 6. Scope test
function scopeTest() {
  const secret = "I live inside the function";
  console.log(secret);
}

scopeTest();
// console.log(secret); // Uncomment this to see the error, then comment it again