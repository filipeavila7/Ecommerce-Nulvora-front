import axios from "axios";
import { tokenStorage } from "./tokenStorage";

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 10000
});

// Interceptor de requisição
api.interceptors.request.use(
    (config) => {
        const token = tokenStorage.getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);