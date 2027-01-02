import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../../context/ToastContext";
import { getApiErrorMessage } from "../../../lib/apiError";
import { removeCartItem, updateAllCartItemsSelection, updateCartItemQuantity, updateCartItemSelection } from "../services/CartService";
import type { CartItemResponse } from "../services/CartService";
import { cartQueryKeys } from "./cartQueryKeys";


type UpdateQuantityVariables = {
    cartItemId: number;
    quantity: number;
};

// Troca a quantidade: a tela muda na hora e volta atrás se a API recusar (ex.: sem estoque)
export function useUpdateCartItemQuantity() {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    return useMutation({
        mutationFn: ({ cartItemId, quantity }: UpdateQuantityVariables) =>
            updateCartItemQuantity(cartItemId, quantity),

        onMutate: async ({ cartItemId, quantity }) => {
            await queryClient.cancelQueries({ queryKey: cartQueryKeys.items });

            const previous = queryClient.getQueryData<CartItemResponse[]>(cartQueryKeys.items);

            queryClient.setQueryData<CartItemResponse[]>(cartQueryKeys.items, (old) =>
                old?.map((item) =>
                    item.id === cartItemId
                        ? { ...item, quantity, subtotal: item.productVariant.price * quantity }
                        : item
                )
            );

            return { previous };
        },

        onError: (error, _variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(cartQueryKeys.items, context.previous);
            }
            showToast("error", getApiErrorMessage(error));
        },

        // sincroniza subtotal, disponibilidade e contagem com o backend
        onSettled: () => queryClient.invalidateQueries({ queryKey: cartQueryKeys.all })
    });
}

export function useRemoveCartItem() {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    return useMutation({
        mutationFn: removeCartItem,

        onSuccess: () => {
            showToast("success", "Item removido do carrinho.");
            return queryClient.invalidateQueries({ queryKey: cartQueryKeys.all });
        },

        onError: (error) => {
            showToast("error", getApiErrorMessage(error));
        }
    });
}


type UpdateSelectionVariables = {
    cartItemId: number;
    selected: boolean;
};

export function useUpdateCartItemSelection() {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    return useMutation({
        mutationFn: ({ cartItemId, selected }: UpdateSelectionVariables) =>
            updateCartItemSelection(cartItemId, selected),

        onMutate: async ({ cartItemId, selected }) => {
            await queryClient.cancelQueries({
                queryKey: cartQueryKeys.items
            });

            const previous = queryClient.getQueryData<CartItemResponse[]>(
                cartQueryKeys.items
            );

            queryClient.setQueryData<CartItemResponse[]>(
                cartQueryKeys.items,
                (old) => old?.map((item) =>
                    item.id === cartItemId
                        ? { ...item, selected }
                        : item
                )
            );

            return { previous };
        },

        onError: (error, _variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(
                    cartQueryKeys.items,
                    context.previous
                );
            }

            showToast("error", getApiErrorMessage(error));
        },

        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: cartQueryKeys.all
            })
    });
}


export function useUpdateAllCartItemsSelection() {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    return useMutation({
        mutationFn: updateAllCartItemsSelection,

        onMutate: async (selected) => {
            await queryClient.cancelQueries({
                queryKey: cartQueryKeys.items
            });

            const previous = queryClient.getQueryData<CartItemResponse[]>(
                cartQueryKeys.items
            );

            queryClient.setQueryData<CartItemResponse[]>(
                cartQueryKeys.items,
                (old) => old?.map((item) =>
                    item.available ? { ...item, selected } : item
                )
            );

            return { previous };
        },

        onError: (error, _variables, context) => {
            if (context?.previous) {
                queryClient.setQueryData(cartQueryKeys.items, context.previous);
            }

            showToast("error", getApiErrorMessage(error));
        },

        onSettled: () =>
            queryClient.invalidateQueries({
                queryKey: cartQueryKeys.all
            })
    });
}