import { useState } from "react";
import { FiChevronDown, FiChevronRight, FiCreditCard, FiExternalLink } from "react-icons/fi";
import { formatPrice } from "../../../lib/formatPrice";

import "../styles/order-card.css";
import { orderStatusInfo } from "../utils/orderStatus";
import type { OrderResponse } from "../types/OrderTypes";
import OrderItemInfo from "./OrderItemInfo";
import CountdownTimer from "../../../components/CountdownTimer";

type OrderCardProps = {
    order: OrderResponse;
    onClick: (order: OrderResponse) => void;
};

const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "short",
    timeStyle: "short"
});

function OrderCard({ order, onClick }: OrderCardProps) {
    const [expanded, setExpanded] = useState(false);

    const status = orderStatusInfo[order.status];
    const [firstItem, ...otherItems] = order.orderItems;
    const detailsId = `order-${order.id}-details`;

    function getToggleLabel() {
        if (expanded) return "Ver menos";
        if (otherItems.length === 0) return "Ver mais";
        return `Ver mais (+${otherItems.length} ${otherItems.length === 1 ? "item" : "itens"})`;
    }

    return (
        <article className="order-card">
            <header className="order-card__header">
                <div>
                    {/* o ::after deste botão cobre o card inteiro: clicar em qualquer ponto abre o pedido */}
                    <button type="button" className="order-card__open" onClick={() => onClick(order)}>
                        Pedido #{order.orderId.slice(0, 8)}

                        <FiChevronRight size={16} aria-hidden="true" />
                    </button>
                    <p className="order-card__date">{dateFormatter.format(new Date(order.createdAt))}</p>
                </div>

                <span className={`order-status order-status--${status.tone}`}>{status.label}</span>
            </header>

            {firstItem && <OrderItemInfo item={firstItem} />}

            <div
                id={detailsId}
                className={`order-card__details${expanded ? " order-card__details--open" : ""}`}
            >
                <div className="order-card__details-inner">
                    {otherItems.map((item) => (
                        <OrderItemInfo key={item.id} item={item} />
                    ))}

                    <dl className="order-card__values">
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
                </div>
            </div>

            <footer className="order-card__footer">
                <button
                    type="button"
                    className="order-card__toggle"
                    onClick={() => setExpanded((value) => !value)}
                    aria-expanded={expanded}
                    aria-controls={detailsId}
                >
                    {getToggleLabel()}
                    <FiChevronDown size={14} aria-hidden="true" />
                </button>

                <div className="order-card__footer-right">
                    <p className="order-card__total">
                        Total <strong>{formatPrice(order.total)}</strong>
                    </p>

                    {order.status === "PENDING" && (
                        <>
                            {order.stockReservationExpiresAt && (
                                <CountdownTimer
                                    expiresAt={order.stockReservationExpiresAt}
                                    label="Pagamento expira em"
                                />
                            )}

                            {order.checkoutUrl && (
                                <a
                                    href={order.checkoutUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="order-card__pay"
                                    onClick={(event) => event.stopPropagation()}
                                >
                                    <FiCreditCard size={14} aria-hidden="true" />
                                    Continuar pagamento
                                </a>
                            )}
                        </>
                    )}
                </div>
            </footer>
        </article>
    );
}

export default OrderCard;