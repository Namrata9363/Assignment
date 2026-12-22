// Select HTML elements
let form = document.getElementById("todo-form");
let input = document.getElementById("todo-input");
let todoList = document.getElementById("todo-list");

let totalCount = document.getElementById("total-count");
let completedCount = document.getElementById("completed-count");

// Add Task
form.addEventListener("submit", function(event) {

    event.preventDefault();

    let task = input.value.trim();

    // Prevent empty tasks
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.textContent = task;

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger btn-sm";

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add list item to task list
    todoList.appendChild(li);

    // Checkbox functionality
    checkbox.addEventListener("change", function() {

        li.classList.toggle("completed", checkbox.checked);

        updateCounts();

    });

    // Delete functionality
    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCounts();

    });

    // Update counters
    updateCounts();

    // Clear input
    input.value = "";

});

// Function to update counts
function updateCounts() {

    totalCount.textContent = todoList.children.length;

    let completed = todoList.querySelectorAll("input:checked").length;

    completedCount.textContent = completed;

}
