import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';

export const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const username = localStorage.getItem('username');
        if (token && username) {
            setUser({ username });
        }
        setLoading(false);
    }, []);

    const login = async(username, password) => {
        try {
            const response = await authService.login(username, password);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                localStorage.setItem('username', username);
                setUser({ username });
                navigate('/dashboard');
            }
        } catch (error) {
            throw new Error('Login failed');
        }
    };

    const register = async(username, password) => {
        try {
            await authService.register(username, password);
            await login(username, password);
        } catch (error) {
            throw new Error('Registration failed');
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        setUser(null);
        navigate('/login');
    };

    return {
        user,
        loading,
        login,
        register,
        logout,
        isAuthenticated: !!user,
    };
};