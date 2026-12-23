
import { useState, useEffect } from "react";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from "./api.js";

export default function App() {
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [formError, setFormError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");

  const [filter, setFilter] = useState("All");
  const [editingId, setEditingId] = useState(null);

  async function loadItems() {
    try {
      const data = await getItems();
      setItems(data);
      setError("");
    } catch (e) {
      setError("Could not load tasks: " + e.message);
    }
  }

  useEffect(() => {
    loadItems();
  }, []);

  function resetForm() {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
    setFormError("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    try {
      const task = {
        title,
        description,
        priority,
        dueDate,
      };

      if (editingId !== null) {
        await updateItem(editingId, task);
      } else {
        await createItem(task);
      }

      resetForm();
      await loadItems();
    } catch (e) {
      setFormError(e.message);
    }
  }

  function handleEdit(item) {
    setEditingId(item.id);
    setTitle(item.title);
    setDescription(item.description);
    setPriority(item.priority);
    setDueDate(item.due_date);
    setFormError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmed) return;

    try {
      await deleteItem(id);
      await loadItems();
    } catch (e) {
      setError("Could not delete task: " + e.message);
    }
  }

  async function toggleStatus(item) {
    try {
      await updateItem(item.id, {
        status: item.status === "Done" ? "Pending" : "Done",
      });

      await loadItems();
    } catch (e) {
      setError(e.message);
    }
  }

  const filteredItems = items.filter((item) => {
    if (filter === "All") return true;
    return item.status === filter;
  });

  const pendingCount = items.filter(
    (item) => item.status === "Pending"
  ).length;

  return (
    <div className="page">
      <h1>Student Task Tracker</h1>
      <p>Manage your assignments and stay organized.</p>

      {error && <p className="error">{error}</p>}

      <h2>{editingId !== null ? "Edit Task" : "Add New Task"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <input
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          required
        />

        <button type="submit">
          {editingId !== null ? "Save Changes" : "Add Task"}
        </button>

        {editingId !== null && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      {formError && <p className="error">{formError}</p>}

      <h2>My Tasks ({items.length})</h2>

      <h3>Pending Tasks: {pendingCount}</h3>

      <label>Filter Tasks: </label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      >
        <option>All</option>
        <option>Pending</option>
        <option>Done</option>
      </select>

      {filteredItems.length === 0 && <p>No tasks found.</p>}

      {filteredItems.map((item) => (
        <div key={item.id}>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p>Priority: {item.priority}</p>
          <p>Due Date: {item.due_date}</p>
          <p>Status: {item.status}</p>

          <button onClick={() => toggleStatus(item)}>
            Mark as {item.status === "Done" ? "Pending" : "Done"}
          </button>

          <button onClick={() => handleEdit(item)}>
            Edit
          </button>

          <button onClick={() => handleDelete(item.id)}>
            Delete
          </button>

          <hr />
        </div>
      ))}
    </div>
  );
}
