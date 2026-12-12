import { FiImage } from "react-icons/fi";
import { formatPrice } from "../../../lib/formatPrice";
import type { CheckoutItemResponse } from "../types/CheckoutTypes";
import type { CheckoutItemDisplay } from "../services/CheckoutService";


type CheckoutItemRowProps = {
    item: CheckoutItemResponse;
    display?: CheckoutItemDisplay;
};

function CheckoutItemRow({ item, display }: CheckoutItemRowProps) {
    const hasDiscount = item.totalDiscount > 0;

    return (
        <li className="checkout-item">
            <div className="checkout-item__media">
                {display?.imageUrl ? (
                    <img src={display.imageUrl} alt="" loading="lazy" />
                ) : (
                    <FiImage size={24} aria-hidden="true" />
                )}
            </div>

            <div className="checkout-item__info">
                <p className="checkout-item__name">
                    {display?.name ?? `Produto #${item.productVariantId}`}
                </p>
                <p className="checkout-item__meta">
                    Qtd: {item.quantity} · {formatPrice(item.finalPrice)} cada
                </p>
            </div>

            <div className="checkout-item__prices">
                {hasDiscount && (
                    <del className="checkout-item__old">{formatPrice(item.originalSubtotal)}</del>
                )}
                <span className="checkout-item__subtotal">{formatPrice(item.subtotal)}</span>
            </div>
        </li>
    );
}

export default CheckoutItemRow;