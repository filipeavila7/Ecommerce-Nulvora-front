import { api } from "../../../lib/axios";
import type { LoginRequest, RegisterRequest, TokenResponse } from "../types/AuthType";




export async function login(payload: LoginRequest): Promise<TokenResponse> {
    const { data } = await api.post<TokenResponse>("/api/auth/login", payload);
    return data;
}

export async function register(payload: RegisterRequest): Promise<TokenResponse> {
    const { data } = await api.post<TokenResponse>("/api/auth/register", payload);
    return data;
}