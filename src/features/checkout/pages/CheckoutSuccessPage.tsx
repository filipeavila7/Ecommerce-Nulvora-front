import { FiCheck } from "react-icons/fi";
import { Link } from "react-router-dom";

import "../styles/checkout-success.css";

function CheckoutSuccessPage() {
    return (
        <section className="success" aria-labelledby="success-title">
            <div className="success__card">
                <span className="success__icon" aria-hidden="true">
                    <FiCheck size={40} />
                </span>

                <p className="success__eyebrow">Pedido realizado</p>
                <h1 id="success-title" className="success__title">
                    Pagamento realizado!
                </h1>
                <p className="success__text">
                    Recebemos o seu pagamento. Em breve você receberá os detalhes do pedido.
                </p>

                <div className="success__actions">
                    <Link to="/" className="success__button">
                        Continuar comprando
                    </Link>
                    {/* TODO: <Link to="/pedidos"> quando a página de pedidos existir */}
                </div>
            </div>
        </section>
    );
}

export default CheckoutSuccessPage;