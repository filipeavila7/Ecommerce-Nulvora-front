import { useQuery } from "@tanstack/react-query";
import { getMyCoupons } from "../services/UserCouponService";


export const myCouponsQueryKey = ["coupons", "mine"] as const;

export function useMyCoupons() {
    return useQuery({
        queryKey: myCouponsQueryKey,
        queryFn: getMyCoupons
    });
}