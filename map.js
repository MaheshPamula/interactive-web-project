// MAP
function toggleMap() {
  const map = document.getElementById("map");
  map.style.display = map.style.display === "none" ? "block" : "none";
}

// TODO LIST
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
const list = document.getElementById("taskList");

function showTasks() {
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.innerHTML = task + 
      ` <button onclick="removeTask(${index})">Remove</button>`;
    list.appendChild(li);
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
showTasks();

function addTask() {
  const input = document.getElementById("taskInput");
  if (input.value !== "") {
    tasks.push(input.value);
    input.value = "";
    showTasks();
  }
}

function removeTask(i) {
  tasks.splice(i, 1);
  showTasks();
}

function clearTasks() {
  tasks = [];
  showTasks();
}

// TIMER
let seconds = 0;
let interval = setInterval(updateTimer, 1000);

function updateTimer() {
  seconds++;
  let h = String(Math.floor(seconds / 3600)).padStart(2, "0");
  let m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  let s = String(seconds % 60).padStart(2, "0");
  document.getElementById("timer").innerText =
    `Time elapsed: ${h}:${m}:${s}`;
}

function pauseTimer() {
  clearInterval(interval);
}

function resetTimer() {
  clearInterval(interval);
  seconds = 0;
  interval = setInterval(updateTimer, 1000);
}

// FORM
function clearForm() {
  document.querySelectorAll("input, textarea").forEach(el => el.value = "");
}