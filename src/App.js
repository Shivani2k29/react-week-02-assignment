import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  // ─── State ───────────────────────────────────────────────────────────────
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [inputText, setInputText] = useState("");
  const [filter, setFilter] = useState("All"); // "All" | "Active" | "Completed"
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  // ─── Persist to localStorage whenever tasks change ────────────────────────
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // ─── Add Task ─────────────────────────────────────────────────────────────
  const handleAdd = () => {
    const trimmed = inputText.trim();
    if (!trimmed) return;

    const newTask = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setTasks([...tasks, newTask]);
    setInputText("");
  };

  // Allow pressing Enter to add task
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdd();
  };

  // ─── Delete Task ──────────────────────────────────────────────────────────
  const handleDelete = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // ─── Toggle Complete / Undo ───────────────────────────────────────────────
  const handleToggle = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // ─── Start Editing ────────────────────────────────────────────────────────
  const handleEditStart = (task) => {
    setEditId(task.id);
    setEditText(task.text);
  };

  // ─── Save Edit ────────────────────────────────────────────────────────────
  const handleEditSave = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, text: trimmed } : task))
    );
    setEditId(null);
    setEditText("");
  };

  // Allow pressing Enter to save edit
  const handleEditKeyDown = (e, id) => {
    if (e.key === "Enter") handleEditSave(id);
    if (e.key === "Escape") setEditId(null);
  };

  // ─── Filter Tasks ─────────────────────────────────────────────────────────
  const filteredTasks = tasks.filter((task) => {
    if (filter === "Active") return !task.completed;
    if (filter === "Completed") return task.completed;
    return true; // "All"
  });

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <div className="app">
      <div className="card">
        {/* Header */}
        <h1 className="title">To-Do List</h1>

        {/* Add Task Input */}
        <div className="input-row">
          <input
            type="text"
            className="task-input"
            placeholder="Add a new task..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="btn btn-add" onClick={handleAdd}>
            Add
          </button>
        </div>

        {/* Filter Buttons */}
        <div className="filter-row">
          {["All", "Active", "Completed"].map((f) => (
            <button
              key={f}
              className={`btn btn-filter ${filter === f ? "active" : ""}`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task List */}
        {filteredTasks.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <p className="empty-text">No tasks here!</p>
            <p className="empty-sub">Add a task above to get started.</p>
          </div>
        ) : (
          <ul className="task-list">
            {filteredTasks.map((task) => (
              <li key={task.id} className={`task-item ${task.completed ? "done" : ""}`}>
                {/* Checkbox */}
                <input
                  type="checkbox"
                  className="task-checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task.id)}
                />

                {/* Task Text or Edit Input */}
                {editId === task.id ? (
                  <input
                    type="text"
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => handleEditKeyDown(e, task.id)}
                    autoFocus
                  />
                ) : (
                  <span className="task-text">{task.text}</span>
                )}

                {/* Action Buttons */}
                <div className="task-actions">
                  {editId === task.id ? (
                    <button
                      className="btn btn-save"
                      onClick={() => handleEditSave(task.id)}
                    >
                      Save
                    </button>
                  ) : (
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEditStart(task)}
                      disabled={task.completed}
                    >
                      Edit
                    </button>
                  )}
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(task.id)}
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        {/* Footer Count */}
        {tasks.length > 0 && (
          <p className="footer-count">
            {tasks.filter((t) => !t.completed).length} task(s) remaining
          </p>
        )}
      </div>
    </div>
  );
}

export default App;