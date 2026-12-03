import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { useRegister } from "../features/auth/hooks/UseAuth";
import { getApiErrorMessage } from "../lib/apiError";
import AuthLayout from "../features/auth/layout/AuthLayout";
import PasswordInput from "../features/auth/components/PasswordInput";
import SocialLogin from "../features/auth/components/SocialLogin";


const MIN_PASSWORD_LENGTH = 8; // ajuste conforme a validação do backend

function RegisterPage() {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { mutate, isPending } = useRegister();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        if (password.length < MIN_PASSWORD_LENGTH) {
            showToast("error", `A senha deve ter no mínimo ${MIN_PASSWORD_LENGTH} caracteres.`);
            return;
        }

        if (password !== confirmPassword) {
            showToast("error", "As senhas não conferem.");
            return;
        }

        mutate(
            { name: name.trim(), email: email.trim(), password },
            {
                onSuccess: () => {
                    showToast("success", "Conta criada com sucesso!");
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
            title="Criar conta"
            subtitle="Entre para o universo Nulvora em poucos passos."
            footer={
                <>
                    Já tem conta? <Link to="/login">Entrar</Link>
                </>
            }
        >
            <form className="auth__form" onSubmit={handleSubmit}>
                <div className="auth-field">
                    <label htmlFor="register-name" className="auth-field__label">
                        Nome
                    </label>
                    <div className="auth-field__control">
                        <input
                            id="register-name"
                            className="auth-field__input"
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            autoComplete="name"
                            placeholder="Seu nome"
                            required
                        />
                    </div>
                </div>

                <div className="auth-field">
                    <label htmlFor="register-email" className="auth-field__label">
                        E-mail
                    </label>
                    <div className="auth-field__control">
                        <input
                            id="register-email"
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
                    id="register-password"
                    label="Senha"
                    value={password}
                    onChange={setPassword}
                    autoComplete="new-password"
                    minLength={MIN_PASSWORD_LENGTH}
                />

                <PasswordInput
                    id="register-confirm-password"
                    label="Confirmar senha"
                    value={confirmPassword}
                    onChange={setConfirmPassword}
                    autoComplete="new-password"
                />

                <button type="submit" className="auth__submit" disabled={isPending}>
                    {isPending ? "Criando conta..." : "Criar conta"}
                </button>
            </form>

            <SocialLogin />
        </AuthLayout>
    );
}

export default RegisterPage;