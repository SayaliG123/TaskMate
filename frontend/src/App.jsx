
import { useEffect, useState } from "react";
import "./App.css";

const API = `${import.meta.env.VITE_API_URL}/api/tasks`;

const initialForm = {
  title: "",
  description: "",
  priority: "Medium",
  status: "Pending",
  dueDate: "",
  category: "Academic",
  activityType: "",
  startTime: "",
  endTime: ""
};

function App() {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  async function fetchTasks() {
    try {
      const response = await fetch(API);
      if (!response.ok) throw new Error("Could not load tasks");

      const data = await response.json();
      setTasks(data);
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    fetchTasks();
  }, []);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");

    try {
        const url = editId ? `${API}/${editId}` : API;
        const method = editId ? "PUT" : "POST";

        const taskData = { ...form };

        if (taskData.category === "Academic") {
          delete taskData.activityType;
          delete taskData.startTime;
          delete taskData.endTime;
       }

       const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Something went wrong");
      }

      setMessage(editId ? "Task updated!" : "Task added!");
      setForm(initialForm);
      setEditId(null);
      fetchTasks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleEdit(task) {
    setForm({
      ...initialForm,
      ...task,
      dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ""
    });
    setEditId(task._id);
    setMessage("");
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Could not delete task");

      setMessage("Task deleted!");
      fetchTasks();
    } catch (error) {
      setMessage(error.message);
    }
  }

  function cancelEdit() {
    setForm(initialForm);
    setEditId(null);
    setMessage("");
  }

  return (
    <div className="app">
      <header className="header">
        <h1>TaskMate</h1>
        <p>Your student life, organized.</p>
      </header>

      <main className="container">
        <section className="form-section">
          <h2>{editId ? "Edit Task" : "Add New Task"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Task Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter task title"
              required
            />

            <label>Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Enter description"
            />

            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="Academic">Academic</option>
              <option value="Extracurricular">Extracurricular</option>
            </select>

            {form.category === "Extracurricular" && (
              <>
                <label>Activity Type</label>
                <select
                  name="activityType"
                  value={form.activityType}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select activity</option>
                  {["Dance", "Drama", "Sports", "NSS", "Music", "Other"].map(
                    (type) => (
                      <option key={type} value={type}>{type}</option>
                    )
                  )}
                </select>

                <label>Start Time</label>
                <input
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  required
                />

                <label>End Time</label>
                <input
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label>Priority</label>
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <label>Status</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <label>Due Date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
            />

            <button type="submit">
              {editId ? "Update Task" : "Add Task"}
            </button>

            {editId && (
              <button type="button" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </form>

          {message && <p className="message">{message}</p>}
        </section>

        <section className="tasks-section">
          <h2>My Tasks ({tasks.length})</h2>

          {tasks.length === 0 && <p>No tasks yet. Add your first task!</p>}

          {tasks.map((task) => (
            <div className="task-card" key={task._id}>
              <h3>{task.title}</h3>
              <p>{task.description}</p>
              <p><strong>Category:</strong> {task.category}</p>

              {task.category === "Extracurricular" && (
                <p>
                  <strong>Activity:</strong> {task.activityType} |
                  {task.startTime} - {task.endTime}
                </p>
              )}

              <p><strong>Priority:</strong> {task.priority}</p>
              <p><strong>Status:</strong> {task.status}</p>

              {task.dueDate && (
                <p>
                  <strong>Due:</strong>{" "}
                  {new Date(task.dueDate).toLocaleDateString()}
                </p>
              )}

              <button onClick={() => handleEdit(task)}>Edit</button>
              <button onClick={() => handleDelete(task._id)}>Delete</button>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;
