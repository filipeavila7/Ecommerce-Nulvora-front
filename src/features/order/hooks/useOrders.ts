import { useInfiniteQuery } from "@tanstack/react-query";
import { ORDERS_PAGE_SIZE, getOrders } from "../services/OrderService";
import type { OrderStatus } from "../types/OrderTypes";


export function useOrders(status: OrderStatus | null) {
    return useInfiniteQuery({
        queryKey: ["orders", status ?? "ALL"],
        queryFn: ({ pageParam }) => getOrders(status, pageParam, ORDERS_PAGE_SIZE),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ? undefined : lastPage.number + 1,
        staleTime: 0 // o status de um pedido pode mudar a qualquer momento
    });
}