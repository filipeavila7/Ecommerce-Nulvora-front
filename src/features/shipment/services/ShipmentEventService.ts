import { api } from "../../../lib/axios";
import type { ShipmentEventResponse } from "../types/ShipmentTypes";


export async function getShipmentEvents(
  orderId: string,
): Promise<ShipmentEventResponse[]> {
  const { data } = await api.get<ShipmentEventResponse[]>(
    `/api/shipment-event/${orderId}/events`,
  );
  return data;
}