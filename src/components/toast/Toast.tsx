
import { useEffect } from "react";
import "./toast.css";

export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastMessage {
    id: number;
    type: ToastType;
    message: string;
}

interface ToastProps {
    toast: ToastMessage;
    onClose: (id: number) => void;
}

const toastIcons: Record<ToastType, string> = {
    success: "✓",
    error: "!",
    warning: "⚠",
    info: "i"
};

function Toast({ toast, onClose }: ToastProps) {
    useEffect(() => {
        const timeout = setTimeout(() => {
            onClose(toast.id);
        }, 4000);

        return () => clearTimeout(timeout);
    }, [toast.id, onClose]);

    return (
        <div
            className={`toast toast--${toast.type}`}
            role={toast.type === "error" ? "alert" : "status"}
        >
            <span className="toast__icon" aria-hidden="true">
                {toastIcons[toast.type]}
            </span>

            <p className="toast__message">
                {toast.message}
            </p>

            <button
                type="button"
                className="toast__close"
                onClick={() => onClose(toast.id)}
                aria-label="Fechar notificação"
            >
                ×
            </button>
        </div>
    );
}

export default Toast;
