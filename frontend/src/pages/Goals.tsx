import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { goalService } from '../services/api';
import '../styles/Goals.css';

interface Goal {
  description: string;
  achieved: boolean;
}

export default function Goals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        const response = await goalService.getGoals();
        setGoals(response.data);
      } catch {
        setError('Failed to load goals');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, [navigate]);

  const handleMarkAchieved = async (index: number) => {
    try {
      await goalService.markGoalAchieved(index);
      const updatedGoals = [...goals];
      updatedGoals[index].achieved = true;
      setGoals(updatedGoals);
    } catch {
      setError('Failed to update goal');
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="goals-container">
      <div className="header">
        <h2>Your Goals</h2>
        <button onClick={() => navigate('/goals/new')} className="btn-primary">
          Set New Goal
        </button>
      </div>

      {error && <div className="error-message">{error}</div>}

      {goals.length === 0 ? (
        <div className="empty-state">
          <p>No goals set yet. Create your first goal to get started!</p>
          <button onClick={() => navigate('/goals/new')} className="btn-primary">
            Set First Goal
          </button>
        </div>
      ) : (
        <div className="goals-list">
          {goals.map((goal, index) => (
            <div
              key={index}
              className={`goal-card ${goal.achieved ? 'achieved' : ''}`}
            >
              <div className="goal-content">
                <div className="goal-indicator">
                  {goal.achieved ? '✓' : '○'}
                </div>
                <div className="goal-description">
                  {goal.description}
                  {goal.achieved && <span className="achieved-badge"> [Achieved]</span>}
                </div>
              </div>
              {!goal.achieved && (
                <button
                  onClick={() => handleMarkAchieved(index)}
                  className="btn-achieve"
                >
                  Mark as Achieved
                </button>
              )}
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
