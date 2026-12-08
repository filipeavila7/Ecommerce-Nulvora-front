import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useLogin } from "../features/auth/hooks/UseAuth";
import { getApiErrorMessage } from "../lib/apiError";
import AuthLayout from "../features/auth/layout/AuthLayout";
import PasswordInput from "../features/auth/components/PasswordInput";
import SocialLogin from "../features/auth/components/SocialLogin";

// login de clientes
function LoginPage() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { mutate, isPending } = useLogin();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        mutate(
            { email: email.trim(), password,  loginType: "CLIENT_TYPE" },
            {
                onSuccess: () => {
                    showToast("success", "Login realizado com sucesso!");
                    navigate("/");
                },
                onError: (error) => {
                    showToast("error", getApiErrorMessage(error));
                }
            }
        );
    }

    return (
        <AuthLayout
            title="Entrar"
            subtitle="Acesse sua conta para continuar explorando."
            footer={
                <>
                    Não tem conta? <Link to="/register">Cadastre-se</Link>
                </>
            }
        >
            <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth-field">
                    <label htmlFor="login-email" className="auth-field__label">
                        E-mail
                    </label>
                    <div className="auth-field__control">
                        <input
                            id="login-email"
                            className="auth-field__input"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoComplete="email"
                            placeholder="voce@email.com"
                            required
                        />
                    </div>
                </div>

                <PasswordInput
                    id="login-password"
                    label="Senha"
                    value={password}
                    onChange={setPassword}
                    autoComplete="current-password"
                />

                <button type="submit" className="auth__submit" disabled={isPending}>
                    {isPending ? "Entrando..." : "Entrar"}
                </button>
            </form>

            <SocialLogin />
        </AuthLayout>
    );
}

export default LoginPage;