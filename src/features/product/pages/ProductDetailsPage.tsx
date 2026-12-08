import { useParams } from "react-router-dom";
import { getApiErrorMessage } from "../../../lib/apiError";
import FeedbackBlock from "../../../layouts/ui/FeedbackBlock";



import "../styles/product-details.css";
import { useProductDetails } from "../hooks/useProductDetails";
import ProductDetailsContent from "../components/ProductDetailsContent";

function ProductDetailsSkeleton() {
    return (
        <div className="product-details" aria-busy="true">
            <div className="product-details__layout">
                <div className="pd-skeleton pd-skeleton--media" />

                <div className="product-info">
                    <span className="pd-skeleton pd-skeleton--line pd-skeleton--w30" />
                    <span className="pd-skeleton pd-skeleton--title" />
                    <span className="pd-skeleton pd-skeleton--price" />
                    <span className="pd-skeleton pd-skeleton--line pd-skeleton--w50" />
                    <span className="pd-skeleton pd-skeleton--options" />
                    <span className="pd-skeleton pd-skeleton--button" />
                </div>
            </div>
        </div>
    );
}

function ProductDetailsPage() {
    const { productId } = useParams();

    const id = Number(productId);
    const isValidId = Number.isInteger(id) && id > 0;

    const { data: product, isPending, isError, error, refetch } = useProductDetails(
        isValidId ? id : undefined
    );

    if (!isValidId) {
        return (
            <div className="product-details">
                <p className="product-details__message">Produto não encontrado.</p>
            </div>
        );
    }

    if (isPending) {
        return <ProductDetailsSkeleton />;
    }

    if (isError) {
        return (
            <div className="product-details">
                <FeedbackBlock message={getApiErrorMessage(error)} onRetry={() => refetch()} />
            </div>
        );
    }

    return <ProductDetailsContent key={product.id} product={product} />;
}

export default ProductDetailsPage;