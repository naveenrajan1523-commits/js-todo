function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    const li = document.createElement("li");
    li.textContent = taskText;
    li.dataset.status = "active";

    // Toggle completed
    li.onclick = function () {
        li.classList.toggle("completed");
        li.dataset.status = li.classList.contains("completed")
            ? "completed"
            : "active";
    };

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "X";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function (e) {
        e.stopPropagation();
        li.remove();
    };

    li.appendChild(deleteBtn);
    document.getElementById("taskList").appendChild(li);

    taskInput.value = "";
}

function filterTasks(type) {
    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {
        if (type === "all") {
            task.style.display = "flex";
        } else if (type === "active" && task.dataset.status === "active") {
            task.style.display = "flex";
        } else if (type === "completed" && task.dataset.status === "completed") {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
}