import { useInfiniteQuery } from "@tanstack/react-query";
import { getRecentProducts, RECENT_PRODUCTS_PAGE_SIZE } from "../services/ProductService";


export const recentProductsQueryKey = ["products", "recent"] as const;

export function useRecentProducts() {
    return useInfiniteQuery({
        queryKey: recentProductsQueryKey,
        queryFn: ({ pageParam }) => getRecentProducts(pageParam, RECENT_PRODUCTS_PAGE_SIZE),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ? undefined : lastPage.number + 1
    });
}