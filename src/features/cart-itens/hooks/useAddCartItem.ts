import { useMutation } from "@tanstack/react-query";
import { addCartItem } from "../services/CartService";


export function useAddCartItem() {
    return useMutation({
        mutationFn: addCartItem
    });
}