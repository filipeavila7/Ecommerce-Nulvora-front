import { useInfiniteQuery } from "@tanstack/react-query";
import { CATEGORIES_PAGE_SIZE, getCategories } from "../services/CategoryService";


export const categoriesQueryKey = ["categories"] as const;

export function useCategories() {
    return useInfiniteQuery({
        queryKey: categoriesQueryKey,
        queryFn: ({ pageParam }) => getCategories(pageParam, CATEGORIES_PAGE_SIZE),
        initialPageParam: 0,
        getNextPageParam: (lastPage) =>
            lastPage.last ? undefined : lastPage.number + 1
    });
}