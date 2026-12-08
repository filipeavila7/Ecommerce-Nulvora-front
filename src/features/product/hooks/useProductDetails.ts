import { useQuery } from "@tanstack/react-query";
import { getProductDetails } from "../services/ProductService";


export const productDetailsQueryKey = (productId: number) =>
    ["products", "details", productId] as const;

// productId undefined = id inválido na URL: a requisição não é feita
export function useProductDetails(productId: number | undefined) {
    return useQuery({
        queryKey: productDetailsQueryKey(productId ?? 0),
        queryFn: () => getProductDetails(productId as number),
        enabled: productId !== undefined
    });
}