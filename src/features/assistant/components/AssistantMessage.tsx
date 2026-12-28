import { memo } from "react";
import ReactMarkdown from "react-markdown";

type AssistantMessageProps = {
    role: "assistant" | "user";
    content: string;
};

function isSafeUrl(value: string | undefined): boolean {
    if (!value) return false;

    try {
        const url = new URL(value, window.location.origin);
        return url.protocol === "http:" || url.protocol === "https:";
    } catch {
        return false;
    }
}

function AssistantMessage({ role, content }: AssistantMessageProps) {
    return (
        <article className={`nulvora-ai__message nulvora-ai__message--${role}`}>
            {role === "assistant" ? (
                <div className="nulvora-ai__markdown">
                    <ReactMarkdown
                        components={{
                            a: ({ href, children }) =>
                                isSafeUrl(href) ? (
                                    <a href={href} target="_blank" rel="noreferrer noopener">
                                        {children}
                                    </a>
                                ) : <span>{children}</span>,
                            img: ({ src, alt }) =>
                                isSafeUrl(src) ? (
                                    <img src={src} alt={alt ?? "Imagem do produto"} loading="lazy" />
                                ) : null
                        }}
                    >
                        {content}
                    </ReactMarkdown>
                </div>
            ) : (
                <p>{content}</p>
            )}
        </article>
    );
}

export default memo(AssistantMessage);
