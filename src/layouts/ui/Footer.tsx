import type { IconType } from "react-icons";
import { FaDiscord, FaGithub, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";
import "../../styles/footer.css";

type FooterLink = {
    label: string;
    to?: string; // sem "to" = página ainda não existe
};

type FooterColumn = {
    title: string;
    links: FooterLink[];
};

type SocialLink = {
    label: string;
    icon: IconType;
    href?: string; // sem "href" = perfil ainda não existe
};

// Quando criar a página, é só descomentar o "to" correspondente.
const columns: FooterColumn[] = [
    {
        title: "Explorar",
        links: [
            { label: "Anime" /* , to: "/anime" */ },
            { label: "Games" /* , to: "/games" */ },
            { label: "Colecionáveis" /* , to: "/colecionaveis" */ },
            { label: "Acessórios" /* , to: "/acessorios" */ }
        ]
    },
    {
        title: "Ajuda",
        links: [
            { label: "Central de ajuda" /* , to: "/ajuda" */ },
            { label: "Trocas e devoluções" /* , to: "/trocas-e-devolucoes" */ },
            { label: "Política de privacidade" /* , to: "/privacidade" */ },
            { label: "Termos de uso" /* , to: "/termos" */ }
        ]
    },
    {
        title: "Conta",
        links: [
            { label: "Entrar", to: "/login" },
            { label: "Criar conta", to: "/cadastro" }
        ]
    }
];

// Quando tiver os perfis, é só descomentar o "href".
const socials: SocialLink[] = [
    { label: "Instagram", icon: FaInstagram /* , href: "https://instagram.com/..." */ },
    { label: "Discord", icon: FaDiscord /* , href: "https://discord.gg/..." */ },
    { label: "YouTube", icon: FaYoutube /* , href: "https://youtube.com/..." */ },
    { label: "GitHub", icon: FaGithub /* , href: "https://github.com/..." */ }
];

function Footer() {
    return (
        <div className="footer">
            <div className="footer__top">
                <div className="footer__brand">
                    <Link to="/" className="footer__logo" aria-label="Nulvora — página inicial">
                        NULVORA
                    </Link>

                    <p className="footer__about">
                        Do universo dos animes ao mundo dos games. Produtos que representam
                        sua paixão.
                    </p>

                    <ul className="footer__socials">
                        {socials.map(({ label, icon: Icon, href }) => (
                            <li key={label}>
                                {href ? (
                                    <a
                                        className="footer__social"
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={label}
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                    </a>
                                ) : (
                                    <span
                                        className="footer__social footer__social--soon"
                                        role="img"
                                        aria-label={`${label} (em breve)`}
                                        title="Em breve"
                                    >
                                        <Icon size={18} aria-hidden="true" />
                                    </span>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>

                {columns.map((column) => (
                    <nav key={column.title} className="footer__column" aria-label={column.title}>
                        <h2 className="footer__title">{column.title}</h2>
                        <ul className="footer__links">
                            {column.links.map((link) => (
                                <li key={link.label}>
                                    {link.to ? (
                                        <Link to={link.to} className="footer__link">
                                            {link.label}
                                        </Link>
                                    ) : (
                                        <span className="footer__link footer__link--soon">{link.label}</span>
                                    )}
                                </li>
                            ))}
                        </ul>
                    </nav>
                ))}
            </div>

            <div className="footer__bottom">
                <p className="footer__copy">
                    © {new Date().getFullYear()} Nulvora. Todos os direitos reservados.
                </p>
                <p className="footer__slogan">Objetos reais. Conexões extraordinárias.</p>
            </div>
        </div>
    );
}

export default Footer;