import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { ProductSummary } from "../types/ProductSummary";

export interface AttributeOption {
    id: number;
    value: string;

}

export interface ProductAttribute {
    id: number;
    name: string;
    options: AttributeOption[];
}

export interface ProductImg {
    id: number;
    imageUrl: string;
    primary: boolean;
}

export interface ProductVariantAttribute {
    attributeName: string;
    optionName: string;
}

export interface ProductVariant {
    id: number;
    name: string;
    sku: string;

    originalPrice: number;
    finalPrice: number;
    discountPercentage: number | null;

    stockQuantity: number;
    isDefault: boolean;
    active: boolean;

    productImgs: ProductImg[];
    attributes: ProductVariantAttribute[];
}

export interface ProductDetails {
    id: number;
    name: string;
    totalSales: number;
    description: string;
    categoryName: string;
    createdAt: string; // "dd/MM/yyyy HH:mm:ss"
    productAttributes: ProductAttribute[];
    productVariants: ProductVariant[];
    isInWishlist : boolean
}

export async function getProductDetails(productId: number): Promise<ProductDetails> {
    const { data } = await api.get<ProductDetails>(`/api/product/${productId}`);
    return data;
}

export const RECENT_PRODUCTS_PAGE_SIZE = 10;


export async function getRecentProducts(
    page = 0,
    size = RECENT_PRODUCTS_PAGE_SIZE
): Promise<PageResponse<ProductSummary>> {
    const { data } = await api.get<PageResponse<ProductSummary>>("/api/product/recent", {
        params: { page, size }
    });

    return data;
}
