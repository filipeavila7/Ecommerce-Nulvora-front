import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { createPortal } from "react-dom";
import type { IconType } from "react-icons";
import {
    FiGrid,
    FiHeart,
    FiHelpCircle,
    FiLogOut,
    FiMapPin,
    FiPackage,
    FiShield,
    FiTag,
    FiUser,
    FiX
} from "react-icons/fi";
import { NavLink, useNavigate } from "react-router-dom";
import { useToast } from "../../context/ToastContext";
import { tokenStorage } from "../../lib/tokenStorage";
import "../../styles/sidebar.css";

type SidebarProps = {
    open: boolean;
    onClose: () => void;
};

type SidebarLink = {
    label: string;
    to: string;
    icon: IconType;
};

type SidebarGroup = {
    title: string;
    links: SidebarLink[];
};

const groups: SidebarGroup[] = [
    {
        title: "Minha conta",
        links: [
            { label: "Visão geral", to: "/perfil", icon: FiGrid },
            { label: "Meus pedidos", to: "/pedidos", icon: FiPackage },
            { label: "Lista de desejos", to: "/lista-de-desejos", icon: FiHeart },
            { label: "Meus cupons", to: "/cupons", icon: FiTag }
        ]
    },
    {
        title: "Configurações",
        links: [
            { label: "Endereços", to: "/enderecos", icon: FiMapPin },
            { label: "Dados pessoais", to: "/dados-pessoais", icon: FiUser },
            { label: "Segurança", to: "/seguranca", icon: FiShield }
        ]
    },
    {
        title: "Suporte",
        links: [{ label: "Central de ajuda", to: "/ajuda", icon: FiHelpCircle }]
    }
];

function Sidebar({ open, onClose }: SidebarProps) {
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    const panelRef = useRef<HTMLElement>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    });

    // Aberta: Esc fecha, o foco entra no menu (e volta ao fechar) e, no mobile, a página não rola
    useEffect(() => {
        if (!open) return;

        const previouslyFocused = document.activeElement as HTMLElement | null;
        const previousOverflow = document.body.style.overflow;

        if (window.matchMedia("(max-width: 900px)").matches) {
            document.body.style.overflow = "hidden";
        }

        panelRef.current?.focus();

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") onCloseRef.current();
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
            previouslyFocused?.focus();
        };
    }, [open]);

    function handleLogout() {
        tokenStorage.removeToken();
        queryClient.clear(); // descarta carrinho, cupons etc. do usuário que saiu
        onClose();
        showToast("success", "Você saiu da conta.");
        navigate("/login");
    }

    // ordem de entrada de cada item na animação em cascata
    let order = 0;

    // Fica sempre montada para a animação de saída funcionar
    return createPortal(
        <div className={`sidebar${open ? " sidebar--open" : ""}`}>
            <div className="sidebar__backdrop" onClick={onClose} aria-hidden="true" />

            <aside
                id="user-sidebar"
                ref={panelRef}
                tabIndex={-1}
                className="sidebar__panel"
                aria-label="Menu da conta"
            >
                <header className="sidebar__header">
                    <h2 className="sidebar__title">Menu</h2>
                    <button type="button" className="sidebar__close" onClick={onClose} aria-label="Fechar menu">
                        <FiX size={18} aria-hidden="true" />
                    </button>
                </header>

                <nav className="sidebar__nav">
                    {groups.map((group) => (
                        <div key={group.title} className="sidebar__group">
                            <p className="sidebar__group-title">{group.title}</p>
                            <ul className="sidebar__list">
                                {group.links.map(({ label, to, icon: Icon }) => (
                                    <li
                                        key={to}
                                        className="sidebar__item"
                                        style={{ "--i": order++ } as CSSProperties}
                                    >
                                        <NavLink
                                            to={to}
                                            end
                                            onClick={onClose}
                                            className={({ isActive }) =>
                                                `sidebar__link${isActive ? " sidebar__link--active" : ""}`
                                            }
                                        >
                                            <Icon size={18} aria-hidden="true" />
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>

                <footer className="sidebar__footer">
                    <button type="button" className="sidebar__link sidebar__logout" onClick={handleLogout}>
                        <FiLogOut size={18} aria-hidden="true" />
                        Sair da conta
                    </button>
                </footer>
            </aside>
        </div>,
        document.body
    );
}

export default Sidebar;