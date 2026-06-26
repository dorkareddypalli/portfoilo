const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if(currentFilter === "active"){
            return !task.completed;
        }

        if(currentFilter === "completed"){
            return task.completed;
        }

        return true;

    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        li.innerHTML = `

            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="toggle-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        `;

        taskList.appendChild(li);

    });

}

taskForm.addEventListener("submit", function(e){

    e.preventDefault();

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({

        id: Date.now(),

        text: text,

        completed: false

    });

    saveTasks();

    renderTasks();

    taskInput.value = "";

});

taskList.addEventListener("click", function(e){

    const li = e.target.closest("li");

    if(!li) return;

    const id = Number(li.dataset.id);

    const task = tasks.find(task => task.id === id);

    if(!task) return;

    if(e.target.classList.contains("delete-btn")){

        tasks = tasks.filter(task => task.id !== id);

    }

    if(e.target.classList.contains("toggle-btn")){

        task.completed = !task.completed;

    }

    if(e.target.classList.contains("edit-btn")){

        const newText = prompt("Edit Task", task.text);

        if(newText !== null && newText.trim() !== ""){

            task.text = newText.trim();

        }

    }

    saveTasks();

    renderTasks();

});

filterButtons.forEach(button => {

    button.addEventListener("click", function(){

        currentFilter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        renderTasks();

    });

});

renderTasks();