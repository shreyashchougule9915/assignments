const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const errorMessage = document.getElementById("errorMessage");
const totalCountEl = document.getElementById("totalCount");
const completedCountEl = document.getElementById("completedCount");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

function updateStats() {
  const totalTasks = taskList.children.length;
  const completedTasks = taskList.querySelectorAll(".task-item.completed").length;

  totalCountEl.textContent = totalTasks;
  completedCountEl.textContent = completedTasks;
  emptyState.classList.toggle("hidden", totalTasks > 0);
}

function createDeleteIcon() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("delete-icon");

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2m-8 0 1 12a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1l1-12M10 11v5M14 11v5"
  );
  path.setAttribute("stroke", "currentColor");
  path.setAttribute("stroke-width", "2");
  path.setAttribute("stroke-linecap", "round");
  path.setAttribute("stroke-linejoin", "round");

  svg.appendChild(path);
  return svg;
}

function createTaskItem(text) {
  const li = document.createElement("li");
  li.className = "task-item";

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "task-checkbox";
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateStats();
  });

  const span = document.createElement("span");
  span.className = "task-text";
  span.textContent = text;

  label.appendChild(checkbox);
  label.appendChild(span);

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "delete-btn";
  deleteBtn.setAttribute("aria-label", `Delete task: ${text}`);
  deleteBtn.title = "Delete task";
  deleteBtn.appendChild(createDeleteIcon());
  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateStats();
  });

  li.appendChild(label);
  li.appendChild(deleteBtn);
  return li;
}

taskInput.addEventListener("input", () => {
  if (errorMessage.textContent) {
    errorMessage.textContent = "";
  }
});

taskForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const taskText = taskInput.value.trim();
  if (taskText === "") {
    errorMessage.textContent = "Please enter a task before adding.";
    taskInput.focus();
    return;
  }

  errorMessage.textContent = "";
  taskList.appendChild(createTaskItem(taskText));
  taskInput.value = "";
  taskInput.focus();
  updateStats();
});

updateStats();
