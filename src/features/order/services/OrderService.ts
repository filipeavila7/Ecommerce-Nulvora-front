import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { OrderCheckoutResponse, OrderDetailsResponse, OrderRequest, OrderResponse, OrderStatus } from "../types/OrderTypes";



export async function createOrder(payload: OrderRequest): Promise<OrderCheckoutResponse> {
    const { data } = await api.post<OrderCheckoutResponse>("/api/order", payload);
    return data;
}

export const ORDERS_PAGE_SIZE = 10;

// status null = todos os pedidos (o parâmetro nem é enviado)
export async function getOrders(
    status: OrderStatus | null,
    page = 0,
    size = ORDERS_PAGE_SIZE
): Promise<PageResponse<OrderResponse>> {
    const { data } = await api.get<PageResponse<OrderResponse>>("/api/order", {
        params: {
            status: status ?? undefined,
            page,
            size,
            sort: "createdAt,desc" // mais recentes primeiro
        }
    });

    return data;
}


export async function getOrderDetails(orderId: string): Promise<OrderDetailsResponse> {
    const { data } = await api.get<OrderDetailsResponse>(`/api/order/${orderId}`);
    return data;
}