import { formatPrice } from "../../../lib/formatPrice";

type CartSummaryProps = {
    selectedUnits: number;
    subtotal: number;
    hasUnavailable: boolean;
    originalSubtotal: number;
    onCheckout: () => void;
};

function CartSummary({ selectedUnits, subtotal, hasUnavailable, onCheckout, originalSubtotal }: CartSummaryProps) {
    return (
        <aside className="cart-summary" aria-label="Resumo do carrinho">
            <h2 className="cart-summary__title">Resumo</h2>

            <dl className="cart-summary__rows">
                <div className="cart-summary__row">
                    <dt>Itens selecionados</dt>
                    <dd>{selectedUnits}</dd>
                </div>
            </dl>

            <div className="cart-summary__total">
                <span>Subtotal</span>

                <div className="cart-summary__values">
                    <strong className="orignal-sub">{formatPrice(originalSubtotal)}</strong>
                    <strong>{formatPrice(subtotal)}</strong>
                </div>
                
            </div>

            <button
                type="button"
                className="cart-summary__submit"
                onClick={onCheckout}
                disabled={selectedUnits === 0}
            >
                {selectedUnits === 0 ? "Selecione um item" : "Finalizar compra"}
            </button>

            <p className="cart-summary__note">
                Cupons, promoções e frete são calculados na próxima etapa.
            </p>

            {hasUnavailable && (
                <p className="cart-summary__note cart-summary__note--warning">
                    Itens indisponíveis não entram na compra.
                </p>
            )}
        </aside>
    );
}

export default CartSummary;