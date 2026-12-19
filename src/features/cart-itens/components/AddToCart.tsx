import { useState } from "react";
import { FiMinus, FiPlus } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import { getApiErrorMessage } from "../../../lib/apiError";

import type { CheckoutLocationState } from "../../checkout/services/CheckoutService";
import type { ProductVariant } from "../../product/services/ProductService";

import { useToast } from "../../../context/ToastContext";
import { useAddCartItem } from "../hooks/useAddCartItem";
import WishlistButton from "../../wishlist/components/WishlistButton";


type AddToCartProps = {
    productId: number;
    isInWishlist: boolean;
    variant: ProductVariant | null;
};

// Use com key={variant.id}: a quantidade volta para 1 quando a variante muda
function AddToCart({ productId, isInWishlist, variant }: AddToCartProps) {
    const navigate = useNavigate();
    const { showToast } = useToast();
    const { mutate, isPending } = useAddCartItem();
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

    // Leva para o checkout com a variante e a quantidade escolhidas
    function handleBuy() {
        if (!variant) return;

        const image = variant.productImgs.find((img) => img.primary) ?? variant.productImgs[0];

        const state: CheckoutLocationState = {
            items: [{ productVariantId: variant.id, quantity }],
            display: {
                [variant.id]: { name: variant.name, imageUrl: image?.imageUrl ?? null }
            }
        };

        navigate("/checkout", { state });
    }

    function getAddLabel() {
        if (isPending) return "Adicionando...";
        if (!variant) return "Indisponível";
        if (stock <= 0) return "Sem estoque";
        return "Adicionar ao carrinho";
    }

    console.log("Product ID:", productId);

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

            <button
                type="button"
                className="add-to-cart__submit"
                onClick={handleAdd}
                disabled={!canBuy || isPending}
            >
                {getAddLabel()}
            </button>

            <button
                type="button"
                className="add-to-cart__buy"
                onClick={handleBuy}
                disabled={!canBuy}
            >
                Comprar agora
            </button>

            <WishlistButton productId={productId} isInWishlist={isInWishlist} />
        </div>
    );
}

export default AddToCart;