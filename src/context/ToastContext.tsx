
import {
    createContext,
    useCallback,
    useContext,
    useState
} from "react";
import type { ToastMessage, ToastType } from "../components/toast/Toast";
import Toast from "../components/toast/Toast";

interface ToastContextData {
    showToast: (type: ToastType, message: string) => void;
}

const ToastContext = createContext<ToastContextData | null>(null);

let nextToastId = 0;

interface ToastProviderProps {
    children: React.ReactNode;
}

export function ToastProvider({ children }: ToastProviderProps) {
    const [toasts, setToasts] = useState<ToastMessage[]>([]);

    const showToast = useCallback((type: ToastType, message: string) => {
        const newToast: ToastMessage = {
            id: ++nextToastId,
            type,
            message
        };

        setToasts((current) => [...current, newToast]);
    }, []);

    const removeToast = useCallback((id: number) => {
        setToasts((current) =>
            current.filter((toast) => toast.id !== id)
        );
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}

            <div className="toast-container">
                {toasts.map((toast) => (
                    <Toast
                        key={toast.id}
                        toast={toast}
                        onClose={removeToast}
                    />
                ))}
            </div>
        </ToastContext.Provider>
    );
}

export function useToast() {
    const context = useContext(ToastContext);

    if (!context) {
        throw new Error(
            "useToast deve ser utilizado dentro de um ToastProvider"
        );
    }

    return context;
}
