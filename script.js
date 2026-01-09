let todos = [];

fetch("https://jsonplaceholder.typicode.com/todos")
    .then(res => res.json())
    .then(data => {
        todos = data;
        displayTodos(todos);
    });

function displayTodos(data) {
    let table = document.getElementById("todoTable");
    table.innerHTML = "";

    data.forEach(todo => {
        let row = document.createElement("tr");
        row.className = todo.completed ? "completed" : "not-completed";

        row.innerHTML = `
            <td>${todo.id}</td>
            <td>${todo.title}</td>
            <td>${todo.completed}</td>
            <td>
                <button onclick="toggleStatus(${todo.id})">
                    Change
                </button>
            </td>
        `;

        table.appendChild(row);
    });
}

function toggleStatus(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            todo.completed = !todo.completed;
        }
        return todo;
    });
    displayTodos(todos);
}

function showCompleted() {
    displayTodos(todos.filter(todo => todo.completed));
}

function showUncompleted() {
    displayTodos(todos.filter(todo => !todo.completed));
}

function showAll() {
    displayTodos(todos);
}
