import type { IconType } from "react-icons";
import { FaDiscord, FaGithub, FaGoogle } from "react-icons/fa";

type Provider = {
    id: "github" | "google" | "discord";
    label: string;
    icon: IconType;
};

const providers: Provider[] = [
    { id: "github", label: "GitHub", icon: FaGithub },
    { id: "google", label: "Google", icon: FaGoogle },
    { id: "discord", label: "Discord", icon: FaDiscord }
];

// TODO: mudar para true quando o OAuth2 estiver pronto no backend
const OAUTH_ENABLED = false;

function handleProviderClick(provider: Provider["id"]) {
    // TODO: redirecionar para o fluxo OAuth2, ex.:
    // window.location.href = `${import.meta.env.VITE_API_URL}/oauth2/authorization/${provider}`;
    console.info(`OAuth2 com ${provider} ainda não implementado`);
}

function SocialLogin() {
    return (
        <div className="social">
            <div className="social__divider" role="separator">
                <span>ou continue com</span>
            </div>

            <div className="social__grid">
                {providers.map(({ id, label, icon: Icon }) => (
                    <button
                        key={id}
                        type="button"
                        className="social__button"
                        disabled={!OAUTH_ENABLED}
                        title={OAUTH_ENABLED ? undefined : "Em breve"}
                        onClick={() => handleProviderClick(id)}
                    >
                        <Icon size={18} aria-hidden="true" />
                        <span>{label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}

export default SocialLogin;