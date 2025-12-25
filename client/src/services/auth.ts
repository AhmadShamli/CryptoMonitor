import api from '../api/axios';

export interface AuthResponse {
    token: string;
    message: string;
}

export const login = async (username: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/login', { username, password });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const register = async (username: string, password: string) => {
    const response = await api.post<AuthResponse>('/auth/register', { username, password });
    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }
    return response.data;
};

export const logout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
};

export const isAuthenticated = () => {
    return !!localStorage.getItem('token');
};
