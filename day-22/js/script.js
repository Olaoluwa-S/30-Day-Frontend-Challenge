// 1. Array of five hobbies
const hobbies = ["movies", "basketball", "coding", "music", "cooking"];

console.log("First hobby: " + hobbies[0]);
console.log("Number of hobbies: " + hobbies.length);

// 2. Change the array
hobbies.push("gaming");
console.log("After push: " + hobbies);

const removed = hobbies.pop();
console.log("Removed with pop: " + removed);
console.log("After pop: " + hobbies);

hobbies[1] = "swimming";
console.log("After changing index 1: " + hobbies);

// 3. For loop: numbers 1 to 10
console.log("Counting 1 to 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// 4. Times table
const number = 7;
console.log(number + " times table:");
for (let i = 1; i <= 12; i++) {
  console.log(number + " x " + i + " = " + (number * i));
}

// 5. For...of loop over hobbies
console.log("My hobbies:");
for (const hobby of hobbies) {
  console.log("I enjoy " + hobby);
}

// 6. While loop countdown
console.log("Countdown:");
let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}
console.log("Go!");

// 7. Add numbers in an array
const numbers = [10, 20, 30, 40];
let total = 0;
for (const num of numbers) {
  total += num;
}
console.log("Total: " + total);