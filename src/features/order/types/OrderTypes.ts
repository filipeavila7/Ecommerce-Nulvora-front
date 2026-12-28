import type { ShipmentEventResponse } from "../../shipment/types/ShipmentTypes";
import type { Coupon } from "../../user-coupon/types/UserCouponTypes";

export const ORDER_STATUSES = [
    "PENDING",
    "PAID",
    "PROCESSING",
    "SHIPPED",
    "DELIVERED",
    "CANCELED",
    "PAYMENT_FAILED",
    "EXPIRED"
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderItemRequest {
    productVariantId: number;
    quantity: number;
}

export interface OrderRequest {
    items: OrderItemRequest[];
    couponCode?: string | null; // opcional
}

export interface OrderItemResponse {
    id: number;
    productVariantId: number;
    productName: string;
    variantName: string;
    sku: string;
    imageUrl: string | null;
    quantity: number;
    originalprice: number; // "p" minúsculo: igual ao record do backend
    finalPrice: number;
    originalSubtotal: number;
    subtotal: number;
    totalDiscount: number;
}

export interface OrderResponse {
    id: number;
    orderId: string;
    status: OrderStatus;
    originalSubtotal: number;
    promotionDiscount: number;
    couponDiscount: number;
    subtotal: number;
    shippingCost: number;
    total: number;
    stockReservationExpiresAt: string;
    checkoutUrl: string;
    createdAt: string; // ISO, ex.: "2026-12-23T14:30:00"
    orderItems: OrderItemResponse[];
    coupon: Coupon | null;
}

export interface OrderAddressResponse {
    id: number;
    zipCode: string;
    street: string;
    number: string;
    complement: string | null;
    neighborhood: string;
    city: string;
    state: string;
}

export interface OrderShippingResponse {
    id: number;
    carrierName: string;
    carrierLogo: string | null;
    serviceName: string;
    shippingCost: number;
    deliveryTime: number;
}

export interface OrderDetailsResponse extends OrderResponse {
    address: OrderAddressResponse | null;
    shipping: OrderShippingResponse | null;
    shipmentEvent: ShipmentEventResponse | null; // sempre o último evento
}

export interface OrderCheckoutResponse {
    order: OrderResponse;
    checkoutUrl: string; // página de pagamento da Stripe
}
