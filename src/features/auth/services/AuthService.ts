import { api } from "../../../lib/axios";


export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    name: string;
    email: string;
    password: string;
}

export interface TokenResponse {
    accessToken: string;
    refreshToken: string;
    tokenType: string;
}

export async function login(payload: LoginRequest): Promise<TokenResponse> {
    const { data } = await api.post<TokenResponse>("/api/auth/login", payload);
    return data;
}

export async function register(payload: RegisterRequest): Promise<TokenResponse> {
    const { data } = await api.post<TokenResponse>("/api/auth/register", payload);
    return data;
}