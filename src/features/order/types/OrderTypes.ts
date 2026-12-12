
export interface OrderItemRequest {
    productVariantId: number;
    quantity: number;
}

export interface OrderRequest {
    items: OrderItemRequest[];
    couponCode?: string | null; // opcional
}

// Só o necessário por enquanto: o restante de OrderResponse entra quando for usado
export interface OrderResponse {
    id: number;
}

export interface OrderCheckoutResponse {
    order: OrderResponse;
    checkoutUrl: string; // página de pagamento da Stripe
}