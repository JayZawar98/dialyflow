import axios from 'axios';
import CONFIG from '../config';

const api = axios.create({
    baseURL: CONFIG.BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add interceptor for JWT token
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;
