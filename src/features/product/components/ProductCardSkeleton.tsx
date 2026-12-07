import "../styles/product-card.css";

type ProductCardSkeletonProps = {
    /** Reserva o espaço do botão interno, para o card real não "empurrar" o layout ao carregar. */
    withAction?: boolean;
};

function ProductCardSkeleton({ withAction = false }: ProductCardSkeletonProps) {
    return (
        <div className="product-card product-card--skeleton" aria-hidden="true">
            <div className="product-card__main">
                <span className="product-card__media" />

                <span className="product-card__info">
                    <span className="product-card__name">
                        <span className="product-card__skeleton-bar product-card__skeleton-bar--name" />
                        <span className="product-card__skeleton-bar product-card__skeleton-bar--name-short" />
                    </span>
                    <span className="product-card__price-box">
                        <span className="product-card__skeleton-bar product-card__skeleton-bar--label" />
                        <span className="product-card__skeleton-bar product-card__skeleton-bar--price" />
                    </span>
                </span>
            </div>

            {withAction && <span className="product-card__action product-card__action--skeleton" />}
        </div>
    );
}

export default ProductCardSkeleton;