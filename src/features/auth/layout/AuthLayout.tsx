import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import "../styles/auth.css";

type AuthLayoutProps = {
    title: string;
    subtitle: string;
    children: ReactNode;
    footer: ReactNode;
};

function AuthLayout({ title, subtitle, children, footer }: AuthLayoutProps) {
    return (
        <div className="auth">
            <aside className="auth__brand">
                <Link to="/" className="auth__logo" aria-label="Nulvora — página inicial">
                    NULVORA
                </Link>

                <div className="auth__brand-content">
                    <p className="auth__eyebrow">Para quem vive outros universos</p>
                    <p className="auth__headline">
                        Seu universo.
                        <br />
                        Suas regras.
                    </p>
                    <p className="auth__brand-text">
                        Do universo dos animes ao mundo dos games. Entre na sua conta e
                        encontre produtos que representam sua paixão.
                    </p>
                </div>
            </aside>

            <main className="auth__panel">
                <div className="auth__card">
                    <Link to="/" className="auth__logo auth__logo--mobile" aria-label="Nulvora — página inicial">
                        NULVORA
                    </Link>

                    <h1 className="auth__title">{title}</h1>
                    <p className="auth__subtitle">{subtitle}</p>

                    {children}

                    <p className="auth__footer">{footer}</p>
                </div>
            </main>
        </div>
    );
}

export default AuthLayout;