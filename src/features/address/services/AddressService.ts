import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { AddressRequest, AddressResponse, PutAddressRequest, ViaCepResponse } from "../types/AddressTypes";




export async function getZipCode(zipCode: string): Promise<ViaCepResponse> {
    const { data } = await api.get<ViaCepResponse>(`/api/address/zipcode/${zipCode}`);
    return data;
}

export async function getAddresses(page = 0, size = 10): Promise<PageResponse<AddressResponse>> {
    const { data } = await api.get<PageResponse<AddressResponse>>("/api/address", { params: { page, size } });
    return data;
}

export async function getAddress(addressId: number): Promise<AddressResponse> {
    const { data } = await api.get<AddressResponse>(`/api/address/${addressId}`);
    return data;
}

export async function createAddress(body: AddressRequest): Promise<AddressResponse> {
    const { data } = await api.post<AddressResponse>("/api/address", body);
    return data;
}

export async function updateAddress(addressId: number, body: PutAddressRequest): Promise<AddressResponse> {
    const { data } = await api.put<AddressResponse>(`/api/address/${addressId}`, body);
    return data;
}