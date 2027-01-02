export interface AddressResponse {
    id: number; // precisa ser adicionado no record do backend
    defaultAddress?: boolean; // idem (opcional, só para marcar o padrão)
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    complement: string | null;
}

export interface ViaCepResponse {
    cep: string | null;
    logradouro: string | null;
    complemento: string | null;
    bairro: string | null;
    localidade: string | null;
    uf: string | null;
    erro: boolean | null;
}

export interface AddressRequest {
    street: string;
    number: string;
    neighborhood: string;
    city: string;
    state: string;
    zipCode: string;
    complement: string;
}

export type PutAddressRequest = Partial<AddressRequest> & { defaultAddress?: boolean };
