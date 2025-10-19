// Добавление задачи
document.getElementById('taskForm').addEventListener('submit', function (event) {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('description').value.trim();
  const container = document.getElementById('tasksContainer');

  if (!title) {
    alert('Введите название задачи!');
    return;
  }

  const taskCard = document.createElement('div');
  taskCard.className = 'task-card';

  const taskTitle = document.createElement('h3');
  taskTitle.textContent = title;

  const taskDesc = document.createElement('p');
  taskDesc.textContent = description || 'Без описания';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Удалить';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => taskCard.remove();

  taskCard.appendChild(taskTitle);
  taskCard.appendChild(taskDesc);
  taskCard.appendChild(deleteBtn);

  container.appendChild(taskCard);

  this.reset();
});

// Переключение темы
document.getElementById('theme-toggle').addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');

  const isDark = document.body.classList.contains('dark-theme');
  document.getElementById('theme-toggle').textContent = isDark ? '☀️ Светлая' : '🌙 Тёмная';
});