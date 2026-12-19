import { api } from "../../../lib/axios";


export async function addWishListItem(productId: number): Promise<void> {
    await api.post(`/api/wish-list-item/${productId}`);
}

export async function removeWishListItem(productId: number): Promise<void> {
    await api.delete(`/api/wish-list-item/product/${productId}`);
}