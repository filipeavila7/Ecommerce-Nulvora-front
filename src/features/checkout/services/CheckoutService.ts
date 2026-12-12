import { api } from "../../../lib/axios";
import type { CheckoutItemRequest, CheckoutRequest, CheckoutResponse } from "../types/CheckoutTypes";



// O preview não devolve nome nem imagem: a tela anterior manda isso junto na navegação
export interface CheckoutItemDisplay {
    name: string;
    imageUrl: string | null;
}

export interface CheckoutLocationState {
    items: CheckoutItemRequest[];
    display?: Record<number, CheckoutItemDisplay>; // productVariantId -> dados de exibição
}

export async function getCheckoutPreview(payload: CheckoutRequest): Promise<CheckoutResponse> {
    const { data } = await api.post<CheckoutResponse>("/api/checkout/preview", payload);
    return data;
}