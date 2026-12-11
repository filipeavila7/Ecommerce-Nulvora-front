
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiMinus, FiPlus } from "react-icons/fi";

import { getApiErrorMessage } from "../../../lib/apiError";
import type { ProductVariant } from "../../product/services/ProductService";
import { useToast } from "../../../context/ToastContext";
import { useAddCartItem } from "../hooks/useAddCartItem";



type AddToCartProps = {
    variant: ProductVariant | null;
};

// Use com key={variant.id}: a quantidade volta para 1 quando a variante muda
function AddToCart({ variant }: AddToCartProps) {
    const { showToast } = useToast();
    const { mutate, isPending } = useAddCartItem();
    const navigate = useNavigate();

    const [quantity, setQuantity] = useState(1);

    const stock = variant?.stockQuantity ?? 0;
    const canBuy = variant !== null && stock > 0;

    function handleAdd() {
        if (!variant) return;

        mutate(
            { productVariantId: variant.id, quantity },
            {
                onSuccess: () => {
                    showToast("success", "Produto adicionado ao carrinho!");
                },
                onError: (error) => {
                    showToast("error", getApiErrorMessage(error));
                }
            }
        );
    }

    function handleBuyNow() {
        if (!variant || !canBuy) return;

        navigate("/checkout", {
            state: {
                items: [
                    {
                        productVariantId: variant.id,
                        quantity
                    }
                ]
            }
        });
    }

    function getLabel() {
        if (isPending) return "Adicionando...";
        if (!variant) return "Indisponível";
        if (stock <= 0) return "Sem estoque";
        return "Adicionar ao carrinho";
    }

    return (
        <div className="add-to-cart">
            <div className="quantity" role="group" aria-label="Quantidade">
                <button
                    type="button"
                    className="quantity__button"
                    onClick={() => setQuantity((q) => q - 1)}
                    disabled={!canBuy || quantity <= 1}
                    aria-label="Diminuir quantidade"
                >
                    <FiMinus size={16} aria-hidden="true" />
                </button>

                <span className="quantity__value" aria-live="polite">
                    {quantity}
                </span>

                <button
                    type="button"
                    className="quantity__button"
                    onClick={() => setQuantity((q) => q + 1)}
                    disabled={!canBuy || quantity >= stock}
                    aria-label="Aumentar quantidade"
                >
                    <FiPlus size={16} aria-hidden="true" />
                </button>
            </div>

            <div className="add-to-cart__actions">
                <button
                    type="button"
                    className="add-to-cart__submit"
                    onClick={handleAdd}
                    disabled={!canBuy || isPending}
                >
                    {getLabel()}
                </button>

                <button
                    type="button"
                    className="add-to-cart__buy"
                    onClick={handleBuyNow}
                    disabled={!canBuy || isPending}
                >
                    Comprar agora
                </button>
            </div>
        </div>
    );
}

export default AddToCart;
