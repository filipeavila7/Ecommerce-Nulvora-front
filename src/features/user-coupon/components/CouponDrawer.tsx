import { useEffect, useMemo, useRef } from "react";
import { createPortal } from "react-dom";
import { FiX } from "react-icons/fi";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { getApiErrorMessage } from "../../../lib/apiError";

import "../styles/coupon-drawer.css";
import type { UserCoupon } from "../types/UserCouponTypes";
import { getCouponStatus } from "../utils/CouponStatus";
import CouponCard from "./CouponCard";

type CouponDrawerProps = {
    open: boolean;
    onClose: () => void;
    coupons: UserCoupon[] | undefined;
    isPending: boolean;
    isError: boolean;
    error: unknown;
    onRetry: () => void;
    /** Subtotal do pedido, usado para checar o pedido mínimo de cada cupom */
    orderSubtotal: number;
    selectedCode: string | null;
    /** null = remover o cupom aplicado */
    onSelect: (code: string | null) => void;
};

function CouponDrawer({
    open,
    onClose,
    coupons,
    isPending,
    isError,
    error,
    onRetry,
    orderSubtotal,
    selectedCode,
    onSelect
}: CouponDrawerProps) {
    const closeButtonRef = useRef<HTMLButtonElement>(null);
    const onCloseRef = useRef(onClose);

    useEffect(() => {
        onCloseRef.current = onClose;
    });

    // Esc fecha, a página não rola por trás e o foco vai para o botão de fechar
    useEffect(() => {
        if (!open) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        function handleKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") onCloseRef.current();
        }

        document.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
        };
    }, [open]);

    // Aplicáveis primeiro, os cinzas (indisponíveis) no fim
    const items = useMemo(() => {
        const now = new Date();

        return (coupons ?? [])
            .map((userCoupon) => ({
                userCoupon,
                status: getCouponStatus(userCoupon, orderSubtotal, now)
            }))
            .sort((a, b) => Number(b.status.applicable) - Number(a.status.applicable));
    }, [coupons, orderSubtotal]);

    if (!open) return null;

    return createPortal(
        <div className="coupon-drawer">
            <div className="coupon-drawer__overlay" onClick={onClose} aria-hidden="true" />

            <aside
                className="coupon-drawer__panel"
                role="dialog"
                aria-modal="true"
                aria-labelledby="coupon-drawer-title"
            >
                <header className="coupon-drawer__header">
                    <h2 id="coupon-drawer-title" className="coupon-drawer__title">
                        Meus cupons
                    </h2>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        className="coupon-drawer__close"
                        onClick={onClose}
                        aria-label="Fechar"
                    >
                        <FiX size={20} aria-hidden="true" />
                    </button>
                </header>

                <div className="coupon-drawer__body">
                    {isPending && (
                        <ul className="coupon-drawer__list" aria-busy="true">
                            {Array.from({ length: 3 }).map((_, i) => (
                                <li key={i} className="coupon-drawer__skeleton" />
                            ))}
                        </ul>
                    )}

                    {isError && (
                        <FeedbackBlock message={getApiErrorMessage(error)} onRetry={onRetry} />
                    )}

                    {!isPending && !isError && items.length === 0 && (
                        <p className="coupon-drawer__empty">Você não tem cupons disponíveis.</p>
                    )}

                    {items.length > 0 && (
                        <ul className="coupon-drawer__list">
                            {items.map(({ userCoupon, status }) => (
                                <li key={userCoupon.id}>
                                    <CouponCard
                                        userCoupon={userCoupon}
                                        status={status}
                                        isSelected={userCoupon.coupon.code === selectedCode}
                                        onSelect={(code) => {
                                            onSelect(code);
                                            onClose();
                                        }}
                                    />
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {selectedCode && (
                    <footer className="coupon-drawer__footer">
                        <button
                            type="button"
                            className="coupon-drawer__remove"
                            onClick={() => {
                                onSelect(null);
                                onClose();
                            }}
                        >
                            Remover cupom aplicado
                        </button>
                    </footer>
                )}
            </aside>
        </div>,
        document.body
    );
}

export default CouponDrawer;