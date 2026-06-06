const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");


function updateCount() {
  taskCount.textContent = taskList.children.length;
}


function saveTasks() {
  const tasks = [];

  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.querySelector("span").textContent,
      completed:
        li.querySelector("span").style.textDecoration ===
        "line-through",
    });
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function createTask(text, completed = false) {
  const li = document.createElement("li");

  const taskText = document.createElement("span");
  taskText.textContent = text;

  if (completed) {
    taskText.style.textDecoration = "line-through";
  }

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "Complete";

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

 
  completeBtn.addEventListener("click", () => {
    taskText.style.textDecoration =
      taskText.style.textDecoration === "line-through"
        ? "none"
        : "line-through";

    saveTasks();
  });


  deleteBtn.addEventListener("click", () => {
    li.remove();
    updateCount();
    saveTasks();
  });

  li.appendChild(taskText);
  li.appendChild(completeBtn);
  li.appendChild(deleteBtn);

  taskList.appendChild(li);

  updateCount();
  saveTasks();
}


function addTask() {
  const task = taskInput.value.trim();

  if (task === "") {
    alert("Please enter a task");
    return;
  }

  createTask(task);

  taskInput.value = "";
}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});


window.addEventListener("DOMContentLoaded", () => {
  const savedTasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

  savedTasks.forEach((task) => {
    createTask(task.text, task.completed);
  });

  updateCount();
});