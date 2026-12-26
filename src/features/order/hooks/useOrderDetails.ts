import { useQuery } from "@tanstack/react-query";
import { getOrderDetails } from "../services/OrderService";


export function useOrderDetails(orderId: string | undefined) {
    return useQuery({
        queryKey: ["orders", "details", orderId],
        queryFn: () => getOrderDetails(orderId as string),
        enabled: Boolean(orderId),
        staleTime: 0 // o status muda (pagamento, envio, expiração)
    });
}