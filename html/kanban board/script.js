const zones = document.querySelectorAll(".dropzone");
const addBtn = document.getElementById("addTask");
const taskInput = document.getElementById("taskInput");
const prioritySelect = document.getElementById("priority");

loadTasks();

// Add Task Button
addBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();
    const priority = prioritySelect.value;

    if (text !== "") {
        createTask(text, priority, document.getElementById("todo"));
        saveTasks();
        taskInput.value = "";
    }
});

// Create Task Card
function createTask(text, priority, zone, id = Date.now()) {
    const card = document.createElement("div");
    card.className = `card priority-${priority}`;
    card.draggable = true;
    card.dataset.id = id;

    card.innerHTML = `
        <span>${text}</span>
        <button onclick="deleteTask(${id})">X</button>
    `;

    card.addEventListener("dragstart", () => card.classList.add("dragging"));
    card.addEventListener("dragend", () => {
        card.classList.remove("dragging");
        saveTasks();
    });

    zone.appendChild(card);
}

// Delete Task
function deleteTask(id) {
    document.querySelector(`[data-id="${id}"]`).remove();
    saveTasks();
}

// Drag Events
zones.forEach(zone => {
    zone.addEventListener("dragover", e => {
        e.preventDefault();
        zone.classList.add("over");
    });
    
    zone.addEventListener("dragleave", () => zone.classList.remove("over"));

    zone.addEventListener("drop", () => {
        const card = document.querySelector(".dragging");
        zone.appendChild(card);
        zone.classList.remove("over");
        saveTasks();
    });
});

// Local Storage Save
function saveTasks() {
    const data = {};

    zones.forEach(zone => {
        const cards = [...zone.querySelectorAll(".card")].map(card => ({
            text: card.querySelector("span").innerText,
            priority: [...card.classList].find(c => c.includes("priority-")).replace("priority-", ""),
            id: card.dataset.id
        }));
        data[zone.id] = cards;
    });

    localStorage.setItem("kanbanData", JSON.stringify(data));
}

// Load Saved Tasks
function loadTasks() {
    const data = JSON.parse(localStorage.getItem("kanbanData")) || {};

    Object.keys(data).forEach(zoneId => {
        const zone = document.getElementById(zoneId);
        data[zoneId].forEach(task => {
            createTask(task.text, task.priority, zone, task.id);
        });
    });
}