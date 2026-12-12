import { api } from "../../../lib/axios";
import type { OrderCheckoutResponse, OrderRequest } from "../types/OrderTypes";



export async function createOrder(payload: OrderRequest): Promise<OrderCheckoutResponse> {
    const { data } = await api.post<OrderCheckoutResponse>("/api/order", payload);
    return data;
}