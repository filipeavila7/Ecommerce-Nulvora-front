

// Datas chegam como "dd/MM/yyyy HH:mm:ss"
export interface Coupon {
    id: number;
    code: string;
    description: string | null;
    couponType: string;   // ARRUMAR ISSO AQUI E AJUSTAR PARA O ENUM QUE A API RETORNA 
    discountType: string; // ex.: percentual ou valor fixo
    discountValue: number;
    minOrderValue: number | null;
    startAt: string;
    expireAt: string;
    createdAt: string;
    maxUsagePerUser: number | null;
    activate: boolean;
}

// O campo "user" da API não é usado na tela, por isso não foi tipado
export interface UserCoupon {
    id: number;
    usageLimit: number | null; // null = sem limite
    usageCount: number;
    assignedAt: string;
    coupon: Coupon;
}
