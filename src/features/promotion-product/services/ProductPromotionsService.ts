import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { ProductSummary } from "../../product/types/ProductSummary";


export const PROMOTIONS_PAGE_SIZE = 12;

export async function getPromotionProducts(
    page = 0,
    size = PROMOTIONS_PAGE_SIZE
): Promise<PageResponse<ProductSummary>> {
    const { data } = await api.get<PageResponse<ProductSummary>>(
        "/api/promotion-product/promotions",
        { params: { page, size } }
    );

    return data;
}
