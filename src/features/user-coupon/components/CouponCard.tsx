import { formatPrice } from "../../../lib/formatPrice";
import type { UserCoupon } from "../types/UserCouponTypes";
import { getDiscountLabel, getRemainingUses, type CouponStatus } from "../utils/CouponStatus";


type CouponCardProps = {
    userCoupon: UserCoupon;
    status: CouponStatus;
    isSelected: boolean;
    onSelect: (code: string) => void;
};

function CouponCard({ userCoupon, status, isSelected, onSelect }: CouponCardProps) {
    const { coupon } = userCoupon;
    const remaining = getRemainingUses(userCoupon);

    const className =
        "coupon-card" +
        (isSelected ? " coupon-card--selected" : "") +
        (status.applicable ? "" : " coupon-card--disabled");

    return (
        <button
            type="button"
            className={className}
            disabled={!status.applicable}
            aria-pressed={isSelected}
            onClick={() => onSelect(coupon.code)}
        >
            <span className="coupon-card__stub">{getDiscountLabel(coupon)}</span>

            <span className="coupon-card__body">
                <span className="coupon-card__code">
                    {coupon.code}
                    {isSelected && <span className="coupon-card__badge">Aplicado</span>}
                </span>

                {coupon.description && (
                    <span className="coupon-card__description">{coupon.description}</span>
                )}

                <span className="coupon-card__meta">
                    Válido até {coupon.expireAt.slice(0, 10)}
                </span>

                <span className="coupon-card__meta">
                    {remaining === null
                        ? "Usos ilimitados"
                        : `${remaining} ${remaining === 1 ? "uso restante" : "usos restantes"}`}
                </span>

                {coupon.minOrderValue ? (
                    <span className="coupon-card__meta">
                        Pedido mínimo de {formatPrice(coupon.minOrderValue)}
                    </span>
                ) : null}

                {!status.applicable && (
                    <span className="coupon-card__reason">{status.reason}</span>
                )}
            </span>
        </button>
    );
}

export default CouponCard;