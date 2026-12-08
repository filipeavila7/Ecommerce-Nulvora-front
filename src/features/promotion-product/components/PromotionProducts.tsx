import { getApiErrorMessage } from "../../../lib/apiError";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";
import { usePromotionProducts } from "../hooks/usePromotionProducts";


import "../styles/promotion-product.css"
import ProductCardSkeleton from "../../product/components/ProductCardSkeleton";
import ProductCard from "../../product/components/ProductCard";
import { useNavigate } from "react-router-dom";

const SKELETON_COUNT = 5; // uma linha da grade

function PromotionProducts() {
    const navigate = useNavigate();
    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage
    } = usePromotionProducts();

    const products = data?.pages.flatMap((page) => page.content) ?? [];

    // Sem promoções no momento: a vitrine simplesmente não aparece na home
    if (!isPending && !isError && products.length === 0) {
        return null;
    }

    return (
        <section className="promotions" aria-labelledby="promotions-title">
            <div className="promotions__header">
                <h2 id="promotions-title" className="promotions__title">
                    Promoções
                </h2>
                <p className="promotions__tagline">Aproveite enquanto durar</p>
            </div>

            {isPending && (
                <ul className="promotions__grid" aria-busy="true">
                    {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
                        <li key={i}>
                            <ProductCardSkeleton />
                        </li>
                    ))}
                </ul>
            )}

            {isError && (
                <FeedbackBlock
                    message={getApiErrorMessage(error)}
                    onRetry={() => refetch()}
                />
            )}

            {products.length > 0 && (
                <ul className="promotions__grid">
                    {products.map((product) => (
                        <li key={product.id}>
                            <div onClick={() => navigate(`/product/${product.id}/details`)}>
                                <ProductCard product={product} />
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {hasNextPage && (
                <div className="promotions__more">
                    <button
                        type="button"
                        className="promotions__button"
                        onClick={() => fetchNextPage()}
                        disabled={isFetchingNextPage}
                    >
                        {isFetchingNextPage ? "Carregando..." : "Carregar mais"}
                    </button>
                </div>
            )}
        </section>
    );
}

export default PromotionProducts;