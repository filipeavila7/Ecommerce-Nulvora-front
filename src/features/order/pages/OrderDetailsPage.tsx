import { FiArrowLeft, FiCreditCard } from "react-icons/fi";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";
import { formatPrice } from "../../../lib/formatPrice";

import ShipmentEventCard from "../../shipment/components/ShipmentEventCard";
import OrderItemInfo from "../components/OrderItemInfo";
import { useOrderDetails } from "../hooks/useOrderDetails";
import { orderStatusInfo } from "../utils/orderStatus";

import "../styles/order-card.css"; // itens do pedido e selo de status
import "../styles/order-details.css";
import CountdownTimer from "../../../components/CountdownTimer";
import DeliveryCard from "../components/DeliveryCard";

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeStyle: "short"
});

function OrderDetailsPage() {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();

    const { data: order, isPending, isError, error, refetch } = useOrderDetails(orderId);

    // volta para a aba de onde veio; se abriu o link direto, vai para a lista
    function handleBack() {
        if (location.key !== "default") navigate(-1);
        else navigate("/pedidos");
    }

    if (isPending) {
        return (
            <div className="order-details" aria-busy="true">
                <div className="order-details__skeleton order-details__skeleton--header" />
                <div className="order-details__layout">
                    <div className="order-details__skeleton order-details__skeleton--items" />
                    <div className="order-details__skeleton order-details__skeleton--summary" />
                </div>
            </div>
        );
    }

    if (isError) {
        return (
            <div className="order-details">
                <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />
            </div>
        );
    }

    const status = orderStatusInfo[order.status];
    const isAwaitingPayment = order.status === "PENDING";
    const { address, shipping } = order;

    return (
        <div className="order-details">
            <button type="button" className="order-details__back" onClick={handleBack}>
                <FiArrowLeft size={16} aria-hidden="true" />
                Meus pedidos
            </button>

            <header className="order-details__header">
                <div>
                    <h1 className="order-details__title">
                        Pedido #{order.orderId.slice(0, 8)}
                    </h1>
                    <p className="order-details__meta">
                        Feito em {dateFormatter.format(new Date(order.createdAt))}
                    </p>
                    <p className="order-details__uuid">{order.orderId}</p>
                </div>

                <span className={`order-status order-status--${status.tone}`}>{status.label}</span>
            </header>

            {isAwaitingPayment && (
                <section className="order-details__payment" aria-label="Pagamento pendente">
                    <div>
                        {order.stockReservationExpiresAt && (
                            <CountdownTimer
                                expiresAt={order.stockReservationExpiresAt}
                                label="Pagamento expira em"
                            />
                        )}
                    </div>

                    {order.checkoutUrl && (
                        <a className="order-details__pay" href={order.checkoutUrl}>
                            <FiCreditCard size={16} aria-hidden="true" />
                            Continuar pagamento
                        </a>
                    )}
                </section>
            )}

            {order.shipmentEvent && (
                <ShipmentEventCard
                    event={order.shipmentEvent}
                    trackingPath={`/pedidos/${order.orderId}/rastreio`}
                />
            )}

            <div className="order-details__layout">
                <section className="order-details__items" aria-labelledby="order-items-title">
                    <h2 id="order-items-title" className="order-details__section-title">
                        Itens ({order.orderItems.length})
                    </h2>
                    {order.orderItems.map((item) => (
                        <OrderItemInfo key={item.id} item={item} />
                    ))}
                </section>

                <div className="order-details__aside">
                    <section className="order-details__summary" aria-labelledby="order-summary-title">
                        <h2 id="order-summary-title" className="order-details__summary-title">
                            Resumo
                        </h2>

                        <dl className="order-card__values order-details__values">
                            <div>
                                <dt>Produtos</dt>
                                <dd>{formatPrice(order.originalSubtotal)}</dd>
                            </div>
                            {order.promotionDiscount > 0 && (
                                <div className="order-card__value--discount">
                                    <dt>Promoções</dt>
                                    <dd>− {formatPrice(order.promotionDiscount)}</dd>
                                </div>
                            )}
                            {order.couponDiscount > 0 && (
                                <div className="order-card__value--discount">
                                    <dt>Cupom {order.coupon?.code}</dt>
                                    <dd>− {formatPrice(order.couponDiscount)}</dd>
                                </div>
                            )}
                            <div>
                                <dt>Frete</dt>
                                <dd>{order.shippingCost > 0 ? formatPrice(order.shippingCost) : "Grátis"}</dd>
                            </div>
                        </dl>

                        <p className="order-details__total">
                            <span>Total</span>
                            <strong>{formatPrice(order.total)}</strong>
                        </p>
                    </section>

                    <DeliveryCard
                        address={address}
                        shipping={
                            shipping
                                ? {
                                      name: shipping.serviceName,
                                      company: shipping.carrierName,
                                      logo: shipping.carrierLogo,
                                      price: shipping.shippingCost,
                                      deliveryTime: shipping.deliveryTime
                                  }
                                : null
                        }
                    />
                </div>
            </div>
        </div>
    );
}

export default OrderDetailsPage;