import { getApiErrorMessage } from "../../../lib/apiError";
import { useCategories } from "../hooks/useCategories";
import { CATEGORIES_PAGE_SIZE } from "../services/CategoryService";

import "../styles/category.css";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";

function ArrowRight() {
    return (
        <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M5 12h14" />
            <path d="m13 6 6 6-6 6" />
        </svg>
    );
}

function CategoryList() {
    const {
        data,
        isPending,
        isError,
        error,
        refetch,
        hasNextPage,
        fetchNextPage,
        isFetchingNextPage
    } = useCategories();

    const categories = data?.pages
        .flatMap((page) => page.content)
        .filter((category) => category.active) ?? [];

    return (
        <section className="categories" aria-labelledby="categories-title">
            <div className="categories__header">
                <h2 id="categories-title" className="categories__title">
                    Explore seu universo
                </h2>
                <p className="categories__tagline">Encontre a sua conexão</p>
            </div>

            {isPending && (
                <ul className="categories__grid" aria-busy="true">
                    {Array.from({ length: CATEGORIES_PAGE_SIZE }).map((_, i) => (
                        <li key={i} className="categories__item categories__item--skeleton">
                            <span className="categories__image" />
                            <div className="category-name-box">
                                <span className="categories__skeleton-text" />
                            </div>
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

            {!isPending && !isError && categories.length === 0 && (
                <p className="categories__empty">Nenhuma categoria disponível no momento.</p>
            )}

            {categories.length > 0 && (
                <ul className="categories__grid">
                    {categories.map((category) => (
                        // TODO: transformar em <button>/<Link> quando o filtro por categoria existir
                        <li key={category.name} className="categories__item">
                            <img
                                className="categories__image"
                                src={category.imageUrl}
                                alt=""
                                loading="lazy"
                            />
                            <div className="category-name-box">
                                <span className="categories__name">{category.name}</span>
                                <span className="categories__arrow">
                                    <ArrowRight />
                                </span>
                            </div>
                        </li>
                    ))}
                </ul>
            )}

            {hasNextPage && (
                <div className="categories__more">
                    <button
                        type="button"
                        className="categories__button"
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

export default CategoryList;