import axios from 'axios';

const API_URL =
    import.meta.env.VITE_API_URL || 'http://localhost:8888/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add JWT token to requests
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const authService = {
    register: (username, password) =>
        api.post('/auth/register', { username, password }),
    login: (username, password) =>
        api.post('/auth/login', { username, password }),
    validate: () => api.get('/auth/validate'),
};

export const workoutService = {
    logWorkout: (type, duration, calories) =>
        api.post('/workouts/log', { type, duration, calories }),
    getWorkouts: () => api.get('/workouts'),
};

export const goalService = {
    setGoal: (description) =>
        api.post('/goals', { description }),
    getGoals: () => api.get('/goals'),
    markGoalAchieved: (goalIndex) =>
        api.put(`/goals/${goalIndex}/achieve`),
};

export default api;