import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";

import { getApiErrorMessage } from "../../../lib/apiError";

import { useCreateOrder } from "../../order/hooks/useCreateOrder";
import CheckoutItemRow from "../components/CheckoutItemRow";
import CheckoutShipping from "../components/CheckoutShipping";
import CheckoutSummary from "../components/CheckoutSummary";
import { useCheckoutPreview } from "../hooks/useCheckoutPreview";
import type { CheckoutLocationState } from "../services/CheckoutService";

import "../styles/checkout.css";
import { useToast } from "../../../context/ToastContext";
import { useMyCoupons } from "../../user-coupon/hooks/useMyCoupons";
import CouponDrawer from "../../user-coupon/components/CouponDrawer";

function CheckoutSkeleton() {
    return (
        <div className="checkout" aria-busy="true">
            <div className="checkout__layout">
                <div className="checkout__items">
                    {Array.from({ length: 2 }).map((_, i) => (
                        <div key={i} className="checkout-skeleton checkout-skeleton--item" />
                    ))}
                </div>
                <div className="checkout-skeleton checkout-skeleton--summary" />
            </div>
        </div>
    );
}

function CheckoutPage() {
    const { showToast } = useToast();

    // Os itens chegam pela navegação (botão "Comprar" da página do produto)
    const state = useLocation().state as CheckoutLocationState | null;
    const items = state?.items ?? [];
    const display = state?.display;

    const [couponCode, setCouponCode] = useState<string | null>(null);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const preview = useCheckoutPreview(items, couponCode);
    const myCoupons = useMyCoupons();
    const { mutate: placeOrder, isPending: isPlacing, isSuccess: isRedirecting } = useCreateOrder();

    // Cupom recusado pela API: avisa e volta para o pedido sem cupom
    useEffect(() => {
        if (preview.isError && couponCode) {
            showToast("error", getApiErrorMessage(preview.error));
            setCouponCode(null);
        }
    }, [preview.isError, preview.error, couponCode, showToast]);

    function handlePlaceOrder() {
        placeOrder(
            { items, couponCode },
            {
                onSuccess: (data) => {
                    // Página de pagamento da Stripe
                    window.location.assign(data.checkoutUrl);
                },
                onError: (error) => {
                    showToast("error", getApiErrorMessage(error));
                }
            }
        );
    }

    if (items.length === 0) {
        return (
            <div className="checkout">
                <p className="checkout__message">Nenhum item para finalizar a compra.</p>
                <Link to="/" className="checkout__back">
                    Voltar para a loja
                </Link>
            </div>
        );
    }

    if (preview.isPending) {
        return <CheckoutSkeleton />;
    }

    if (!preview.data) {
        return (
            <div className="checkout">
                <FeedbackBlock message={getApiErrorMessage(preview.error)} onRetry={() => preview.refetch()} />
            </div>
        );
    }

    const data = preview.data;

    return (
        <div className="checkout">
            <header className="checkout__header">
                <p className="checkout__eyebrow">Checkout</p>
                <h1 className="checkout__title">Finalizar compra</h1>
            </header>

            <div className="checkout__layout">
                <ul className="checkout__items" aria-label="Itens do pedido">
                    {data.items.map((item) => (
                        <CheckoutItemRow
                            key={item.productVariantId}
                            item={item}
                            display={display?.[item.productVariantId]}
                        />
                    ))}
                </ul>

                <div className="checkout__aside">
                    <CheckoutSummary
                        preview={data}
                        couponCode={couponCode}
                        isUpdating={preview.isFetching}
                        isPlacing={isPlacing || isRedirecting}
                        onOpenCoupons={() => setDrawerOpen(true)}
                        onRemoveCoupon={() => setCouponCode(null)}
                        onPlaceOrder={handlePlaceOrder}
                    />

                    <CheckoutShipping data={data.checkoutShippingResponse} />
                </div>
            </div>

            <CouponDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                coupons={myCoupons.data}
                isPending={myCoupons.isPending}
                isError={myCoupons.isError}
                error={myCoupons.error}
                onRetry={() => myCoupons.refetch()}
                orderSubtotal={data.subtotal}
                selectedCode={couponCode}
                onSelect={setCouponCode}
            />
        </div>
    );
}

export default CheckoutPage;