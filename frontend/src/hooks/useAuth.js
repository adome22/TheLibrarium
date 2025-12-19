import { useState, useEffect, useCallback, useMemo } from 'react'

export const useAuth = () => {
    const [token, setTokenState] = useState(() => localStorage.getItem('token'));
    const [user, setUserState] = useState(() => {
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : null;
    });

    // Update localStorage when state change
    const setToken = useCallback((newToken) => {
        if (newToken) {
            localStorage.setItem('token', newToken);
            setTokenState(newToken);
        } else {
            localStorage.removeItem('token');
            setTokenState(null);
        }
    }, []);
    
    const setUser = useCallback((userData) => {
        if (userData) {
            localStorage.setItem('user', JSON.stringify(userData));
            setUserState(userData);
        } else {
            localStorage.removeItem('user');
            setUserState(null);
        }
    }, []);

    const login = useCallback((token, userData) => {
        setToken(token);
        setUser(userData);
    }, [setToken, setUser]);

    const logout = useCallback(() => {
        setToken(null);
        setUser(null);

        setTimeout(() => {
            window.location.href = "/";
        }, 0);
    }, [setToken, setUser]);

    const isLoggedIn = useCallback(() => {
        return !!token;
    }, [token]);

    useEffect(() => {
        const handleStorageChange = (e) => {
            if (e.key === 'token') {
                setTokenState(localStorage.getItem('token'));
            } else if (e.key === 'user') {
                const userData = localStorage.getItem('user');
                setUserState(userData ? JSON.parse(userData) : null);
            }
        };

        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    return useMemo(() => ({
        token,
        user,
        login,
        logout,
        isLoggedIn,
        setToken,
        setUser,
    }), [token, user, login, logout, isLoggedIn, setToken, setUser]);
};