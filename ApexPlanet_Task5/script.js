
// =================================
// STUDENT LIFE MANAGER
// Optimized JavaScript
// =================================

// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

const subjectInput = document.getElementById("subjectInput");
const studyTime = document.getElementById("studyTime");
const addStudyBtn = document.getElementById("addStudyBtn");
const studyList = document.getElementById("studyList");

const noteInput = document.getElementById("noteInput");
const saveNoteBtn = document.getElementById("saveNoteBtn");
const notesList = document.getElementById("notesList");

const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");

// Load saved data safely
function loadData(key) {
    try {
        const data = JSON.parse(localStorage.getItem(key));
        return Array.isArray(data) ? data : [];
    } catch (error) {
        console.error("Unable to load " + key, error);
        return [];
    }
}

let tasks = loadData("tasks");
let schedules = loadData("schedules");
let notes = loadData("notes");

// Save data
function saveData(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        alert("Unable to save data. Browser storage may be full.");
        console.error(error);
    }
}

// Update dashboard and progress
function updateProgress() {
    const completed = tasks.filter(task => task.completed).length;
    const total = tasks.length;
    const pending = total - completed;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    progressText.textContent =
        `Completed Tasks: ${completed} / ${total}`;

    progressBar.value = percentage;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Complete task");
        checkbox.style.width = "auto";

        const taskText = document.createElement("span");
        taskText.textContent = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
        }

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            saveData("tasks", tasks);
            displayTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            saveData("tasks", tasks);
            displayTasks();
        });

        li.append(checkbox, taskText, deleteBtn);
        taskList.appendChild(li);
    });

    updateProgress();
}

// Add task
addTaskBtn.addEventListener("click", () => {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    saveData("tasks", tasks);
    displayTasks();

    taskInput.value = "";
});

// Display study schedules
function displaySchedules() {
    studyList.innerHTML = "";

    schedules.forEach((schedule, index) => {
        const li = document.createElement("li");

        const subjectText = document.createElement("span");
        subjectText.textContent =
            schedule.subject + " - " + schedule.time;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            schedules.splice(index, 1);
            saveData("schedules", schedules);
            displaySchedules();
        });

        li.append(subjectText, deleteBtn);
        studyList.appendChild(li);
    });
}

// Add study schedule
addStudyBtn.addEventListener("click", () => {
    const subject = subjectInput.value.trim();
    const time = studyTime.value;

    if (!subject || !time) {
        alert("Please enter subject and study time!");
        return;
    }

    schedules.push({
        subject: subject,
        time: time
    });

    saveData("schedules", schedules);
    displaySchedules();

    subjectInput.value = "";
    studyTime.value = "";
});

// Display notes
function displayNotes() {
    notesList.innerHTML = "";

    notes.forEach((note, index) => {
        const div = document.createElement("div");
        div.className = "saved-note";

        const noteText = document.createElement("p");
        noteText.textContent = note;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            notes.splice(index, 1);
            saveData("notes", notes);
            displayNotes();
        });

        div.append(noteText, deleteBtn);
        notesList.appendChild(div);
    });
}

// Add note
saveNoteBtn.addEventListener("click", () => {
    const note = noteInput.value.trim();

    if (!note) {
        alert("Please write a note!");
        return;
    }

    notes.push(note);

    saveData("notes", notes);
    displayNotes();

    noteInput.value = "";
});

// Display today's date
const dateElement = document.getElementById("todayDate");

dateElement.textContent = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
});

// Load saved information
displayTasks();
displaySchedules();
displayNotes();

