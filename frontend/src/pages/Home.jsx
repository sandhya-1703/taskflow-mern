
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

const Home = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await api.get("/tasks");
        setTasks(response.data.data);
      } catch (error) {
        console.error("Unable to load tasks:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, []);

  const completed = tasks.filter(
    task => task.status === "completed"
  ).length;

  const pending = tasks.filter(
    task => task.status === "pending"
  ).length;

  const inProgress = tasks.filter(
    task => task.status === "in-progress"
  ).length;

  const completionRate = tasks.length
    ? Math.round((completed / tasks.length) * 100)
    : 0;

  return (
    <div className="home-page">
      <aside className="home-sidebar">
        <h2>TaskFlow<span>✳</span></h2>

        <p className="sidebar-label">WORKSPACE</p>

        <Link to="/home" className="nav-link active">
          🏠 Home
        </Link>

        <Link to="/tasks/new" className="nav-link">
          ✚ Create Task
        </Link>

        <Link to="/tasks" className="nav-link">
          ◈ My Tasks
        </Link>

        <div className="sidebar-bottom">
          <p>Stay focused. Keep moving.</p>
          <button onClick={logout}>Logout ↗</button>
        </div>
      </aside>

      <main className="home-main">
        <header className="home-topbar">
          <span>YOUR PERSONAL WORKSPACE</span>
          <span>👋 Hello, {user?.name || "User"}</span>
        </header>

        <section className="home-hero">
          <div>
            <p className="hero-tag">✦ YOUR DAY, YOUR WAY</p>
            <h1>
              Make today
              <br />
              <span>count.</span>
            </h1>
            <p className="hero-description">
              Organize your ideas, manage your tasks,
              and turn plans into progress.
            </p>

            <div className="hero-actions">
              <Link to="/tasks/new" className="primary-link">
                + Create a task
              </Link>

              <Link to="/tasks" className="secondary-link">
                Explore tasks →
              </Link>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="hero-circle">
              <span>✳</span>
              <p>MAKE IT<br />HAPPEN</p>
            </div>
            <span className="floating-star">✦</span>
            <span className="floating-dot">●</span>
          </div>
        </section>

        <section className="home-stats">
          <article className="home-stat stat-purple">
            <p>TOTAL TASKS</p>
            <h2>{loading ? "—" : tasks.length}</h2>
            <span>Everything you've planned</span>
          </article>

          <article className="home-stat stat-lime">
            <p>COMPLETED</p>
            <h2>{loading ? "—" : completed}</h2>
            <span>Things you've accomplished</span>
          </article>

          <article className="home-stat stat-coral">
            <p>IN PROGRESS</p>
            <h2>{loading ? "—" : inProgress}</h2>
            <span>Work currently happening</span>
          </article>

          <article className="home-stat stat-cyan">
            <p>PENDING</p>
            <h2>{loading ? "—" : pending}</h2>
            <span>Waiting for your attention</span>
          </article>
        </section>

        <section className="home-bottom">
          <div className="progress-panel">
            <p className="panel-label">YOUR PROGRESS</p>
            <h2>{completionRate}% completed</h2>
            <p>Every completed task is a step forward.</p>

            <div className="progress-track">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              />
            </div>
          </div>

          <div className="quick-panel">
            <p className="panel-label">QUICK ACTION</p>
            <h2>Have something in mind?</h2>
            <Link to="/tasks/new">
              Add your next task ↗
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
