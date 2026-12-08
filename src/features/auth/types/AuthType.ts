export interface LoginRequest {
    email: string;
    password: string;
    loginType: "CLIENT_TYPE" | "ADMIN_TYPE" | "SUPER_ADMIN_TYPE";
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