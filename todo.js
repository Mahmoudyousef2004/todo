const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const activeCount = document.getElementById("activeCount");
const emptyState = document.getElementById("emptyState");

function addTask() {
    const text = taskInput.value.trim();
    if (!text) {
        return;
    }

    const li = document.createElement("li");
    li.className = "task-item";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
    taskInput.focus();
    updateCounter();
    updateEmptyState();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

taskList.addEventListener("click", function (e) {
    if (e.target.classList.contains("task-checkbox")) {
        e.target.closest(".task-item").classList.toggle("completed", e.target.checked);
        updateCounter();
        return;
    }

    if (e.target.classList.contains("delete-btn")) {
        e.target.closest(".task-item").remove();
        updateCounter();
        updateEmptyState();
    }
});

function updateCounter() {
    const remaining = taskList.querySelectorAll(".task-item:not(.completed)").length;
    activeCount.textContent = String(remaining);
}

function updateEmptyState() {
    const tasks = taskList.querySelectorAll(".task-item");
    emptyState.style.display = tasks.length === 0 ? "block" : "none";
}

updateCounter();
updateEmptyState();
