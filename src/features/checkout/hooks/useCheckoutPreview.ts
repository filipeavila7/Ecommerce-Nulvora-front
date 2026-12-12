import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { getCheckoutPreview } from "../services/CheckoutService";
import type { CheckoutItemRequest } from "../types/CheckoutTypes";


// Recalcula o preview sempre que os itens ou o cupom mudam
export function useCheckoutPreview(items: CheckoutItemRequest[], couponCode: string | null) {
    return useQuery({
        queryKey: ["checkout", "preview", items, couponCode],
        queryFn: () => getCheckoutPreview({ items, couponCode }),
        enabled: items.length > 0,
        staleTime: 0, // preço e desconto precisam estar sempre atualizados
        retry: false,
        placeholderData: keepPreviousData // evita a tela piscar ao trocar de cupom
    });
}