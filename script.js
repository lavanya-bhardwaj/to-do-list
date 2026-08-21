// In-memory state (no localStorage/sessionStorage used)
let todos = [];
let nextId = 1;

const listEl = document.getElementById('todo-list');
const inputEl = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const countLabel = document.getElementById('count-label');
const clearDoneBtn = document.getElementById('clear-done');

function addTodo() {
  const text = inputEl.value.trim();
  if (!text) return;
  todos.push({ id: nextId++, text, done: false });
  inputEl.value = '';
  render();
  inputEl.focus();
}

function toggleTodo(id) {
  const t = todos.find(t => t.id === id);
  if (t) t.done = !t.done;
  render();
}

function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id);
  render();
}

function clearCompleted() {
  todos = todos.filter(t => !t.done);
  render();
}

function render() {
  listEl.innerHTML = '';

  if (todos.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-state';
    empty.textContent = 'nothing here yet...add your first task 🌸';
    listEl.appendChild(empty);
  } else {
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.done ? ' done' : '');

      const checkbox = document.createElement('div');
      checkbox.className = 'checkbox' + (todo.done ? ' checked' : '');
      checkbox.setAttribute('role', 'checkbox');
      checkbox.setAttribute('aria-checked', todo.done);
      checkbox.tabIndex = 0;
      checkbox.onclick = () => toggleTodo(todo.id);
      checkbox.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggleTodo(todo.id); } };

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = todo.text;

      const del = document.createElement('button');
      del.className = 'delete-btn';
      del.setAttribute('aria-label', 'Delete task');
      del.textContent = '✕';
      del.onclick = () => deleteTodo(todo.id);

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(del);
      listEl.appendChild(li);
    });
  }

  const remaining = todos.filter(t => !t.done).length;
  countLabel.textContent = `${remaining} item${remaining === 1 ? '' : 's'} left`;
}

addBtn.addEventListener('click', addTodo);
inputEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') addTodo(); });
clearDoneBtn.addEventListener('click', clearCompleted);

render();
