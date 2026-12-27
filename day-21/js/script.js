// 1. Arithmetic operators
let number = 10;
console.log("Start:", number);

number += 5;
console.log("After += 5:", number);

number++;
console.log("After ++:", number);

console.log("15 + 3 =", 15 + 3);
console.log("15 - 3 =", 15 - 3);
console.log("15 * 3 =", 15 * 3);
console.log("15 / 3 =", 15 / 3);
console.log("15 % 3 =", 15 % 3);

// 2. Comparison operators
console.log("10 > 5:", 10 > 5);
console.log("10 < 5:", 10 < 5);
console.log("10 >= 10:", 10 >= 10);
console.log("10 <= 9:", 10 <= 9);
console.log("10 === 10:", 10 === 10);
console.log("10 !== 5:", 10 !== 5);

// 3. Voting checker
const age = Number(prompt("Enter your age"));

if (age >= 18) {
  console.log("You can vote.");
} else {
  console.log("You are too young to vote.");
}

// 4. Grade program
const score = Number(prompt("Enter your score"));

if (score >= 70) {
  console.log("Grade A");
} else if (score >= 60) {
  console.log("Grade B");
} else if (score >= 50) {
  console.log("Grade C");
} else if (score >= 40) {
  console.log("Grade D");
} else {
  console.log("Grade F. Keep practising.");
}

// 5. Logical operator && (and) - login check
const username = prompt("Enter username");
const password = prompt("Enter password");

if (username === "olaoluwa" && password === "1234") {
  console.log("Login successful.");
} else {
  console.log("Wrong username or password.");
}

// 6. Logical operator || (or) - weekend check
const day = prompt("Enter a day of the week");

if (day === "Saturday" || day === "Sunday") {
  console.log("It is the weekend.");
} else {
  console.log("It is a weekday.");
}

// 7. Logical operator ! (not)
const isLoggedIn = false;
console.log("isLoggedIn:", isLoggedIn);
console.log("!isLoggedIn:", !isLoggedIn);