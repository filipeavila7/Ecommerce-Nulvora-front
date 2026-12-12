import type { ReactNode } from "react";
import { FiTag } from "react-icons/fi";
import { formatPrice } from "../../../lib/formatPrice";
import type { CheckoutResponse } from "../types/CheckoutTypes";

type CheckoutSummaryProps = {
    preview: CheckoutResponse;
    couponCode: string | null;
    isUpdating: boolean;
    isPlacing: boolean;
    onOpenCoupons: () => void;
    onRemoveCoupon: () => void;
    onPlaceOrder: () => void;
};

type RowProps = {
    label: string;
    children: ReactNode;
    highlight?: boolean;
};

function Row({ label, children, highlight = false }: RowProps) {
    return (
        <div className="summary__row">
            <dt>{label}</dt>
            <dd className={highlight ? "summary__value--discount" : undefined}>{children}</dd>
        </div>
    );
}

function CheckoutSummary({
    preview,
    couponCode,
    isUpdating,
    isPlacing,
    onOpenCoupons,
    onRemoveCoupon,
    onPlaceOrder
}: CheckoutSummaryProps) {
    return (
        <aside className={`summary${isUpdating ? " summary--updating" : ""}`} aria-label="Resumo do pedido">
            <h2 className="summary__title">Resumo do pedido</h2>

            {couponCode ? (
                <div className="summary__coupon summary__coupon--applied">
                    <span className="summary__coupon-info">
                        <FiTag size={16} aria-hidden="true" />
                        <span className="summary__coupon-code">{couponCode}</span>
                    </span>
                    <button type="button" className="summary__link" onClick={onRemoveCoupon}>
                        Remover
                    </button>
                </div>
            ) : (
                <button type="button" className="summary__coupon summary__coupon--empty" onClick={onOpenCoupons}>
                    <FiTag size={16} aria-hidden="true" />
                    Aplicar cupom
                </button>
            )}

            {couponCode && (
                <button type="button" className="summary__link summary__link--block" onClick={onOpenCoupons}>
                    Trocar cupom
                </button>
            )}

            <dl className="summary__rows">
                <Row label="Produtos">{formatPrice(preview.originalSubtotal)}</Row>

                {preview.promotionDiscount > 0 && (
                    <Row label="Promoções" highlight>
                        − {formatPrice(preview.promotionDiscount)}
                    </Row>
                )}

                {preview.couponDiscount > 0 && (
                    <Row label={`Cupom ${couponCode ?? ""}`.trim()} highlight>
                        − {formatPrice(preview.couponDiscount)}
                    </Row>
                )}

                <Row label="Frete">
                    {preview.shippingCost > 0 ? formatPrice(preview.shippingCost) : "Grátis"}
                </Row>
            </dl>

            <div className="summary__total">
                <span>Total</span>
                <strong>{formatPrice(preview.total)}</strong>
            </div>

            <button
                type="button"
                className="summary__submit"
                onClick={onPlaceOrder}
                disabled={isPlacing || isUpdating}
            >
                {isPlacing ? "Redirecionando para o pagamento..." : "Finalizar pedido"}
            </button>

            <p className="summary__note">Você será levado ao ambiente seguro da Stripe para pagar.</p>
        </aside>
    );
}

export default CheckoutSummary;