export interface CheckoutItemRequest {
    productVariantId: number;
    quantity: number;
}

export interface CheckoutRequest {
    items: CheckoutItemRequest[];
    couponCode: string | null;
}

export interface CheckoutItemResponse {
    productVariantId: number;
    quantity: number;
    originalPrice: number;
    finalPrice: number;
    originalSubtotal: number;
    subtotal: number;
    totalDiscount: number;
}

export interface CheckoutResponse {
    items: CheckoutItemResponse[];
    originalSubtotal: number;
    promotionDiscount: number;
    subtotal: number;
    couponDiscount: number;
    shippingCost: number;
    total: number;
}
