const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

// LocalStorage dan olish
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Ekranga chiqarish
function renderTodos() {
  todoList.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");

    li.innerHTML = `
      ${todo}
      <button class="delete-btn" onclick="deleteTodo(${index})">
        O‘chirish
      </button>
    `;

    todoList.appendChild(li);
  });
}

// Qo‘shish
addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();

  if (text !== "") {
    todos.push(text);

    // Saqlash
    localStorage.setItem("todos", JSON.stringify(todos));

    renderTodos();
    todoInput.value = "";
  }
});

// O‘chirish
function deleteTodo(index) {
  todos.splice(index, 1);

  localStorage.setItem("todos", JSON.stringify(todos));

  renderTodos();
}

// Boshlanishida chiqarish
renderTodos();