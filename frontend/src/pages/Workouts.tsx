import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { workoutService } from '../services/api';
import '../styles/Workouts.css';

interface Workout {
  date: string;
  type: string;
  duration: number;
  caloriesBurned: number;
}

export default function Workouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchWorkouts = async () => {
      try {
        const response = await workoutService.getWorkouts();
        setWorkouts(response.data);
      } catch {
        setError('Failed to load workouts');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchWorkouts();
  }, [navigate]);

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="workouts-container">
      <div className="header">
        <h2>Your Workouts</h2>
        <button onClick={() => navigate('/workouts/log')} className="btn-primary">
          Log New Workout
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {workouts.length === 0 ? (
        <div className="empty-state">
          <p>No workouts logged yet. Start by logging your first workout!</p>
          <button onClick={() => navigate('/workouts/log')} className="btn-primary">
            Log First Workout
          </button>
        </div>
      ) : (
        <div className="workouts-list">
          {workouts.map((workout, index) => (
            <div key={index} className="workout-card">
              <div className="workout-info">
                <div className="workout-type">{workout.type}</div>
                <div className="workout-details">
                  <span className="detail">📅 {new Date(workout.date).toLocaleDateString()}</span>
                  <span className="detail">⏱️ {workout.duration} minutes</span>
                  <span className="detail">🔥 {workout.caloriesBurned} calories</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <button onClick={() => navigate('/dashboard')} className="btn-secondary">
        Back to Dashboard
      </button>
    </div>
  );
}
