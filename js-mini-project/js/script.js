// Select the elements we need from the page
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const message = document.querySelector("#message");
const taskList = document.querySelector("#task-list");
const taskCount = document.querySelector("#task-count");

// Array to store all tasks
let tasks = [];

// Function 1: count tasks that are not done yet
function countTasksLeft(taskArray) {
  let left = 0;

  // Loop through the array
  for (let i = 0; i < taskArray.length; i++) {
    if (taskArray[i].done === false) {
      left++;
    }
  }

  return left;
}

// Function 2: make the count text, e.g. "1 task left"
function makeCountText(number) {
  if (number === 1) {
    return "1 task left";
  } else {
    return number + " tasks left";
  }
}

// Show a message on the page
function showMessage(text, type) {
  message.textContent = text;
  message.className = type;
}

// Draw all tasks on the page
function renderTasks() {
  taskList.innerHTML = "";

  // Loop through tasks and create an <li> for each one
  tasks.forEach(function (task, index) {
    const li = document.createElement("li");
    const span = document.createElement("span");
    const doneBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    span.textContent = task.text;
    doneBtn.textContent = "Done";
    deleteBtn.textContent = "Delete";

    doneBtn.classList.add("done-btn");
    deleteBtn.classList.add("delete-btn");

    if (task.done === true) {
      li.classList.add("done");
    }

    // Click event: mark task as done / not done
    doneBtn.addEventListener("click", function () {
      tasks[index].done = !tasks[index].done;
      renderTasks();
    });

    // Click event: delete task
    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      showMessage("Task deleted.", "success");
      renderTasks();
    });

    li.appendChild(span);
    li.appendChild(doneBtn);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);
  });

  // Update the counter using our two functions
  const left = countTasksLeft(tasks);
  taskCount.textContent = makeCountText(left);
}

// Submit event: add a new task
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = input.value.trim();

  // Input validation
  if (taskText === "") {
    showMessage("Please enter a task.", "error");
    return;
  }

  // Add task object to the array
  tasks.push({ text: taskText, done: false });

  showMessage("Task added successfully.", "success");
  form.reset();
  renderTasks();
});

// Show "0 tasks left" when page first loads
renderTasks();
