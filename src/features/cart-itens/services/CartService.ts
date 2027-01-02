import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";


export interface CartItemRequest {
    productVariantId: number;
    quantity: number;
}

export interface CartItemSelectionRequest {
    selected: boolean;
}

export type CartItemUnavailableReason = "OUT_OF_STOCK" | "INACTIVE";

export interface ProductVariantCartResponse {
    id: number;
    productName: string;
    variantName: string;
    originalPrice: number;
    price: number;
    variantImgPrimary: string | null;
}

export interface CartItemResponse {
    id: number;
    productVariant: ProductVariantCartResponse;
    quantity: number;
    subtotal: number;
    available: boolean;
    originalSubtotal: number;
    selected: boolean
    unavailableReason: CartItemUnavailableReason | null;
}

export interface UpdateCartItemRequest {
    quantity: number;
}

type CartItemsResponse = CartItemResponse[] | PageResponse<CartItemResponse>;

export async function addCartItem(payload: CartItemRequest): Promise<void> {
    await api.post("/api/cart-item", payload);
}

export async function getCartItems(): Promise<CartItemResponse[]> {
    const { data } = await api.get<CartItemsResponse>("/api/cart-item");

    // aceita lista simples ou Page do Spring
    return Array.isArray(data) ? data : data.content;
}

export async function getCartQuantity(): Promise<number> {
    const { data } = await api.get<number>("/api/cart-item/items/quantity");
    return data;
}

export async function updateCartItemQuantity(cartItemId: number, quantity: number): Promise<void> {
    const body: UpdateCartItemRequest = { quantity };
    await api.patch(`/api/cart-item/${cartItemId}`, body);
}

export async function removeCartItem(cartItemId: number): Promise<void> {
    await api.delete(`/api/cart-item/items/${cartItemId}`);
}

export async function updateCartItemSelection(
    cartItemId: number,
    selected: boolean
): Promise<void> {
    const body: CartItemSelectionRequest = { selected };
    await api.patch(`/api/cart-item/items/${cartItemId}/selection`, body);
}

export async function updateAllCartItemsSelection(selected: boolean): Promise<void> {
    await api.patch("/api/cart-item/selection", { selected });
}