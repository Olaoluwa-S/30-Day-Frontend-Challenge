// 37. Select elements
const heading = document.querySelector("h1");
const paragraph = document.querySelector("#message");
const button = document.querySelector("#moodBtn");
const list = document.querySelector("#myList");
const image = document.querySelector("#myImage");
const link = document.querySelector("#myLink");

// 38. Change text
heading.textContent = "Hello from JavaScript";
paragraph.textContent = "JavaScript changed this paragraph using textContent.";

// 39. Change style directly, then use a class (better way)
heading.style.color = "teal";
heading.classList.add("highlight");

// 40. Toggle and remove example
heading.classList.toggle("highlight"); // turns it OFF
heading.classList.toggle("highlight"); // turns it back ON
// heading.classList.remove("highlight"); // this would remove it completely

// 41. Change attributes
image.src = "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600";
image.alt = "Earth from space changed by JavaScript";

link.setAttribute("href", "https://developer.mozilla.org");
link.textContent = "Visit MDN Web Docs";

// 42. Create new elements and add to list
const item1 = document.createElement("li");
item1.textContent = "Selected elements with querySelector";
list.append(item1);

const item2 = document.createElement("li");
item2.textContent = "Changed text with textContent";
list.append(item2);

const item3 = document.createElement("li");
item3.textContent = "Added a class with classList.add";
list.append(item3);

const item4 = document.createElement("li");
item4.textContent = "Created this list item with createElement";
list.append(item4);

// 43. Mood changer
const moods = [
  { text: "Happy Mood 😊", color: "#fff3cd" },
  { text: "Calm Mood 😌", color: "#d1ecf1" },
  { text: "Focused Mood 🎯", color: "#d4edda" },
  { text: "Creative Mood 🎨", color: "#f8d7da" }
];

let moodIndex = 0;

function changeMood() {
  heading.textContent = moods[moodIndex].text;
  document.body.style.backgroundColor = moods[moodIndex].color;
  moodIndex = (moodIndex + 1) % moods.length;
}

// Run it once when page loads, as instructed for Day 24
changeMood();

// Bonus preview of Day 25 events, so your button actually works when clicked
button.addEventListener("click", changeMood);