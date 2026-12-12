
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState("medium");

  const fetchTasks = async () => {
    try {
      const response = await api.get("/tasks");
      setTasks(response.data.data);
      setError("");
    } catch (err) {
      setError("Unable to load tasks. Please log in again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      task.title.toLowerCase().includes(searchText) ||
      (task.description || "").toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const startEditing = (task) => {
    setEditingId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditPriority(task.priority);
  };

  const saveEdit = async (id) => {
    if (!editTitle.trim()) {
      setError("Task title cannot be empty.");
      return;
    }

    try {
      await api.put(`/tasks/${id}`, {
        title: editTitle.trim(),
        description: editDescription,
        priority: editPriority
      });

      setEditingId(null);
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task.");
    }
  };

  const changeStatus = async (id, status) => {
    try {
      await api.put(`/tasks/${id}`, { status });
      await fetchTasks();
    } catch (err) {
      setError("Unable to update task status.");
    }
  };

  const deleteTask = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) {
      return;
    }

    try {
      await api.delete(`/tasks/${id}`);
      await fetchTasks();
    } catch (err) {
      setError("Unable to delete task.");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle("");
    setEditDescription("");
    setEditPriority("medium");
  };

  const completedCount = tasks.filter(
    task => task.status === "completed"
  ).length;

  return (
    <div className="tasks-page">
      <aside className="tasks-sidebar">
        <h2>TaskFlow<span>✳</span></h2>
        <p>YOUR SPACE</p>

        <Link to="/home">🏠 Home</Link>
        <Link to="/tasks/new">✚ Create Task</Link>
        <Link to="/tasks" className="selected">◈ My Tasks</Link>

        <div className="tasks-sidebar-bottom">
          <span>KEEP GOING ✦</span>
          <p>Progress over perfection.</p>
        </div>
      </aside>

      <main className="tasks-main">
        <header className="tasks-header">
          <div>
            <span>YOUR WORKSPACE / TASKS</span>
            <h1>All the things<br />you're making happen.</h1>
          </div>

          <Link to="/tasks/new" className="new-task-button">
            + New Task
          </Link>
        </header>

        <section className="tasks-overview">
          <div>
            <span>TOTAL TASKS</span>
            <h2>{tasks.length}</h2>
          </div>

          <div>
            <span>COMPLETED</span>
            <h2>{completedCount}</h2>
          </div>

          <div>
            <span>LEFT TO DO</span>
            <h2>{tasks.length - completedCount}</h2>
          </div>
        </section>

        <section className="tasks-toolbar">
          <input
            type="text"
            placeholder="Search your tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>
        </section>

        {error && <p className="error-message">{error}</p>}

        <section className="tasks-grid">
          {loading ? (
            <p>Loading your tasks...</p>
          ) : filteredTasks.length === 0 ? (
            <div className="empty-tasks">
              <span>✳</span>
              <h2>No tasks found!</h2>
              <p>
                {tasks.length === 0
                  ? "Start by creating your first task."
                  : "Try changing your search or filters."}
              </p>
              {tasks.length === 0 && (
                <Link to="/tasks/new">Create your first task →</Link>
              )}
            </div>
          ) : (
            filteredTasks.map((task, index) => (
              <article
                className={`task-tile tile-${index % 4}`}
                key={task._id}
              >
                <div className="task-tile-top">
                  <span className={`priority-badge priority-${task.priority}`}>
                    {task.priority} priority
                  </span>

                  <button
                    type="button"
                    className="delete-task"
                    onClick={() => deleteTask(task._id)}
                    aria-label={`Delete ${task.title}`}
                  >
                    ×
                  </button>
                </div>

                {editingId === task._id ? (
                  <div className="task-edit-fields">
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      maxLength={100}
                      placeholder="Task title"
                    />

                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      maxLength={500}
                      placeholder="Description"
                    />

                    <select
                      value={editPriority}
                      onChange={(e) => setEditPriority(e.target.value)}
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                    </select>

                    <button type="button" onClick={() => saveEdit(task._id)}>
                      Save changes
                    </button>

                    <button type="button" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <>
                    <h2>{task.title}</h2>
                    <p className="task-tile-description">
                      {task.description || "No description added."}
                    </p>

                    {task.dueDate && (
                      <p className="task-due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}

                    <button
                      type="button"
                      className="edit-task-button"
                      onClick={() => startEditing(task)}
                    >
                      Edit task ✎
                    </button>
                  </>
                )}

                <div className="task-tile-footer">
                  <label htmlFor={`status-${task._id}`}>STATUS</label>
                  <select
                    id={`status-${task._id}`}
                    value={task.status}
                    onChange={(e) =>
                      changeStatus(task._id, e.target.value)
                    }
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </div>
              </article>
            ))
          )}
        </section>
      </main>
    </div>
  );
};

export default MyTasks;
