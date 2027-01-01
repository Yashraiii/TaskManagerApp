import { useEffect, useState } from "react";

const API_URL = import.meta.env.VITE_API_URL || "/api/tasks";

interface Task {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/all`);
      if (!res.ok) throw new Error("Failed to fetch tasks");
      const data = await res.json();
      setTasks(data.tasks ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async () => {
    if (!title.trim() || !description.trim()) return;
    try {
      setError("");
      const res = await fetch(`${API_URL}/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
        }),
      });
      if (!res.ok) throw new Error("Failed to create task");
      const data = await res.json();
      setTasks((prev) => [...prev, data.task]);
      setTitle("");
      setDescription("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleComplete = async (id: string) => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/${id}/complete`, {
        method: "PUT",
      });
      if (!res.ok) throw new Error("Failed to mark task as completed");
      const data = await res.json();
      setTasks((prev) =>
        prev.map((task) => (task.id === id ? data.task : task))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setError("");
      const res = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete task");
      setTasks((prev) => prev.filter((task) => task.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "40px auto", padding: "0 16px", fontFamily: "sans-serif" }}>
      <h1>Task Manager</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleCreate();
        }}
        style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 24 }}
      >
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          style={{ padding: 8 }}
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={3}
          style={{ padding: 8 }}
        />
        <button type="submit" style={{ padding: 10, cursor: "pointer" }}>
          Add Task
        </button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              style={{
                border: "1px solid #ccc",
                borderRadius: 6,
                padding: 12,
                opacity: task.completed ? 0.65 : 1,
              }}
            >
              <h3 style={{ margin: "0 0 4px", textDecoration: task.completed ? "line-through" : "none" }}>
                {task.title}
              </h3>
              <p style={{ margin: "0 0 12px" }}>{task.description}</p>
              <div style={{ display: "flex", gap: 8 }}>
                {!task.completed && (
                  <button onClick={() => handleComplete(task.id)} style={{ cursor: "pointer" }}>
                    Mark Complete
                  </button>
                )}
                <button onClick={() => handleDelete(task.id)} style={{ cursor: "pointer" }}>
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}