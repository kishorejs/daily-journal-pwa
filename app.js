const dateEl = document.getElementById("date");
const status = document.getElementById("status");

const professional = document.getElementById("professional");
const selfGrowth = document.getElementById("self");
const family = document.getElementById("family");

const tasksDiv = document.getElementById("tasks");
const newTaskInput = document.getElementById("newTask");

const today = new Date().toISOString().split("T")[0];
dateEl.innerText = "📅 " + today;

const key = `journal-${today}`;

let data = {
  professional: "",
  selfGrowth: "",
  family: "",
  tasks: []
};

// Load data
const saved = localStorage.getItem(key);
if (saved) data = JSON.parse(saved);

professional.value = data.professional;
selfGrowth.value = data.selfGrowth;
family.value = data.family;

// Render tasks
function renderTasks() {
  tasksDiv.innerHTML = "";
  data.tasks.forEach((task, index) => {
    const div = document.createElement("div");
    div.className = "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.onchange = () => {
      task.done = checkbox.checked;
      save();
    };

    const span = document.createElement("span");
    span.innerText = task.text;

    div.appendChild(checkbox);
    div.appendChild(span);
    tasksDiv.appendChild(div);
  });
}

function save() {
  data.professional = professional.value;
  data.selfGrowth = selfGrowth.value;
  data.family = family.value;

  localStorage.setItem(key, JSON.stringify(data));
  status.innerText = "Saved ✔";
}

professional.addEventListener("input", save);
selfGrowth.addEventListener("input", save);
family.addEventListener("input", save);

// Add task
newTaskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && newTaskInput.value.trim()) {
    data.tasks.push({ text: newTaskInput.value, done: false });
    newTaskInput.value = "";
    save();
    renderTasks();
  }
});

renderTasks();

// Register Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}
