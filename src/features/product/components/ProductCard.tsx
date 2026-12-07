
import { useState } from "react";
import { FiImage } from "react-icons/fi";

import "../styles/product-card.css";
import type { ProductSummary } from "../types/ProductSummary";

type ProductCardProps = {
    product: ProductSummary;
    /** Clique no card inteiro. Sem ele, o card é apenas visual. */
    onClick?: (product: ProductSummary) => void;
    /** Botão interno (ex.: adicionar ao carrinho). Só é renderizado se for informado. */
    onAction?: (product: ProductSummary) => void;
    actionLabel?: string;
};

const priceFormatter = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function ProductCard({
    product,
    onClick,
    onAction,
    actionLabel = "Adicionar ao carrinho"
}: ProductCardProps) {
    const [failedUrl, setFailedUrl] = useState<string | null>(null);
    const showImage = Boolean(product.imageUrl) && failedUrl !== product.imageUrl;

    const hasPromotion = product.promotionalPrice != null;
    const currentPrice = product.promotionalPrice ?? product.minorPrice;

    const content = (
        <>
            <span className="product-card__media">
                {showImage ? (
                    <img
                        className="product-card__image"
                        src={product.imageUrl}
                        alt=""
                        loading="lazy"
                        onError={() => setFailedUrl(product.imageUrl)}
                    />
                ) : (
                    <span
                        className="product-card__placeholder"
                        role="img"
                        aria-label="Imagem indisponível"
                    >
                        <FiImage size={32} aria-hidden="true" />
                        <p>{product.imageUrl}</p>
                    </span>
                )}
            </span>

            <span className="product-card__info">
                <span className="product-card__name">
                    {product.name}
                </span>

                <span className="product-card__price-box">
                    {hasPromotion ? (
                        <del className="product-card__price-old">
                            {priceFormatter.format(product.minorPrice)}
                        </del>
                    ) : (
                        <span className="product-card__price-label">
                            A partir de
                        </span>
                    )}

                    <span className="product-card__price-row">
                        <span className="product-card__price">
                            {priceFormatter.format(currentPrice)}
                        </span>

                        {hasPromotion && product.discountValue > 0 && (
                            <span className="product-card__discount">
                                -{product.discountValue}%
                            </span>
                        )}
                    </span>
                </span>
            </span>
        </>
    );

    return (
        <article className="product-card">
            {onClick ? (
                <button
                    type="button"
                    className="product-card__main product-card__main--interactive"
                    onClick={() => onClick(product)}
                >
                    {content}
                </button>
            ) : (
                <div className="product-card__main">
                    {content}
                </div>
            )}

            {onAction && (
                <button
                    type="button"
                    className="product-card__action"
                    onClick={() => onAction(product)}
                >
                    {actionLabel}
                </button>
            )}
        </article>
    );
}

export default ProductCard;
