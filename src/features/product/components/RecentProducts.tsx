import { useNavigate } from "react-router-dom";
import { getApiErrorMessage } from "../../../lib/apiError";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";

import ProductCard from "./ProductCard";
import ProductCardSkeleton from "./ProductCardSkeleton";

import "../styles/recent-products.css";
import { useRecentProducts } from "../hooks/useRecentProducts";

const SKELETON_COUNT = 5; // uma linha da grade

function RecentProducts() {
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
    } = useRecentProducts();

    const products = data?.pages.flatMap((page) => page.content) ?? [];

    // Sem produtos recentes: a seção simplesmente não aparece na home
    if (!isPending && !isError && products.length === 0) {
        return null;
    }

    return (
        <section className="recent" aria-labelledby="recent-title">
            <div className="recent__header">
                <h2 id="recent-title" className="recent__title">
                    Recém-chegados
                </h2>
                <p className="recent__tagline">Acabou de chegar</p>
            </div>

            {isPending && (
                <ul className="recent__grid" aria-busy="true">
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
                <ul className="recent__grid">
                    {products.map((product) => (
                        <li key={product.id}>
                            <ProductCard
                                product={product}
                                onClick={(p) => navigate(`/product/${p.id}/details`)}
                            />
                        </li>
                    ))}
                </ul>
            )}

            {hasNextPage && (
                <div className="recent__more">
                    <button
                        type="button"
                        className="recent__button"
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

export default RecentProducts;