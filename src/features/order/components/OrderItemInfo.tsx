import { FiImage } from "react-icons/fi";
import { formatPrice } from "../../../lib/formatPrice";
import type { OrderItemResponse } from "../types/OrderTypes";


type OrderItemInfoProps = {
    item: OrderItemResponse;
};

function OrderItemInfo({ item }: OrderItemInfoProps) {
    const hasDiscount = item.totalDiscount > 0;

    return (
        <div className="order-item">
            <div className="order-item__media">
                {item.imageUrl ? (
                    <img src={item.imageUrl} alt="" loading="lazy" />
                ) : (
                    <FiImage size={24} aria-hidden="true" />
                )}
            </div>

            <div className="order-item__info">
                <p className="order-item__name">{item.productName}</p>
                <p className="order-item__variant">{item.variantName}</p>
                <p className="order-item__meta">SKU: {item.sku}</p>
                <p className="order-item__meta">
                    Qtd: {item.quantity} ·{" "}
                    {item.finalPrice < item.originalprice && (
                        <del>{formatPrice(item.originalprice)}</del>
                    )}{" "}
                    {formatPrice(item.finalPrice)} cada
                </p>
            </div>

            <div className="order-item__prices">
                <span className="order-item__subtotal">{formatPrice(item.subtotal)}</span>
                {hasDiscount && (
                    <span className="order-item__discount">− {formatPrice(item.totalDiscount)}</span>
                )}
            </div>
        </div>
    );
}

export default OrderItemInfo;