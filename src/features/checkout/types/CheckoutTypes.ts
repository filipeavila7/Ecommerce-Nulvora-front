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

export interface AddressResponse {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    complement: string | null;
}

export interface ShippingOptionResponse {
    id: number;
    name: string;
    company: string;
    companyPicture: string | null;
    price: number;
    deliveryTime: number; // dias
}

export interface CheckoutShippingResponse {
    address: AddressResponse | null;
    shipping: ShippingOptionResponse | null;
}

export interface CheckoutResponse {
    items: CheckoutItemResponse[];
    originalSubtotal: number;
    promotionDiscount: number;
    subtotal: number;
    couponDiscount: number;
    shippingCost: number;
    total: number;
    checkoutShippingResponse: CheckoutShippingResponse | null;
}