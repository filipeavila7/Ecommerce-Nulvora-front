import { Link } from "react-router-dom";
import type { CheckoutShippingResponse } from "../types/CheckoutTypes";
import DeliveryCard from "../../order/components/DeliveryCard";


type CheckoutShippingProps = {
    data: CheckoutShippingResponse | null;
};

// rota futura de endereços (a mesma da sidebar)
const ADDRESS_ROUTE = "/enderecos";

function CheckoutShipping({ data }: CheckoutShippingProps) {
    const shipping = data?.shipping;

    return (
        <DeliveryCard
            address={data?.address}
            shipping={
                shipping
                    ? {
                          name: shipping.name,
                          company: shipping.company,
                          logo: shipping.companyPicture,
                          price: shipping.price,
                          deliveryTime: shipping.deliveryTime
                      }
                    : null
            }
            addressAction={
                <Link to={ADDRESS_ROUTE} className="shipping__edit">
                    {data?.address ? "Alterar" : "Adicionar"}
                </Link>
            }
        />
    );
}

export default CheckoutShipping;