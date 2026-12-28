// A requisição do histórico completo entra aqui quando a página de rastreio for criada.
export type ShipmentStatus =
    | "PREPARING"
    | "IN_TRANSIT"
    | "AT_DISTRIBUTION_CENTER"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "DELIVERY_FAILED"
    | "RETURNED"
    | "CANCELED";

export interface ShipmentEventResponse {
    id: number;
    status: ShipmentStatus;
    description: string | null;
    location: string | null;
    occurredAt: string; // Instant em ISO, ex.: "2026-12-27T14:30:00Z"
}