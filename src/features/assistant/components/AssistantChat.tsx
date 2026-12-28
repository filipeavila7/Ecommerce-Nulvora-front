import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { getApiErrorMessage } from "../../../lib/apiError";
import { sendAssistantMessage } from "../services/AssistantService";
import AssistantMessage from "./AssistantMessage";
import TypingIndicator from "./TypingIndicator";
import "../styles/assistant.css";

type Message = {
    id: number;
    role: "assistant" | "user";
    content: string;
};

const suggestions = [
    "Quais categorias vocês têm?",
    "Me ajude a encontrar um presente",
    "Quais produtos estão em promoção?"
];

type AssistantChatProps = {
    onClose: () => void;
    closing: boolean;
};

export default function AssistantChat({ onClose, closing }: AssistantChatProps) {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 0,
            role: "assistant",
            content: "Olá! Eu sou o Nulvora IA. Posso ajudar você a encontrar produtos, consultar preços e explorar nossas categorias. O que você procura?"
        }
    ]);
    const [draft, setDraft] = useState("");
    const [isSending, setIsSending] = useState(false);
    const [typingMessageId, setTypingMessageId] = useState<number | null>(null);
    const [visibleResponses, setVisibleResponses] = useState<Record<number, string>>({});
    const scrollRef = useRef<HTMLDivElement>(null);
    const nearBottomRef = useRef(true);
    const nextId = useRef(1);
    const busyRef = useRef(false);

    useEffect(() => {
        const element = scrollRef.current;
        if (element && nearBottomRef.current) {
            element.scrollTo({ top: element.scrollHeight, behavior: "smooth" });
        }
    }, [messages, visibleResponses, isSending]);

    async function submitMessage(value: string) {
        const message = value.trim();
        if (!message || busyRef.current) return;

        busyRef.current = true;
        setIsSending(true);
        setDraft("");
        const userMessage: Message = { id: nextId.current++, role: "user", content: message };
        setMessages((current) => [...current, userMessage]);

        try {
            const response = await sendAssistantMessage(message);
            const id = nextId.current++;
            setMessages((current) => [...current, { id, role: "assistant", content: response }]);
            setVisibleResponses((current) => ({ ...current, [id]: "" }));
            setTypingMessageId(id);

            // Advance in short word-sized steps so Markdown tokens stay readable.
            const tokens = response.match(/\S+\s*/g) ?? [response];
            let currentText = "";
            for (const token of tokens) {
                currentText += token;
                setVisibleResponses((current) => ({ ...current, [id]: currentText }));
                await new Promise((resolve) => window.setTimeout(resolve, 24));
            }
            setTypingMessageId(null);
        } catch (error) {
            const id = nextId.current++;
            const failure: Message = {
                id,
                role: "assistant",
                content: `Não consegui concluir sua solicitação. ${getApiErrorMessage(error)}`
            };
            setMessages((current) => [...current, failure]);
            setVisibleResponses((current) => ({ ...current, [id]: failure.content }));
        } finally {
            setTypingMessageId(null);
            setIsSending(false);
            busyRef.current = false;
        }
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        void submitMessage(draft);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === "Enter" && !event.shiftKey) {
            event.preventDefault();
            void submitMessage(draft);
        }
    }

    return (
        <section
            className={`nulvora-ai__panel${closing ? " nulvora-ai__panel--closing" : ""}`}
            aria-label="Conversa com Nulvora IA"
            aria-modal="false"
            role="dialog"
        >
            <header className="nulvora-ai__header">
                <div className="nulvora-ai__identity">
                    <span className="nulvora-ai__logo" aria-hidden="true">N</span>
                    <div>
                        <h2>Nulvora IA</h2>
                        <p><span className="nulvora-ai__online-dot" /> Disponível para ajudar</p>
                    </div>
                </div>
                <button className="nulvora-ai__close" type="button" onClick={onClose} aria-label="Fechar conversa">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
                </button>
            </header>

            <div
                className="nulvora-ai__messages"
                ref={scrollRef}
                onScroll={(event) => {
                    const element = event.currentTarget;
                    nearBottomRef.current = element.scrollHeight - element.scrollTop - element.clientHeight < 80;
                }}
                aria-live="polite"
            >
                {messages.map((message, index) => (
                    <div className="nulvora-ai__message-wrap" key={message.id}>
                        <AssistantMessage
                            role={message.role}
                            content={message.role === "assistant" ? (visibleResponses[message.id] ?? message.content) : message.content}
                        />
                        {index === 0 && (
                            <div className="nulvora-ai__suggestions">
                                {suggestions.map((suggestion) => (
                                    <button key={suggestion} type="button" disabled={isSending} onClick={() => void submitMessage(suggestion)}>
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                ))}
                {isSending && typingMessageId === null && <TypingIndicator />}
            </div>

            <form className="nulvora-ai__composer" onSubmit={handleSubmit}>
                <label className="nulvora-ai__sr-only" htmlFor="nulvora-ai-message">Digite sua mensagem</label>
                <textarea
                    id="nulvora-ai-message"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Escreva sua mensagem..."
                    rows={1}
                    disabled={isSending}
                />
                <button type="submit" aria-label="Enviar mensagem" disabled={isSending || !draft.trim()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 12 16-8-5 16-3-7-8-1Zm8 1 8-9" /></svg>
                </button>
                <p>Enter para enviar · Shift + Enter para quebrar linha</p>
            </form>
        </section>
    );
}
