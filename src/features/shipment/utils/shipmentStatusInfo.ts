import type { IconType } from "react-icons";
import {
    FiAlertTriangle,
    FiCheckCircle,
    FiHome,
    FiNavigation,
    FiPackage,
    FiRotateCcw,
    FiTruck,
    FiXCircle
} from "react-icons/fi";
import type { ShipmentStatus } from "../types/ShipmentTypes";


type StatusInfo = {
    label: string;
    icon: IconType;
    tone: "progress" | "success" | "danger";
};

export const shipmentStatusInfo: Record<ShipmentStatus, StatusInfo> = {
    PREPARING: { label: "Em preparação", icon: FiPackage, tone: "progress" },
    IN_TRANSIT: { label: "Em trânsito", icon: FiTruck, tone: "progress" },
    AT_DISTRIBUTION_CENTER: { label: "No centro de distribuição", icon: FiHome, tone: "progress" },
    OUT_FOR_DELIVERY: { label: "Saiu para entrega", icon: FiNavigation, tone: "progress" },
    DELIVERED: { label: "Entregue", icon: FiCheckCircle, tone: "success" },
    DELIVERY_FAILED: { label: "Falha na entrega", icon: FiAlertTriangle, tone: "danger" },
    RETURNED: { label: "Devolvido", icon: FiRotateCcw, tone: "danger" },
    CANCELED: { label: "Envio cancelado", icon: FiXCircle, tone: "danger" }
};

// Instant vem em UTC: o formatador converte para o horário do navegador
export const shipmentDateFormatter = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
});