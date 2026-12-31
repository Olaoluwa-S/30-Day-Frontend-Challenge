// COUNTER 
const display = document.querySelector("#display");
const addButton = document.querySelector("#addBtn");
const subtractButton = document.querySelector("#subtractBtn");
const resetButton = document.querySelector("#resetBtn");

let count = 0;

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function subtractOne() {
  count = count - 1;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

// Pass addOne, NOT addOne()
addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);

// LIVE PREVIEW
const namePreviewInput = document.querySelector("#namePreviewInput");
const preview = document.querySelector("#preview");

namePreviewInput.addEventListener("input", () => {
  const name = namePreviewInput.value.trim();

  if (name === "") {
    preview.textContent = "Hello, friend!";
  } else {
    preview.textContent = `Hello, ${name}!`;
  }
});

// FORM HANDLING
const form = document.querySelector("#signupForm");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault(); // stop page reloading

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});