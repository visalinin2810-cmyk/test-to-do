function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task. your task field is empty.");
        return;
    }

    const taskList = document.getElementById("taskList");
    const p = document.createElement("p");
    p.textContent = taskText;

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Done";
    doneBtn.onclick = function() {
        markAsDone(p);
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = function() {
        taskList.removeChild(p);
    };

    p.appendChild(doneBtn);
    p.appendChild(deleteBtn);
    taskList.appendChild(p);

    input.value = "";
}

function markAsDone(taskItem) {
    const finishedList = document.getElementById("finishedList");
    const taskList = document.getElementById("taskList");

    taskItem.querySelectorAll("button").forEach(btn => btn.remove());

    taskList.removeChild(taskItem);
    finishedList.appendChild(taskItem);
}



