const inputField = document.getElementById('todo-input');
const addButton = document.getElementById('add-button');
const todoList = document.getElementById('todo-list');
const completedCountSpan = document.getElementById('completed-count');
const uncompletedCountSpan = document.getElementById('uncompleted-count');
const totalCountSpan = document.getElementById('total-count');

// helper to avoid HTML injection in task text
function escapeHtml(str) {
    return str.replace(/[&<>"']/g, tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    }[tag]));
}

function updateCounts() {
    const total = todoList.children.length;
    const completed = todoList.querySelectorAll('.completed').length;
    const uncompleted = total - completed;
    completedCountSpan.textContent = String(completed);
    uncompletedCountSpan.textContent = String(uncompleted);
    totalCountSpan.textContent = String(total);
}

function createListItem(task) {
    const li = document.createElement('li');
    li.innerHTML = `
        <label>
            <input type="checkbox">
            <span>${escapeHtml(task)}</span>
        </label>
        <button class="edit-button">Edit</button>
        <button class="delete-button">Delete</button>
    `;
    const checkbox = li.querySelector('input[type="checkbox"]');
    const editButton = li.querySelector('.edit-button');
    const deleteButton = li.querySelector('.delete-button');
    const taskSpan = li.querySelector('span');

    checkbox.addEventListener('change', function () {
        li.classList.toggle('completed', checkbox.checked);
        updateCounts();
    });

    editButton.addEventListener('click', function () {
        const newTask = prompt("Edit your task:", taskSpan.textContent);
        if (newTask !== null && newTask.trim() !== '') {
            taskSpan.textContent = newTask.trim();
            li.classList.remove('completed');
            checkbox.checked = false;
            updateCounts();
        }
    });

    deleteButton.addEventListener('click', function () {
        if (confirm("Are you sure you want to delete this task?")) {
            todoList.removeChild(li);
            updateCounts();
        }
    });

    return li;
}

function addTask() {
    const task = inputField.value.trim();
    if (!task) {
        alert("Please write down a task");
        return;
    }
    const li = createListItem(task);
    todoList.appendChild(li);
    inputField.value = '';
    updateCounts();
}

addButton.addEventListener('click', addTask);
inputField.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') addTask();
});