import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../../context/ToastContext";
import { getApiErrorMessage } from "../../../lib/apiError";
import { productDetailsQueryKey } from "../../product/hooks/useProductDetails";
import type { ProductDetails } from "../../product/services/ProductService";
import { addWishListItem, removeWishListItem } from "../services/WishListItemService";


// Adiciona ou remove o produto da lista de desejos.
// O coração muda na hora (atualização otimista no cache dos detalhes do produto)
// e volta ao estado anterior se a API falhar.
export function useWishlistToggle(productId: number, isInWishlist: boolean) {
    const queryClient = useQueryClient();
    const { showToast } = useToast();
    const queryKey = productDetailsQueryKey(productId);

    const mutation = useMutation({
        mutationFn: (shouldAdd: boolean) =>
            shouldAdd ? addWishListItem(productId) : removeWishListItem(productId),

        onMutate: async (shouldAdd) => {
            await queryClient.cancelQueries({ queryKey });

            const previous = queryClient.getQueryData<ProductDetails>(queryKey);

            queryClient.setQueryData<ProductDetails>(queryKey, (old) =>
                old ? { ...old, isInWishlist: shouldAdd } : old
            );

            return { previous };
        },

        onError: (error, _shouldAdd, context) => {
            if (context?.previous) {
                queryClient.setQueryData(queryKey, context.previous);
            }
            showToast("error", getApiErrorMessage(error));
        },

        onSuccess: (_data, shouldAdd) => {
            showToast(
                "success",
                shouldAdd
                    ? "Produto adicionado à lista de desejos!"
                    : "Produto removido da lista de desejos."
            );
        }
    });

    return {
        toggle: () => mutation.mutate(!isInWishlist),
        isPending: mutation.isPending
    };
}