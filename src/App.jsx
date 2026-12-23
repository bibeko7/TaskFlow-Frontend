import { useEffect, useState } from "react";
import api from "./api";
import "./App.css";

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("taskflow_user")) || null;
    } catch {
      return null;
    }
  });

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("error");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("All");

  const showMessage = (text, type = "error") => {
    setMessage(text);
    setMessageType(type);
  };

  const loadTasks = async () => {
    setLoading(true);
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.tasks || []);
    } catch (error) {
      showMessage(
        error.response?.data?.message || "Unable to load tasks. Please log in again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadTasks();
    }
  }, [user]);

  const handleAuth = async (e) => {
    e.preventDefault();
    setSaving(true);
    showMessage("");

    try {
      const endpoint = isRegister ? "/auth/register" : "/auth/login";
      const payload = isRegister
        ? { name, email, password }
        : { email, password };

      const response = await api.post(endpoint, payload);

      if (response.data.token) {
        const account = response.data.user || { name, email };
        localStorage.setItem("taskflow_token", response.data.token);
        localStorage.setItem("taskflow_user", JSON.stringify(account));
        setUser(account);
        showMessage(response.data.message || "Welcome to TaskFlow!", "success");
      } else {
        showMessage(response.data.message || "Registration successful. Please sign in.", "success");
        setIsRegister(false);
      }
    } catch (error) {
      showMessage(error.response?.data?.message || "Authentication failed.");
    } finally {
      setSaving(false);
    }
  };

  const resetTaskForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setDueDate("");
    setEditingId(null);
  };

  const saveTask = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      showMessage("Please enter a task title.");
      return;
    }

    setSaving(true);
    showMessage("");

    const taskData = {
      title: title.trim(),
      description: description.trim(),
      priority,
      dueDate: dueDate || null,
    };

    try {
      if (editingId) {
        await api.put(`/tasks/${editingId}`, taskData);
        showMessage("Task updated successfully!", "success");
      } else {
        await api.post("/tasks", taskData);
        showMessage("Task created successfully!", "success");
      }

      resetTaskForm();
      await loadTasks();
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to save task.");
    } finally {
      setSaving(false);
    }
  };

  const startEditing = (task) => {
    setEditingId(task._id);
    setTitle(task.title || "");
    setDescription(task.description || "");
    setPriority(task.priority || "Medium");
    setDueDate(task.dueDate ? task.dueDate.substring(0, 10) : "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const changeStatus = async (task, status) => {
    try {
      await api.put(`/tasks/${task._id}`, { status });
      showMessage("Task status updated!", "success");
      await loadTasks();
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to update status.");
    }
  };

  const deleteTask = async (taskId) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await api.delete(`/tasks/${taskId}`);
      setTasks((current) => current.filter((task) => task._id !== taskId));
      showMessage("Task deleted successfully!", "success");
    } catch (error) {
      showMessage(error.response?.data?.message || "Unable to delete task.");
    }
  };

  const logout = () => {
    localStorage.removeItem("taskflow_token");
    localStorage.removeItem("taskflow_user");
    setUser(null);
    setTasks([]);
    resetTaskForm();
    showMessage("");
  };

  const completedCount = tasks.filter((task) => task.status === "Completed").length;
  const pendingCount = tasks.filter((task) => task.status === "Pending").length;
  const progressCount = tasks.filter((task) => task.status === "In Progress").length;

  const filteredTasks = filter === "All"
    ? tasks
    : tasks.filter((task) => task.status === filter);

  if (!user) {
    return (
      <main className="page">
        <section className="auth-card">
          <div className="brand">
            <div className="logo">✓</div>
            <h1>TaskFlow</h1>
            <p>Organize your work. Achieve more.</p>
          </div>

          <div className="form-heading">
            <h2>{isRegister ? "Create your account" : "Welcome back"}</h2>
            <p>{isRegister ? "Sign up to start managing your tasks." : "Sign in to continue to your workspace."}</p>
          </div>

          <form onSubmit={handleAuth}>
            {isRegister && (
              <label>
                Full name
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" required />
              </label>
            )}

            <label>
              Email address
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required />
            </label>

            <label>
              Password
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" minLength={6} required />
            </label>

            {message && <p className={`message ${messageType}`}>{message}</p>}

            <button className="submit-button" type="submit" disabled={saving}>
              {saving ? "Please wait..." : isRegister ? "Create account" : "Sign in"}
            </button>
          </form>

          <p className="switch-text">
            {isRegister ? "Already have an account?" : "Don't have an account?"}
            <button className="switch-button" onClick={() => { setIsRegister(!isRegister); showMessage(""); }}>
              {isRegister ? "Sign in" : "Create account"}
            </button>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <div className="header-brand">
          <div className="logo small-logo">✓</div>
          <div>
            <h1>TaskFlow</h1>
            <p>Your personal workspace</p>
          </div>
        </div>

        <div className="header-user">
          <div className="user-avatar">{(user.name || user.email || "U").charAt(0).toUpperCase()}</div>
          <span>{user.name || user.email}</span>
          <button className="logout-button" onClick={logout}>Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <section className="dashboard-intro">
          <div>
            <p className="eyebrow">YOUR WORKSPACE</p>
            <h2>Good to see you, {(user.name || "there").split(" ")[0]}!</h2>
            <p>Stay organized and make progress on your goals.</p>
          </div>
          <div className="today-label">{new Date().toLocaleDateString()}</div>
        </section>

        {message && (
          <div className={`dashboard-message ${messageType}`} role="status">
            {message}
          </div>
        )}

        <section className="stats-grid">
          <div className="stat-card">
            <span className="stat-icon purple">▤</span>
            <p>Total tasks</p>
            <h3>{tasks.length}</h3>
          </div>
          <div className="stat-card">
            <span className="stat-icon orange">◷</span>
            <p>Pending</p>
            <h3>{pendingCount}</h3>
          </div>
          <div className="stat-card">
            <span className="stat-icon blue">↻</span>
            <p>In progress</p>
            <h3>{progressCount}</h3>
          </div>
          <div className="stat-card">
            <span className="stat-icon green">✓</span>
            <p>Completed</p>
            <h3>{completedCount}</h3>
          </div>
        </section>

        <section className="task-form-card">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{editingId ? "UPDATE TASK" : "GET STARTED"}</p>
              <h3>{editingId ? "Edit your task" : "Create a new task"}</h3>
            </div>
            {editingId && <button className="cancel-button" onClick={resetTaskForm}>Cancel edit</button>}
          </div>

          <form className="task-form" onSubmit={saveTask}>
            <label className="full-field">
              Task title
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Complete project documentation" required />
            </label>

            <label className="full-field">
              Description
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add some details about this task..." rows="3" />
            </label>

            <label>
              Priority
              <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </label>

            <label>
              Due date
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
            </label>

            <div className="form-actions full-field">
              <button className="submit-button task-submit" type="submit" disabled={saving}>
                {saving ? "Saving..." : editingId ? "Save changes" : "+ Add task"}
              </button>
            </div>
          </form>
        </section>

        <section className="tasks-section">
          <div className="tasks-heading">
            <div>
              <p className="eyebrow">YOUR WORK</p>
              <h3>My tasks <span className="task-count">{tasks.length}</span></h3>
            </div>
            <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All</option>
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>
          </div>

          {loading ? (
            <div className="empty-state">Loading your tasks...</div>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">✓</div>
              <h4>{filter === "All" ? "No tasks yet" : `No ${filter.toLowerCase()} tasks`}</h4>
              <p>{filter === "All" ? "Create your first task using the form above." : "Try another filter or update a task's status."}</p>
            </div>
          ) : (
            <div className="task-list">
              {filteredTasks.map((task) => (
                <article className="task-card" key={task._id}>
                  <div className="task-main">
                    <div className="task-title-row">
                      <h4>{task.title}</h4>
                      <span className={`priority-badge ${task.priority?.toLowerCase() || "medium"}`}>
                        {task.priority || "Medium"}
                      </span>
                    </div>
                    {task.description && <p className="task-description">{task.description}</p>}
                    <div className="task-meta">
                      <span className={`status-badge ${task.status?.toLowerCase().replace(" ", "-") || "pending"}`}>
                        {task.status || "Pending"}
                      </span>
                      {task.dueDate && <span>Due: {new Date(task.dueDate).toLocaleDateString()}</span>}
                    </div>
                  </div>

                  <div className="task-actions">
                    <select
                      aria-label="Change task status"
                      value={task.status || "Pending"}
                      onChange={(e) => changeStatus(task, e.target.value)}
                    >
                      <option>Pending</option>
                      <option>In Progress</option>
                      <option>Completed</option>
                    </select>
                    <button className="edit-button" onClick={() => startEditing(task)}>Edit</button>
                    <button className="delete-button" onClick={() => deleteTask(task._id)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <footer className="dashboard-footer">TaskFlow · Keep moving forward.</footer>
      </div>
    </main>
  );
}

export default App;
