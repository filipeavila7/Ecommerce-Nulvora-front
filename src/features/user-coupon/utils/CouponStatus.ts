import { formatPrice } from "../../../lib/formatPrice";
import { parseApiDate } from "../../../lib/parseApiDate";
import type { Coupon, UserCoupon } from "../types/UserCouponTypes";


export type CouponStatus =
    | { applicable: true }
    | { applicable: false; reason: string };

// null = sem limite de usos
export function getRemainingUses(userCoupon: UserCoupon): number | null {
    if (userCoupon.usageLimit === null) return null;
    return Math.max(userCoupon.usageLimit - userCoupon.usageCount, 0);
}

// Validação só para a interface (cinza/clicável): o backend continua sendo quem decide
export function getCouponStatus(
    userCoupon: UserCoupon,
    orderSubtotal: number,
    now: Date = new Date()
): CouponStatus {
    const { coupon } = userCoupon;
    const startAt = parseApiDate(coupon.startAt);
    const expireAt = parseApiDate(coupon.expireAt);

    if (!coupon.activate) {
        return { applicable: false, reason: "Cupom inativo" };
    }

    if (expireAt && expireAt.getTime() < now.getTime()) {
        return { applicable: false, reason: "Cupom expirado" };
    }

    if (startAt && startAt.getTime() > now.getTime()) {
        return { applicable: false, reason: `Disponível a partir de ${coupon.startAt.slice(0, 10)}` };
    }

    if (getRemainingUses(userCoupon) === 0) {
        return { applicable: false, reason: "Limite de usos atingido" };
    }

    if (coupon.minOrderValue !== null && orderSubtotal < coupon.minOrderValue) {
        return {
            applicable: false,
            reason: `Pedido mínimo de ${formatPrice(coupon.minOrderValue)}`
        };
    }

    return { applicable: true };
}

export function getDiscountLabel(coupon: Coupon): string {
    const isPercentage = coupon.discountType.toUpperCase().startsWith("PERCENT");

    return isPercentage
        ? `${coupon.discountValue}% OFF`
        : `${formatPrice(coupon.discountValue)} OFF`;
}