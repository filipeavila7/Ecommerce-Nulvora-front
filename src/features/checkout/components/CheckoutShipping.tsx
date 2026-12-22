import { useState } from "react";
import { FiChevronDown, FiMapPin, FiTruck } from "react-icons/fi";
import { Link } from "react-router-dom";
import { formatPrice } from "../../../lib/formatPrice";


import "../styles/checkout-shipping.css";
import type { CheckoutShippingResponse } from "../types/CheckoutTypes";

type CheckoutShippingProps = {
    data: CheckoutShippingResponse | null;
};

// rota futura de endereços (a mesma da sidebar)
const ADDRESS_ROUTE = "/enderecos";

const formatZipCode = (zipCode: string) => zipCode.replace(/^(\d{5})(\d{3})$/, "$1-$2");

function CheckoutShipping({ data }: CheckoutShippingProps) {
    const [expanded, setExpanded] = useState(false);
    const [failedLogo, setFailedLogo] = useState<string | null>(null);

    const address = data?.address;
    const shipping = data?.shipping;
    const logo = shipping?.companyPicture;

    return (
        <section className="shipping" aria-labelledby="shipping-title">
            <h2 id="shipping-title" className="shipping__title">
                Entrega
            </h2>

            <div className="shipping__section">
                <div className="shipping__section-header">
                    <p className="shipping__label">
                        <FiMapPin size={14} aria-hidden="true" />
                        Endereço
                    </p>
                    <Link to={ADDRESS_ROUTE} className="shipping__edit">
                        {address ? "Alterar" : "Adicionar"}
                    </Link>
                </div>

                {address ? (
                    <>
                        <p className="shipping__street">
                            {address.street}, {address.number}
                        </p>

                        <div
                            id="shipping-address-details"
                            className={`shipping__details${expanded ? " shipping__details--open" : ""}`}
                        >
                            <div className="shipping__details-inner">
                                {address.complement && <p>{address.complement}</p>}
                                <p>{address.neighborhood}</p>
                                <p>
                                    {address.city} - {address.state}
                                </p>
                                <p>CEP {formatZipCode(address.zipCode)}</p>
                            </div>
                        </div>

                        <button
                            type="button"
                            className="shipping__toggle"
                            onClick={() => setExpanded((value) => !value)}
                            aria-expanded={expanded}
                            aria-controls="shipping-address-details"
                        >
                            {expanded ? "Mostrar menos" : "Mostrar mais"}
                            <FiChevronDown size={14} aria-hidden="true" />
                        </button>
                    </>
                ) : (
                    <p className="shipping__empty">Nenhum endereço selecionado.</p>
                )}
            </div>

            <div className="shipping__section">
                <p className="shipping__label">
                    <FiTruck size={14} aria-hidden="true" />
                    Frete
                </p>

                {shipping ? (
                    <div className="shipping__option">
                        <span className="shipping__logo">
                            {logo && failedLogo !== logo ? (
                                <img src={logo} alt={shipping.company} onError={() => setFailedLogo(logo)} />
                            ) : (
                                <FiTruck size={22} aria-hidden="true" />
                            )}
                        </span>

                        <span className="shipping__info">
                            <span className="shipping__name">{shipping.name}</span>
                            <span className="shipping__company">{shipping.company}</span>
                            <span className="shipping__time">
                                Entrega em até {shipping.deliveryTime}{" "}
                                {shipping.deliveryTime === 1 ? "dia útil" : "dias úteis"}
                            </span>
                        </span>

                        <span className="shipping__price">
                            {shipping.price > 0 ? formatPrice(shipping.price) : "Grátis"}
                        </span>
                    </div>
                ) : (
                    <p className="shipping__empty">Frete indisponível no momento.</p>
                )}
            </div>
        </section>
    );
}

export default CheckoutShipping;