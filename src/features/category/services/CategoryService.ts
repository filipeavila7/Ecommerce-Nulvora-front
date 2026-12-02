import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { CategoryResponse } from "../types/CategoryResponse";

export const CATEGORIES_PAGE_SIZE = 5;

export async function getCategories(
    page = 0,
    size = CATEGORIES_PAGE_SIZE
): Promise<PageResponse<CategoryResponse>> {
    const { data } = await api.get<PageResponse<CategoryResponse>>("/api/category", {
        params: { page, size }
    });

    return data;
}
