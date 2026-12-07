import { useInfiniteQuery } from "@tanstack/react-query";
import { getPromotionProducts } from "../services/ProductPromotionsService";


export const promotionProductsQueryKey = ["products", "promotions"] as const;

export function usePromotionProducts() {
    return useInfiniteQuery({
        queryKey: promotionProductsQueryKey,
        queryFn: ({ pageParam }) => getPromotionProducts(pageParam),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ? undefined : lastPage.number + 1
    });
}