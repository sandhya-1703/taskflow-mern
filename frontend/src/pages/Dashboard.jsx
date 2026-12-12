
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Dashboard = () => {
    const { user, logout } = useAuth();

    // Task states
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priority, setPriority] = useState("medium");
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [priorityFilter, setPriorityFilter] = useState("all");
    const [editingTaskId, setEditingTaskId] = useState(null);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");
    const [editPriority, setEditPriority] = useState("medium");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Dashboard statistics
    const totalTasks = tasks.length;

    const pendingTasks = tasks.filter(
        (task) => task.status === "pending"
    ).length;

    const inProgressTasks = tasks.filter(
        (task) => task.status === "in-progress"
    ).length;

    const completedTasks = tasks.filter(
        (task) => task.status === "completed"
    ).length;

    // Search tasks by title or description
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

    // Fetch tasks from backend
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

    // Create task
    const handleCreateTask = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await api.post("/tasks", {
                title,
                description,
                priority
            });

            setTitle("");
            setDescription("");
            setPriority("medium");

            await fetchTasks();
        } catch (err) {
            setError(
                err.response?.data?.message || "Unable to create task"
            );
        }
    };
    // Start editing a task
const handleEdit = (task) => {
    setEditingTaskId(task._id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditPriority(task.priority);
};

// Save edited task
const handleSaveEdit = async (id) => {
    setError("");

    try {
        await api.put(`/tasks/${id}`, {
            title: editTitle,
            description: editDescription,
            priority: editPriority
        });

        setEditingTaskId(null);
        setEditTitle("");
        setEditDescription("");
        setEditPriority("medium");

        await fetchTasks();
    } catch (err) {
        setError(
            err.response?.data?.message || "Unable to update task"
        );
    }
};

// Cancel editing
const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditTitle("");
    setEditDescription("");
    setEditPriority("medium");
};

    // Update task status
    const handleStatusChange = async (id, status) => {
        setError("");

        try {
            await api.put(`/tasks/${id}`, { status });
            await fetchTasks();
        } catch (err) {
            setError("Unable to update task status");
        }
    };

    // Delete task
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        setError("");

        try {
            await api.delete(`/tasks/${id}`);
            await fetchTasks();
        } catch (err) {
            setError("Unable to delete task");
        }
    };

    return (
        <div className="dashboard">

            {/* Header */}
            <header className="dashboard-header">
                <div>
                    <h1>TaskFlow</h1>
                    <p>Smart Task & Project Management</p>
                </div>

                <div>
                    <span>Welcome, {user?.name}</span>
                    <button onClick={logout}>Logout</button>
                </div>
            </header>

            <main className="dashboard-content">

                {/* Dashboard Statistics */}
                <div className="dashboard-stats">

                    <div className="stat-card">
                        <h3>Total Tasks</h3>
                        <p>{totalTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Pending</h3>
                        <p>{pendingTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>In Progress</h3>
                        <p>{inProgressTasks}</p>
                    </div>

                    <div className="stat-card">
                        <h3>Completed</h3>
                        <p>{completedTasks}</p>
                    </div>

                </div>

                <h2>My Tasks</h2>

                {/* Create Task Form */}
                <form className="task-form" onSubmit={handleCreateTask}>

                    <h3>Create a New Task</h3>

                    <input
                        type="text"
                        placeholder="Task title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        maxLength={100}
                        required
                    />

                    <textarea
                        placeholder="Task description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={500}
                    />

                    <select
                        value={priority}
                        onChange={(e) => setPriority(e.target.value)}
                    >
                        <option value="low">Low Priority</option>
                        <option value="medium">Medium Priority</option>
                        <option value="high">High Priority</option>
                    </select>

                    <button type="submit">Add Task</button>

                </form>

                {/* Error Message */}
                {error && (
                    <p className="error-message">{error}</p>
                )}

                {/* Task List */}
                <section className="task-list">

                    <h3>Your Tasks ({filteredTasks.length})</h3>

                    {/* Search Box */}
                    <input
                        type="text"
                        className="task-search"
                        placeholder="Search tasks by title or description..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <div className="task-filters">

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

</div>
                    {loading ? (
                        <p>Loading tasks...</p>
                    ) : filteredTasks.length === 0 ? (

                        <p>
                            {search
                                ? "No matching tasks found."
                                : "No tasks yet. Create your first task!"}
                        </p>

                    ) : (

                        filteredTasks.map((task) => (

                            <article
                                className="task-card"
                                key={task._id}
                            >

                                <div className="task-details">
    {editingTaskId === task._id ? (
        <div className="edit-form">
            <input
                type="text"
                value={editTitle}
                onChange={(e) => setEditTitle(e.target.value)}
                placeholder="Task title"
                maxLength={100}
                required
            />

            <textarea
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Task description"
                maxLength={500}
            />

            <select
                value={editPriority}
                onChange={(e) => setEditPriority(e.target.value)}
            >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
            </select>

            <button
                type="button"
                onClick={() => handleSaveEdit(task._id)}
                disabled={!editTitle.trim()}
            >
                Save
            </button>

            <button
                type="button"
                onClick={handleCancelEdit}
            >
                Cancel
            </button>
        </div>
    ) : (
        <>
            <h4>{task.title}</h4>
            <p>{task.description}</p>
            <p className={`priority-badge priority-${task.priority}`}>
                Priority: {task.priority.toUpperCase()}
            </p>
        </>
    )}
</div>

                                {/* Task Actions */}
                                <div className="task-actions">
                                    <button type="button" onClick={() => handleEdit(task)}>
                                         Edit
                                         </button>

                                    <select
                                        value={task.status}
                                        onChange={(e) =>
                                            handleStatusChange(
                                                task._id,
                                                e.target.value
                                            )
                                        }
                                    >
                                        <option value="pending">
                                            Pending
                                        </option>

                                        <option value="in-progress">
                                            In Progress
                                        </option>

                                        <option value="completed">
                                            Completed
                                        </option>
                                    </select>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            handleDelete(task._id)
                                        }
                                    >
                                        Delete
                                    </button>

                                </div>

                            </article>

                        ))

                    )}

                </section>

            </main>
        </div>
    );
};

export default Dashboard;
