let tasks=[];
let currentFilter="all";
const savedTasks = localStorage.getItem("tasks");
if (savedTasks !== null) {
    tasks = JSON.parse(savedTasks);
}
const taskInput=document.getElementById("task-input");
const addBtn=document.getElementById("input-button");
const taskList=document.getElementById("task-list");
const filterBtns=document.querySelectorAll(".filter-btn");

taskList.addEventListener("click", function(event) {
    const id = Number(event.target.dataset.id);

    if (event.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(function(task) {
            return task.id !== id;
        });
        renderTasks();
    }

    if (event.target.classList.contains("task-item-checkbox")) {
        tasks = tasks.map(function(task) {
            if (task.id === id) {
                return { id: task.id, text: task.text, completed: !task.completed };
            }
            return task;
        });
        renderTasks();
    }
});


function renderTasks(){
    taskList.innerHTML="";
    localStorage.setItem("tasks", JSON.stringify(tasks));
    const filtered=tasks.filter(function(task){
        if (currentFilter==="active"){return task.completed===false;}
        if (currentFilter==="completed"){return task.completed===true;}
        return true;
    });
    filtered.forEach(function(task)
    {
        const li=document.createElement("li");
        li.className="task-item";

        const checkbox=document.createElement("input");
        checkbox.type="checkbox";
        checkbox.className = "task-item-checkbox";
        checkbox.checked=task.completed;
        checkbox.dataset.id=task.id;

        const span=document.createElement("span");
        span.textContent=task.text;
        if (task.completed){span.className="done";}

        const deleteBtn = document.createElement("button");
deleteBtn.textContent = "✕";
deleteBtn.className = "delete-btn";
deleteBtn.dataset.id = task.id;

li.appendChild(checkbox);
li.appendChild(span);
li.appendChild(deleteBtn);
taskList.appendChild(li);
    });}


function addTask(){
    const text=taskInput.value.trim();
    if (text===""){return};
    const newTask={
        id:Date.now(),text:text, completed:false
    };
    tasks.push(newTask);
    taskInput.value="";
    renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    addTask();
  }
});



filterBtns.forEach(function(btn)
{
    btn.addEventListener("click", function() 
    {currentFilter=btn.dataset.filter;
    filterBtns.forEach(function(b)
{b.classList.remove("active-filter");});
btn.classList.add("active-filter");
renderTasks();
});
});

renderTasks();