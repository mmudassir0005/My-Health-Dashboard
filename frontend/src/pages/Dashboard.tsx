import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/Dashboard.css';

export default function Dashboard() {
  const [username] = useState(localStorage.getItem('username') || '');
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    navigate('/login');
  };

  if (!username) {
    navigate('/login');
    return null;
  }

  return (
    <div className="dashboard-container">
      <nav className="navbar">
        <div className="navbar-brand">
          <h1>Health Tracker</h1>
        </div>
        <div className="navbar-menu">
          <p>Welcome, {username}!</p>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="dashboard-content">
        <div className="dashboard-grid">
          <div className="dashboard-card">
            <h2>Log Workout</h2>
            <p>Record your daily fitness activities</p>
            <Link to="/workouts/log" className="btn-primary">
              Log New Workout
            </Link>
          </div>

          <div className="dashboard-card">
            <h2>View Workouts</h2>
            <p>See your workout history and statistics</p>
            <Link to="/workouts" className="btn-primary">
              View Workouts
            </Link>
          </div>

          <div className="dashboard-card">
            <h2>Set Goals</h2>
            <p>Create and manage your fitness goals</p>
            <Link to="/goals/new" className="btn-primary">
              Set New Goal
            </Link>
          </div>

          <div className="dashboard-card">
            <h2>View Goals</h2>
            <p>Track and achieve your fitness goals</p>
            <Link to="/goals" className="btn-primary">
              View Goals
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
