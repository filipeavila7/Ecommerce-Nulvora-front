import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

type PasswordInputProps = {
    id: string;
    label: string;
    value: string;
    onChange: (value: string) => void;
    autoComplete: "current-password" | "new-password";
    placeholder?: string;
    minLength?: number;
};

function PasswordInput({
    id,
    label,
    value,
    onChange,
    autoComplete,
    placeholder = "••••••••",
    minLength
}: PasswordInputProps) {
    const [visible, setVisible] = useState(false);

    return (
        <div className="auth-field">
            <label htmlFor={id} className="auth-field__label">
                {label}
            </label>

            <div className="auth-field__control">
                <input
                    id={id}
                    className="auth-field__input auth-field__input--password"
                    type={visible ? "text" : "password"}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    autoComplete={autoComplete}
                    placeholder={placeholder}
                    minLength={minLength}
                    required
                />

                <button
                    type="button"
                    className="auth-field__toggle"
                    onClick={() => setVisible((v) => !v)}
                    aria-label={visible ? "Ocultar senha" : "Mostrar senha"}
                >
                    {visible ? <FiEyeOff size={18} /> : <FiEye size={18} />}
                </button>
            </div>
        </div>
    );
}

export default PasswordInput;