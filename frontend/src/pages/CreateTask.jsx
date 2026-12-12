
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

const CreateTask = () => {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [dueDate, setDueDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/tasks", {
        title,
        description,
        priority,
        dueDate: dueDate || null
      });

      navigate("/tasks");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to create task."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <aside className="create-sidebar">
        <h2>TaskFlow<span>✳</span></h2>
        <p>BUILD YOUR MOMENTUM</p>

        <Link to="/home">🏠 Home</Link>
        <Link to="/tasks/new" className="selected">✚ Create Task</Link>
        <Link to="/tasks">◈ My Tasks</Link>

        <div className="create-sidebar-note">
          <span>✦</span>
          <h3>Small steps.</h3>
          <h3>Big progress.</h3>
          <p>Every task starts with an idea.</p>
        </div>
      </aside>

      <main className="create-main">
        <header className="create-header">
          <Link to="/home">← Back to Home</Link>
          <span>NEW TASK / WORKSPACE</span>
        </header>

        <section className="create-intro">
          <span>✳ LET'S GET THINGS DONE</span>
          <h1>Something new<br />starts here.</h1>
          <p>Give your next idea a name and make it happen.</p>
        </section>

        <form className="create-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>01 / TASK DETAILS</span>
            <h2>What are we working on?</h2>
          </div>

          <label htmlFor="task-title">Task title *</label>
          <input
            id="task-title"
            type="text"
            placeholder="e.g. Design my portfolio website"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={100}
            required
          />

          <label htmlFor="task-description">Description</label>
          <textarea
            id="task-description"
            placeholder="Add some details about this task..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={500}
            rows={4}
          />

          <div className="form-row">
            <div>
              <label htmlFor="task-priority">Priority</label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div>
              <label htmlFor="task-date">Due date</label>
              <input
                id="task-date"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="error-message">{error}</p>}

          <div className="create-form-actions">
            <Link to="/home">Cancel</Link>
            <button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create Task ✦"}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default CreateTask;
