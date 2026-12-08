import { api } from "../../../lib/axios";
import type { CartItemRequest } from "../types/CartItemRequest";



export async function addCartItem(payload: CartItemRequest): Promise<void> {
    await api.post("/api/cart-item", payload);
}