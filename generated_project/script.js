// script.js
// Todo List Application
// Implements data model, persistence, rendering, and full CRUD with filtering.

(() => {
  // ---------- Step 1: Data Model & Persistence ----------
  /**
   * Utility to generate a unique identifier using current timestamp and random suffix.
   * @returns {string}
   */
  function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
  }

  /**
   * Represents a single todo task.
   * @param {Object} param0
   * @param {string} [param0.id] - Identifier string (generated if omitted)
   * @param {string} param0.text - Task description
   * @param {boolean} [param0.completed] - Completion flag (default false)
   */
  class Task {
    constructor({ id = generateId(), text, completed = false } = {}) {
      this.id = id;
      this.text = text;
      this.completed = completed;
    }
  }

  const STORAGE_KEY = "todo-tasks";

  /** Load tasks from localStorage.
   * @returns {Task[]}
   */
  function loadTasks() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    try {
      const parsed = JSON.parse(raw);
      return parsed.map(obj => new Task(obj));
    } catch (e) {
      console.error('Failed to parse tasks from storage', e);
      return [];
    }
  }

  /** Save tasks array to localStorage.
   * @param {Task[]} tasks
   */
  function saveTasks(tasks) {
    try {
      const serialized = JSON.stringify(tasks);
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (e) {
      console.error('Failed to save tasks', e);
    }
  }

  const storage = { loadTasks, saveTasks, Task, generateId };

  // ---------- Application State ----------
  let tasks = storage.loadTasks();
  let currentFilter = "all"; // 'all' | 'active' | 'completed'

  // ---------- DOM References ----------
  const $taskList = document.getElementById('task-list');
  const $filtersContainer = document.querySelector('.controls'); // contains filter buttons
  const $clearCompletedBtn = document.getElementById('clear-completed');
  const $taskForm = document.getElementById('task-form');
  const $newTaskInput = document.getElementById('new-task');

  // ---------- Rendering ----------
  /** Render tasks according to the provided filter.
   * @param {string} [filter]
   */
  function renderTasks(filter = currentFilter) {
    // Ensure we work with the latest persisted data
    tasks = storage.loadTasks();
    $taskList.innerHTML = '';
    const filtered = tasks.filter(task => {
      if (filter === 'active') return !task.completed;
      if (filter === 'completed') return task.completed;
      return true; // all
    });
    filtered.forEach(task => {
      const li = document.createElement('li');
      li.className = 'task-item';
      if (task.completed) li.classList.add('completed');
      li.dataset.id = task.id;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = task.completed;
      checkbox.dataset.id = task.id;
      li.appendChild(checkbox);

      const span = document.createElement('span');
      span.className = 'task-text';
      span.textContent = task.text;
      li.appendChild(span);

      const editBtn = document.createElement('button');
      editBtn.className = 'edit-btn';
      editBtn.dataset.id = task.id;
      editBtn.textContent = 'Edit';
      li.appendChild(editBtn);

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.dataset.id = task.id;
      deleteBtn.textContent = 'Delete';
      li.appendChild(deleteBtn);

      $taskList.appendChild(li);
    });
    updateFilterButtons();
  }

  function updateFilterButtons() {
    const btns = document.querySelectorAll('.filter-btn');
    btns.forEach(btn => {
      btn.classList.toggle('active-filter', btn.dataset.filter === currentFilter);
    });
  }

  // ---------- CRUD Operations ----------
  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask = new Task({ text: trimmed });
    tasks.push(newTask);
    storage.saveTasks(tasks);
    renderTasks();
  }

  function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    storage.saveTasks(tasks);
    renderTasks();
  }

  function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    const newText = prompt('Edit task', task.text);
    if (newText === null) return; // user cancelled
    const trimmed = newText.trim();
    if (trimmed && trimmed !== task.text) {
      task.text = trimmed;
      storage.saveTasks(tasks);
      renderTasks();
    }
  }

  function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    storage.saveTasks(tasks);
    renderTasks();
  }

  // ---------- Event Handlers ----------
  function handleFormSubmit(e) {
    e.preventDefault();
    const text = $newTaskInput.value;
    addTask(text);
    $newTaskInput.value = '';
  }

  function handleTaskListChange(e) {
    const target = e.target;
    if (target.matches('input[type="checkbox"]')) {
      const id = target.dataset.id;
      toggleTask(id);
    }
  }

  function handleTaskListClick(e) {
    const target = e.target;
    if (target.matches('.edit-btn')) {
      const id = target.dataset.id;
      editTask(id);
    } else if (target.matches('.delete-btn')) {
      const id = target.dataset.id;
      deleteTask(id);
    }
  }

  function handleFilterClick(e) {
    const btn = e.target;
    if (!btn.matches('.filter-btn')) return;
    currentFilter = btn.dataset.filter;
    renderTasks();
  }

  function handleClearCompleted() {
    tasks = tasks.filter(t => !t.completed);
    storage.saveTasks(tasks);
    renderTasks();
  }

  // ---------- Initialization ----------
  function init() {
    renderTasks();
    // Form submission
    if ($taskForm) $taskForm.addEventListener('submit', handleFormSubmit);
    // Task list delegation
    $taskList.addEventListener('change', handleTaskListChange);
    $taskList.addEventListener('click', handleTaskListClick);
    // Filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', handleFilterClick);
    });
    // Clear completed
    if ($clearCompletedBtn) $clearCompletedBtn.addEventListener('click', handleClearCompleted);
  }

  // Run init on DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
