import { useQuery } from "@tanstack/react-query";
import { getCartItems } from "../services/CartService";
import { cartQueryKeys } from "./cartQueryKeys";

export function useCartItems() {
    return useQuery({
        queryKey: cartQueryKeys.items,
        queryFn: getCartItems,
        staleTime: 0 // preço e estoque precisam estar atualizados ao abrir o carrinho
    });
}