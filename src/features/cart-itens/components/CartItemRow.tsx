import { FiImage, FiMinus, FiPlus, FiTrash2 } from "react-icons/fi";
import { formatPrice } from "../../../lib/formatPrice";

import type { CartItemResponse, CartItemUnavailableReason } from "../services/CartService";
import { useRemoveCartItem, useUpdateCartItemQuantity, useUpdateCartItemSelection } from "../hooks/useCartItemMutations";

type CartItemRowProps = {
    item: CartItemResponse;

};

const reasonText: Record<CartItemUnavailableReason, string> = {
    OUT_OF_STOCK: "Sem estoque",
    INACTIVE: "Produto indisponível"
};



function CartItemRow({ item }: CartItemRowProps) {
    const { productVariant, quantity, subtotal, available, originalSubtotal, unavailableReason } = item;

    const updateSelection = useUpdateCartItemSelection();

    function toggleSelection() {
        updateSelection.mutate({
            cartItemId: item.id,
            selected: !item.selected
        });
    }

    const update = useUpdateCartItemQuantity();
    const remove = useRemoveCartItem();

    const busy = update.isPending || remove.isPending;

    function changeQuantity(newQuantity: number) {
        update.mutate({ cartItemId: item.id, quantity: newQuantity });
    }

    return (
        <li className={`cart-item${available ? "" : " cart-item--unavailable"}`}>
            <input
                type="checkbox"
                className="cart-item__check"
                checked={item.selected}
                disabled={!available || updateSelection.isPending}
                onChange={toggleSelection}
                aria-label={`Selecionar ${productVariant.productName}`}
            />

            <div className="cart-item__media">
                {productVariant.variantImgPrimary ? (
                    <img src={productVariant.variantImgPrimary} alt="" loading="lazy" />
                ) : (
                    <FiImage size={26} aria-hidden="true" />
                )}
            </div>

            <div className="cart-item__info">
                <p className="cart-item__name">{productVariant.productName}</p>
                <p className="cart-item__variant">{productVariant.variantName}</p>
                <p className="cart-item__price">{formatPrice(productVariant.price)} cada</p>

                {!available && (
                    <p className="cart-item__reason">
                        {unavailableReason ? reasonText[unavailableReason] : "Indisponível"}
                    </p>
                )}

                <div className="cart-item__actions">
                    <div className="cart-qty" role="group" aria-label="Quantidade">
                        <button
                            type="button"
                            className="cart-qty__button"
                            onClick={() => changeQuantity(quantity - 1)}
                            disabled={!available || busy || quantity <= 1}
                            aria-label="Diminuir quantidade"
                        >
                            <FiMinus size={14} aria-hidden="true" />
                        </button>

                        <span className="cart-qty__value" aria-live="polite">
                            {quantity}
                        </span>

                        <button
                            type="button"
                            className="cart-qty__button"
                            onClick={() => changeQuantity(quantity + 1)}
                            disabled={!available || busy}
                            aria-label="Aumentar quantidade"
                        >
                            <FiPlus size={14} aria-hidden="true" />
                        </button>
                    </div>

                    <button
                        type="button"
                        className="cart-item__remove"
                        onClick={() => remove.mutate(item.id)}
                        disabled={busy}
                    >
                        <FiTrash2 size={14} aria-hidden="true" />
                        Remover
                    </button>
                </div>
            </div>
            <div className="cart-item__box">
                {productVariant.originalPrice > productVariant.price && (
                    <p className="cart-item__originalsubtotal">
                        {formatPrice(originalSubtotal)}
                    </p>
                )}

                <p className="cart-item__subtotal">
                    {formatPrice(subtotal)}
                </p>

            </div>

        </li>
    );
}

export default CartItemRow;