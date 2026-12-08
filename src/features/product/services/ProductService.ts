import { api } from "../../../lib/axios";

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
    description: string;
    categoryName: string;
    createdAt: string; // "dd/MM/yyyy HH:mm:ss"
    productAttributes: ProductAttribute[];
    productVariants: ProductVariant[];
}

export async function getProductDetails(productId: number): Promise<ProductDetails> {
    const { data } = await api.get<ProductDetails>(`/api/product/${productId}`);
    return data;
}