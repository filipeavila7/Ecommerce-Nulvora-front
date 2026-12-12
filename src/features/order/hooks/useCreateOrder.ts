import { useMutation } from "@tanstack/react-query";
import { createOrder } from "../services/OrderService";


export function useCreateOrder() {
    return useMutation({
        mutationFn: createOrder
    });
}