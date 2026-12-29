import { FiArrowLeft, FiTruck } from "react-icons/fi";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";
import ShipmentTimeline from "../components/ShipmentTimeline";


import "../styles/tracking.css";
import { useShipmentEvents } from "../hooks/useShipmentEvents";

function TrackingPage() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const { data: events, isPending, isError, error, refetch } = useShipmentEvents(orderId);

    // volta para o pedido; se abriu o link direto, navega até ele
    function handleBack() {
        if (location.key !== "default") navigate(-1);
        else navigate(`/pedidos/${orderId}`);
    }

    return (
        <div className="tracking">
            <button type="button" className="tracking__back" onClick={handleBack}>
                <FiArrowLeft size={16} aria-hidden="true" />
                Voltar ao pedido
            </button>

            <header className="tracking__header">
                <p className="tracking__eyebrow">Pedido #{orderId?.slice(0, 8)}</p>
                <h1 className="tracking__title">Rastreio</h1>
            </header>

            {isPending && (
                <div aria-busy="true">
                    {Array.from({ length: 3 }).map((_, i) => (
                        <div key={i} className="tracking__skeleton" />
                    ))}
                </div>
            )}

            {isError && (
                <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />
            )}

            {events && events.length === 0 && (
                <div className="tracking__empty">
                    <FiTruck size={36} aria-hidden="true" />
                    <p>Ainda não há atualizações de envio para este pedido.</p>
                </div>
            )}

            {events && events.length > 0 && <ShipmentTimeline events={events} />}
        </div>
    );
}

export default TrackingPage;