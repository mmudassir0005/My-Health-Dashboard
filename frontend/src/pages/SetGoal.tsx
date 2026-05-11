import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { goalService } from '../services/api';
import '../styles/Form.css';

export default function SetGoal() {
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!description.trim()) {
      setError('Goal description is required');
      return;
    }

    setLoading(true);

    try {
      await goalService.setGoal(description);
      navigate('/goals');
    } catch {
      setError('Failed to set goal');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <div className="form-box">
        <h2>Set a New Goal</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Goal Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="E.g., Run 5K in under 30 minutes, Lose 10 pounds, Complete 30 workouts..."
              rows={4}
              disabled={loading}
              required
            />
          </div>

          <div className="button-group">
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Setting...' : 'Set Goal'}
            </button>
            <button
              type="button"
              onClick={() => navigate('/goals')}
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
