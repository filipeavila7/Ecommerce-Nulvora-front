import type { IconType } from "react-icons";
import {
    FiAlertTriangle,
    FiArrowRight,
    FiCheckCircle,
    FiHome,
    FiMapPin,
    FiNavigation,
    FiPackage,
    FiRotateCcw,
    FiTruck,
    FiXCircle
} from "react-icons/fi";
import { Link } from "react-router-dom";


import "../styles/shipment-event.css";
import type { ShipmentEventResponse, ShipmentStatus } from "../types/ShipmentTypes";

type ShipmentEventCardProps = {
    event: ShipmentEventResponse;
    /** rota da página com o histórico completo */
    trackingPath: string;
};

type StatusInfo = {
    label: string;
    icon: IconType;
    tone: "progress" | "success" | "danger";
};

const statusInfo: Record<ShipmentStatus, StatusInfo> = {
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
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
});

function ShipmentEventCard({ event, trackingPath }: ShipmentEventCardProps) {
    const { label, icon: Icon, tone } = statusInfo[event.status];

    return (
        <section className={`shipment-event shipment-event--${tone}`} aria-label="Última atualização do envio">
            <span className="shipment-event__icon" aria-hidden="true">
                <Icon size={22} />
            </span>

            <div className="shipment-event__info">
                <p className="shipment-event__caption">Última atualização</p>
                <h2 className="shipment-event__status">{label}</h2>

                {event.description && <p className="shipment-event__description">{event.description}</p>}

                <p className="shipment-event__meta">
                    {event.location && (
                        <span>
                            <FiMapPin size={12} aria-hidden="true" />
                            {event.location}
                        </span>
                    )}
                    <time dateTime={event.occurredAt}>
                        {dateFormatter.format(new Date(event.occurredAt))}
                    </time>
                </p>
            </div>

            <Link to={trackingPath} className="shipment-event__track">
                Rastrear
                <FiArrowRight size={14} aria-hidden="true" />
            </Link>
        </section>
    );
}

export default ShipmentEventCard;