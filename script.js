const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks(){
    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function renderTasks(){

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

        li.innerHTML = `
            <span class="${task.completed ? "completed" : ""}">
                ${task.text}
            </span>

            <div class="actions">

                <button class="complete-btn"
                    data-id="${task.id}">
                    ✓
                </button>

                <button class="edit-btn"
                    data-id="${task.id}">
                    Edit
                </button>

                <button class="delete-btn"
                    data-id="${task.id}">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

}

function addTask(){

    const text = taskInput.value.trim();

    if(text === "") return;

    tasks.push({
        id: Date.now(),
        text,
        completed:false
    });

    saveTasks();
    renderTasks();

    taskInput.value = "";
}

addBtn.addEventListener(
    "click",
    addTask
);

taskInput.addEventListener(
    "keypress",
    e => {
        if(e.key === "Enter"){
            addTask();
        }
    }
);

taskList.addEventListener(
    "click",
    e => {

        const id = Number(
            e.target.dataset.id
        );

        if(
            e.target.classList.contains(
                "delete-btn"
            )
        ){

            tasks = tasks.filter(
                task => task.id !== id
            );

        }

        if(
            e.target.classList.contains(
                "complete-btn"
            )
        ){

            tasks = tasks.map(task => {

                if(task.id === id){
                    task.completed =
                    !task.completed;
                }

                return task;
            });

        }

        if(
            e.target.classList.contains(
                "edit-btn"
            )
        ){

            const updatedText =
            prompt("Edit Task");

            if(updatedText){

                tasks = tasks.map(task => {

                    if(task.id === id){
                        task.text =
                        updatedText;
                    }

                    return task;
                });
            }
        }

        saveTasks();
        renderTasks();
    }
);

filterButtons.forEach(btn => {

    btn.addEventListener(
        "click",
        () => {

            currentFilter =
            btn.dataset.filter;

            renderTasks();
        }
    );

});

renderTasks();