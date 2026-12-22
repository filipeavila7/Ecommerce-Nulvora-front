import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "../../styles/navbar.css";
import { useCartCount } from "../../features/cart-itens/hooks/useCartCount";
import Sidebar from "./SIdeBar";


type NavItem = {
    label: string;
    to?: string; // sem "to" = página ainda não existe
};

// Quando criar a página, é só descomentar o "to" correspondente.
const navItems: NavItem[] = [
    { label: "Início", to: "/" },
    { label: "Anime" /* , to: "/anime" */ },
    { label: "Games" /* , to: "/games" */ },
    { label: "Colecionáveis" /* , to: "/colecionaveis" */ },
    { label: "Acessórios" /* , to: "/acessorios" */ }
];

function SearchIcon() {
    return (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
        </svg>
    );
}

function HeartIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z" />
        </svg>
    );
}

function UserIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 21v-1a5 5 0 0 0-5-5h-4a5 5 0 0 0-5 5v1" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    );
}

function BagIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
            <path d="M3 6h18" />
            <path d="M16 10a4 4 0 0 1-8 0" />
        </svg>
    );
}

const iconLinkClass = ({ isActive }: { isActive: boolean }) =>
    `navbar__icon-btn${isActive ? " navbar__icon-btn--active" : ""}`;

function NavBar() {
    const { data } = useCartCount();
    const cartCount = data ?? 0;
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar" aria-label="Navegação principal">
            <div className="navbar__brand">
                <button
                    type="button"
                    className={`navbar__menu-btn${menuOpen ? " navbar__menu-btn--open" : ""}`}
                    onClick={() => setMenuOpen((open) => !open)}
                    aria-expanded={menuOpen}
                    aria-controls="user-sidebar"
                    aria-label={menuOpen ? "Fechar menu" : "Abrir menu da conta"}
                >
                    <span className="navbar__menu-icon" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                    </span>
                </button>

                <Link to="/" className="navbar__logo" aria-label="Nulvora — página inicial">
                    NULVORA
                </Link>
            </div>

            <ul className="navbar__links">
                {navItems.map((item) => (
                    <li key={item.label}>
                        {item.to ? (
                            <NavLink
                                to={item.to}
                                end
                                className={({ isActive }) =>
                                    `navbar__link${isActive ? " navbar__link--active" : ""}`
                                }
                            >
                                {item.label}
                            </NavLink>
                        ) : (
                            <span className="navbar__link navbar__link--soon">{item.label}</span>
                        )}
                    </li>
                ))}
            </ul>

            <div className="navbar__actions">
                <form
                    className="navbar__search"
                    role="search"
                    onSubmit={(e) => {
                        e.preventDefault();
                        // TODO: navegar para a página de busca
                    }}
                >
                    <SearchIcon />
                    <input
                        type="search"
                        placeholder="O que você procura?"
                        aria-label="Buscar produtos"
                    />
                </form>

                {/* Páginas ainda não criadas: /lista-de-desejos e /perfil */}
                <NavLink to="/wish-list" className={iconLinkClass} aria-label="Lista de desejos">
                    <HeartIcon />
                </NavLink>

                <NavLink to="/profile" className={iconLinkClass} aria-label="Meu perfil">
                    <UserIcon />
                </NavLink>

                <NavLink
                    to="/cart"
                    className={({ isActive }) => `${iconLinkClass({ isActive })} navbar__cart`}
                    aria-label={`Carrinho, ${cartCount} ${cartCount === 1 ? "item" : "itens"}`}
                >
                    <BagIcon />
                    <span className="navbar__cart-count">{cartCount > 99 ? "99+" : cartCount}</span>
                </NavLink>
            </div>

            <Sidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
        </nav>
    );
}

export default NavBar;