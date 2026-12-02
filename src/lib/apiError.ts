
import axios from "axios";

export interface ApiError {
    status: number;
    code: string;
    message: string;
}

export interface ValidationApiError {
    status: number;
    code: "VALIDATION_ERROR";
    errors: Record<string, string>;
}

export type ApiErrorResponse = ApiError | ValidationApiError;

export function getApiErrorMessage(error: unknown): string {
    if (axios.isAxiosError<ApiErrorResponse>(error)) {
        const data = error.response?.data;

        if (data && "message" in data && data.message) {
            return data.message;
        }

        if (data && "errors" in data) {
            return Object.values(data.errors)[0] ??
                "Verifique os campos informados.";
        }

        if (error.response) {
            return `Erro ${error.response.status}: ${error.response.statusText || "Falha na requisição."}`;
        }

        return "Não foi possível conectar ao servidor.";
    }

    return "Ocorreu um erro inesperado.";
}
