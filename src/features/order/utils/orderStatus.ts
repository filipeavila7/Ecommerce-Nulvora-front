import type { OrderStatus } from "../types/OrderTypes";


type StatusInfo = {
    label: string; // texto do selo no pedido
    tabLabel: string; // texto da aba
    tone: "success" | "waiting" | "shipping" | "danger" | "muted";
};

export const orderStatusInfo: Record<OrderStatus, StatusInfo> = {
    PENDING: { label: "Aguardando pagamento", tabLabel: "Aguardando pagamento", tone: "waiting" },
    PAID: { label: "Pagamento confirmado", tabLabel: "Pagos", tone: "success" },
    PROCESSING: { label: "Em preparação", tabLabel: "Em preparação", tone: "waiting" },
    SHIPPED: { label: "Enviado", tabLabel: "Enviados", tone: "shipping" },
    DELIVERED: { label: "Entregue", tabLabel: "Entregues", tone: "success" },
    CANCELED: { label: "Cancelado", tabLabel: "Cancelados", tone: "danger" },
    PAYMENT_FAILED: { label: "Pagamento falhou", tabLabel: "Pagamento falhou", tone: "danger" },
    EXPIRED: { label: "Expirado", tabLabel: "Expirados", tone: "muted" }
};