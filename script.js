document.getElementById("add-btn").addEventListener("click", addTask);

function addTask() {
    let input = document.getElementById("task-input");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task.");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText;
    span.classList.add("task");

    // Mark task as done
    span.addEventListener("click", function () {
        span.classList.toggle("done");
    });

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";
    deleteBtn.classList.add("delete-btn");

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("task-list").appendChild(li);

    input.value = ""; // Clear box
}
