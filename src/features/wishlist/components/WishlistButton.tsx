import { useState } from "react";
import { FiHeart } from "react-icons/fi";


import "../styles/wishlist-button.css";
import { useWishlistToggle } from "../hooks/useWishlistToggle";

type WishlistButtonProps = {
    productId: number;
    isInWishlist: boolean;
};

function WishlistButton({ productId, isInWishlist }: WishlistButtonProps) {
    const { toggle, isPending } = useWishlistToggle(productId, isInWishlist);

    // A animação só toca ao adicionar (não toda vez que a página abre com o produto salvo)
    const [animating, setAnimating] = useState(false);

    function handleClick() {
        if (!isInWishlist) setAnimating(true);
        toggle();
    }

    const label = isInWishlist ? "Remover da lista de desejos" : "Adicionar à lista de desejos";

    return (
        <button
            type="button"
            className={`wishlist-button${isInWishlist ? " wishlist-button--active" : ""}`}
            onClick={handleClick}
            disabled={isPending}
            aria-pressed={isInWishlist}
            aria-label={label}
            title={label}
        >
            <span
                className={`wishlist-button__icon${animating ? " wishlist-button__icon--pop" : ""}`}
                onAnimationEnd={() => setAnimating(false)}
            >
                <FiHeart size={20} aria-hidden="true" />
            </span>

            {animating && (
                <span className="wishlist-button__burst" aria-hidden="true">
                    <span className="wishlist-button__ring" />
                    <i className="wishlist-button__spark" />
                    <i className="wishlist-button__spark" />
                    <i className="wishlist-button__spark" />
                    <i className="wishlist-button__spark" />
                    <i className="wishlist-button__spark" />
                    <i className="wishlist-button__spark" />
                </span>
            )}
        </button>
    );
}

export default WishlistButton;