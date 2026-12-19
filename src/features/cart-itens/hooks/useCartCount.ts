import { useQuery } from "@tanstack/react-query";
import { tokenStorage } from "../../../lib/tokenStorage";
import { getCartQuantity } from "../services/CartService";
import { cartQueryKeys } from "./cartQueryKeys";

// Sem login não há carrinho: a requisição nem é feita
export function useCartCount() {
    return useQuery({
        queryKey: cartQueryKeys.count,
        queryFn: getCartQuantity,
        enabled: tokenStorage.getToken() !== null
    });
}