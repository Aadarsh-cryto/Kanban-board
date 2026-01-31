let taskData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');

const columns = [todo, progress, done];
let draggedElement = null;

/* ---------------- ADD TASK FUNCTION ---------------- */
function addTask(title, desc, column) {
    const div = document.createElement("div");

    div.classList.add("task");
    div.setAttribute("draggable", "true");

    div.innerHTML = `
        <h2>${title}</h2>
        <p>${desc}</p>
        <button class="delete">Delete</button>
    `;

    column.appendChild(div);

    div.addEventListener("drag", () => {
        draggedElement = div;
    });

    // Delete button
    div.querySelector(".delete").addEventListener("click", () => {
        div.remove();
        updateTaskCount();
    });
}

/* ---------------- UPDATE COUNT + LOCALSTORAGE ---------------- */
function updateTaskCount() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        taskData[col.id] = Array.from(tasks).map(t => ({
            title: t.querySelector("h2").innerText,
            desc: t.querySelector("p").innerText
        }));

        count.innerText = tasks.length;
    });

    localStorage.setItem("tasks", JSON.stringify(taskData));
}

/* ---------------- LOAD FROM LOCALSTORAGE ---------------- */
if (localStorage.getItem("tasks")) {
    const data = JSON.parse(localStorage.getItem("tasks"));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);

        data[col].forEach(task => {
            addTask(task.title, task.desc, column);
        });
    }

    updateTaskCount();
}

/* ---------------- DRAG & DROP ---------------- */
function addDragEventColumn(col) {
    col.addEventListener("dragenter", e => {
        e.preventDefault();
        col.classList.add("hover-over");
    });

    col.addEventListener("dragleave", () => {
        col.classList.remove("hover-over");
    });

    col.addEventListener("dragover", e => {
        e.preventDefault();
    });

    col.addEventListener("drop", e => {
        e.preventDefault();
        col.appendChild(draggedElement);
        col.classList.remove("hover-over");
        updateTaskCount();
    });
}

columns.forEach(addDragEventColumn);

/* ---------------- MODAL LOGIC ---------------- */
const toggleModalBtn = document.querySelector("#toggle-modal");
const modal = document.querySelector(".modal");
const modalBg = document.querySelector(".modal .bg");
const addTaskBtn = document.querySelector("#add-new-task");

toggleModalBtn.addEventListener("click", () => {
    modal.classList.toggle("active");
});

modalBg.addEventListener("click", () => {
    modal.classList.remove("active");
});

/* ---------------- ADD NEW TASK ---------------- */
addTaskBtn.addEventListener("click", () => {
    const taskInput = document.querySelector("#task-title-input").value.trim();
    const taskDescInput = document.querySelector("#task-desc-input").value.trim();

    if (!taskInput) return;

    addTask(taskInput, taskDescInput, todo);
    updateTaskCount();

    modal.classList.remove("active");
});
