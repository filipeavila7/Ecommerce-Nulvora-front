import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCartItem } from "../services/CartService";
import { cartQueryKeys } from "./cartQueryKeys";

export function useAddCartItem() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: addCartItem,
        // atualiza a contagem da NavBar e a lista do carrinho
        onSuccess: () => queryClient.invalidateQueries({ queryKey: cartQueryKeys.all })
    });
}