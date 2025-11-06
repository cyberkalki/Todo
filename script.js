let todos = []

const renderTodos = (list = todos) => {
  const todoList = document.getElementById("todoList")
  todoList.innerHTML = ""
  list.forEach(t => {
    const div = document.createElement("div")
    div.className = "todo-item"
    div.innerHTML = `
      <div class="todo-left">
        <input type="checkbox" ${t.isCompleted ? "checked" : ""} onchange="onChangeStatusTodo(${t.id})">
        <span class="todo-label${t.isCompleted ? "completed" : ""}">${t.label}</span>
      </div>
      <button class="delete-btn" onclick="onDeleteTodo(${t.id})">Delete</button>
    `
    todoList.appendChild(div)
  })
}

const onAddTodo = () => {
  const input = document.getElementById("newTodoInput")
  const text = input.value.trim()
  if (!text) return alert("Bro... empty tasks don’t count")
  todos.push({ id: Date.now(), label: text, isCompleted: false })
  input.value = ""
  renderTodos()
}

const onDeleteTodo = id => (todos = todos.filter(t => t.id !== id), renderTodos())

const onChangeStatusTodo = id => (todos = todos.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t), renderTodos())

const onSearchTodo = () => {
  const q = document.getElementById("searchInput").value.toLowerCase()
  renderTodos(todos.filter(t => t.label.toLowerCase().includes(q)))
}

renderTodos()
