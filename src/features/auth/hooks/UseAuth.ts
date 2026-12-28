import { useMutation } from "@tanstack/react-query";
import { tokenStorage } from "../../../lib/tokenStorage";
import { login, register } from "../services/AuthService";


export function useLogin() {
    return useMutation({
        mutationFn: login,
        onSuccess: (data) =>
            tokenStorage.setTokens(data.accessToken, data.refreshToken)
    });
}

export function useRegister() {
    return useMutation({
        mutationFn: register,
        onSuccess: (data) =>
            tokenStorage.setTokens(data.accessToken, data.refreshToken)
    });
}
