import { useEffect, useState } from "react";
import AssistantChat from "./AssistantChat";
import "../styles/assistant.css";

const CLOSE_ANIMATION_MS = 240;

export default function AssistantWidget() {
    const [open, setOpen] = useState(false);
    const [closing, setClosing] = useState(false);

    useEffect(() => {
        if (!closing) return;
        const timer = window.setTimeout(() => {
            setOpen(false);
            setClosing(false);
        }, CLOSE_ANIMATION_MS);
        return () => window.clearTimeout(timer);
    }, [closing]);

    function toggle() {
        if (open) setClosing(true);
        else setOpen(true);
    }

    return (
        <div className="nulvora-ai">
            {open && <AssistantChat onClose={() => setClosing(true)} closing={closing} />}
            <button
                type="button"
                className={`nulvora-ai__launcher${open ? " nulvora-ai__launcher--open" : ""}`}
                onClick={toggle}
                aria-label={open ? "Fechar Nulvora IA" : "Abrir Nulvora IA"}
                aria-expanded={open && !closing}
            >
                {open ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
                ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5a8.5 8.5 0 0 0-7.2 13l-.9 4 4-1.4A8.5 8.5 0 1 0 12 3.5Z" /><path d="M8 10h.01M12 10h.01M16 10h.01M8.5 14h7" /></svg>
                )}
                {!open && <span>Nulvora IA</span>}
            </button>
        </div>
    );
}
