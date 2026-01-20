const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

form.addEventListener("submit", function (e) {
    e.preventDefault(); 

    const taskText = input.value.trim();

    if (taskText === "") return;

    
    const li = document.createElement("li");
    li.className = "todo";

    const span = document.createElement("span");
    span.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-button";

    const img = document.createElement("img");
    img.src = "/delete_24dp_E3E3E3_FILL0_wght400_GRAD0_opsz24.png";
    img.alt = "delete";

    deleteBtn.appendChild(img);

    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    input.value = "";
});
