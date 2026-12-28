import axios, {
    type InternalAxiosRequestConfig
} from "axios";

import { tokenStorage } from "./tokenStorage";

type TokenResponse = {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
};

type RetryConfig = InternalAxiosRequestConfig & {
    _retry?: boolean;
};

export const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 10000
});

// Instância separada para não passar pelos interceptors da api principal.
const refreshApi = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    headers: {
        "Content-Type": "application/json"
    },
    timeout: 10000
});

// Evita várias renovações simultâneas.
let refreshPromise: Promise<string> | null = null;

// Interceptor de requisição
api.interceptors.request.use(
    (config) => {
        const token = tokenStorage.getToken();

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

// Interceptor de resposta
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as RetryConfig | undefined;

        if (
            error.response?.status !== 401 ||
            !originalRequest ||
            originalRequest._retry
        ) {
            return Promise.reject(error);
        }

        const refreshToken = tokenStorage.getRefreshToken();

        if (!refreshToken) {
            tokenStorage.clear();
            return Promise.reject(error);
        }

        originalRequest._retry = true;

        try {
            if (!refreshPromise) {
                refreshPromise = refreshApi
                    .post<TokenResponse>("/api/auth/refresh", {
                        refreshToken
                    })
                    .then(({ data }) => {
                        tokenStorage.setTokens(
                            data.accessToken,
                            data.refreshToken
                        );

                        return data.accessToken;
                    })
                    .finally(() => {
                        refreshPromise = null;
                    });
            }

            const newAccessToken = await refreshPromise;

            originalRequest.headers.Authorization =
                `Bearer ${newAccessToken}`;

            return api(originalRequest);

        } catch (refreshError) {
            tokenStorage.clear();
            return Promise.reject(refreshError);
        }
    }
);
