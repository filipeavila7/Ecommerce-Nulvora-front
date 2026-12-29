import { useQuery } from "@tanstack/react-query";
import { getShipmentEvents } from "../services/ShipmentEventService";


export function useShipmentEvents(orderId: string | undefined) {
    return useQuery({
        queryKey: ["shipment-events", orderId],
        queryFn: () => getShipmentEvents(orderId as string),
        enabled: Boolean(orderId),
        staleTime: 0 // sempre busca as atualizações mais recentes
    });
}