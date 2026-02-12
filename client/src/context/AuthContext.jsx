import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token') || null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Init auth state from local storage or validate token
        const initAuth = async () => {
            const storedToken = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');

            if (storedToken && storedUser) {
                setToken(storedToken);
                setUser(JSON.parse(storedUser));
            }
            setLoading(false);
        };

        initAuth();
    }, []);

    const login = async (credentials) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.login(credentials);
            const { token } = response;

            setToken(token);
            localStorage.setItem('token', token);

            // Backend only returns token on login, need to fetch user details
            const userProfile = await api.getProfile();
            setUser(userProfile);
            localStorage.setItem('user', JSON.stringify(userProfile));

            return userProfile;
        } catch (err) {
            setError(err.message || 'Login failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const register = async (userData) => {
        setLoading(true);
        setError(null);
        try {
            const response = await api.register(userData);

            // Backend might not return token if approval is required
            if (!response.token) {
                return response;
            }

            const { token } = response;

            setToken(token);
            localStorage.setItem('token', token);

            // Fetch user profile to get ID and other details from DB
            const userProfile = await api.getProfile();
            setUser(userProfile);
            localStorage.setItem('user', JSON.stringify(userProfile));

            return userProfile;
        } catch (err) {
            setError(err.message || 'Registration failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };

    const updateUser = async () => { // Renaming this to refreshUser might be better, but keeping for compatibility
        try {
            const userProfile = await api.getProfile();
            setUser(userProfile);
            localStorage.setItem('user', JSON.stringify(userProfile));
            return userProfile;
        } catch (err) {
            console.error("Failed to update user profile", err);
            throw err;
        }
    };

    const updateProfile = async (userData) => {
        setLoading(true);
        try {
            const updatedUser = await api.updateUser(userData);
            setUser(updatedUser);
            localStorage.setItem('user', JSON.stringify(updatedUser));
            return updatedUser;
        } catch (err) {
            setError(err.message || 'Update failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const changePassword = async (newPassword) => {
        setLoading(true);
        try {
            await api.changePassword({ newPassword });
            // After password change, update user state to reflect isFirstLogin = false
            const userProfile = await api.getProfile();
            setUser(userProfile);
            localStorage.setItem('user', JSON.stringify(userProfile));
        } catch (err) {
            setError(err.message || 'Password change failed');
            throw err;
        } finally {
            setLoading(false);
        }
    };

    const value = {
        user,
        token,
        loading,
        error,
        login,
        register,
        logout,
        updateUser,
        updateProfile,
        changePassword,
        isAuthenticated: !!token
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
