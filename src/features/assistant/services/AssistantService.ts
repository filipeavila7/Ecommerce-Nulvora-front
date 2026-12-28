import { api } from "../../../lib/axios";

type ChatResponse = {
    response: string;
};

export async function sendAssistantMessage(message: string): Promise<string> {
    const { data } = await api.post<ChatResponse>("/api/assistant/chat", {
        message
    });

    if (typeof data?.response !== "string" || !data.response.trim()) {
        throw new Error("O assistente retornou uma resposta inválida.");
    }

    return data.response;
}
