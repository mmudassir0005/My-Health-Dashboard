import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { workoutService } from '../services/api';
import '../styles/Form.css';

export default function LogWorkout() {
  const [type, setType] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const workoutTypes = [
    'Running',
    'Cycling',
    'Swimming',
    'Gym',
    'Yoga',
    'Walking',
    'Hiking',
    'Sports',
    'Other',
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!type || !duration || !calories) {
      setError('All fields are required');
      return;
    }

    const durationNum = parseInt(duration);
    const caloriesNum = parseInt(calories);

    if (durationNum <= 0 || caloriesNum <= 0) {
      setError('Duration and calories must be positive numbers');
      return;
    }

    setLoading(true);

    try {
      await workoutService.logWorkout(type, durationNum, caloriesNum);
      navigate('/workouts');
    } catch {
      setError('Failed to log workout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Log a Workout</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Workout Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              disabled={loading}
              required
            >
              <option value="">Select a workout type</option>
              {workoutTypes.map((wType) => (
                <option key={wType} value={wType}>
                  {wType}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Duration (minutes)</label>
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              min="1"
              placeholder="30"
              disabled={loading}
              required
            />
          </div>

          <div className="form-group">
            <label>Calories Burned</label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              min="1"
              placeholder="200"
              disabled={loading}
              required
            />
          </div>

          <div className="button-group">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Logging...' : 'Log Workout'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/workouts')}
              className="btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
