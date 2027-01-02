import { useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useToast } from "../../../context/ToastContext";
import { getApiErrorMessage } from "../../../lib/apiError";
import { createAddress, getAddress, getAddresses, getZipCode, updateAddress } from "../services/AddressService";
import type { AddressRequest, PutAddressRequest } from "../types/AddressTypes";


export function useAddresses() {
    return useInfiniteQuery({
        queryKey: ["addresses", "list"],
        queryFn: ({ pageParam }) => getAddresses(pageParam),
        initialPageParam: 0,
        getNextPageParam: (last) => (last.last ? undefined : last.number + 1)
    });
}

export function useAddress(addressId: number | null) {
    return useQuery({
        queryKey: ["addresses", "details", addressId],
        queryFn: () => getAddress(addressId as number),
        enabled: addressId !== null,
        staleTime: 0
    });
}

// só consulta quando os 8 dígitos estão completos
export function useZipCode(digits: string) {
    return useQuery({
        queryKey: ["zipcode", digits],
        queryFn: () => getZipCode(digits),
        enabled: digits.length === 8
    });
}

type SaveVariables =
    | { addressId: null; body: AddressRequest }
    | { addressId: number; body: PutAddressRequest };

export function useSaveAddress() {
    const queryClient = useQueryClient();
    const { showToast } = useToast();

    return useMutation({
        mutationFn: (variables: SaveVariables) =>
            variables.addressId === null
                ? createAddress(variables.body)
                : updateAddress(variables.addressId, variables.body),
        onSuccess: () => {
            showToast("success", "Endereço salvo com sucesso!");
            queryClient.invalidateQueries({ queryKey: ["addresses"] });
            queryClient.invalidateQueries({ queryKey: ["checkout"] }); // o frete depende do endereço
        },
        onError: (error) => showToast("error", getApiErrorMessage(error))
    });
}