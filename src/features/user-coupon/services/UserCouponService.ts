import { api } from "../../../lib/axios";
import type { PageResponse } from "../../../types/PageResponse";
import type { UserCoupon } from "../types/UserCouponTypes";



type MyCouponsResponse = UserCoupon[] | PageResponse<UserCoupon>;

export async function getMyCoupons(): Promise<UserCoupon[]> {
    const { data } = await api.get<MyCouponsResponse>("/api/user-coupon/my-coupons");

    // aceita lista simples ou Page do Spring
    return Array.isArray(data) ? data : data.content;
}