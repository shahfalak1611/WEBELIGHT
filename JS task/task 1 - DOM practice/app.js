
const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");


document.getElementById("title").textContent = "Todo List (DOM Practice)";


addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();

  
  if (text === "") {
    alert("Please enter a task.");
    return;
  }

  
  const li = document.createElement("li");
  li.textContent = text;

  
  const deleteBtn = document.createElement("span");
  deleteBtn.textContent = "❌";
  deleteBtn.classList.add("delete-btn");

  
  deleteBtn.addEventListener("click", () => {
    todoList.removeChild(li);
  });

  
  li.appendChild(deleteBtn);

  
  todoList.appendChild(li);

  
  todoInput.value = "";
});
