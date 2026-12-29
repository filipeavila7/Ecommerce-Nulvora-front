
import { formatPrice } from "../../../lib/formatPrice";
import AddToCart from "../../cart-itens/components/AddToCart";
import { useVariantSelection } from "../hooks/useVariantSelection";
import type { ProductDetails } from "../services/ProductService";
import ProductGallery from "./ProductGallery";
import VariantSelector from "./VariantSelector";

type ProductDetailsContentProps = {
    product: ProductDetails;
};

// Use com key={product.id}: a seleção é reiniciada ao trocar de produto
function ProductDetailsContent({ product }: ProductDetailsContentProps) {
    const { selection, select, selectedVariant, getOptionStatus } =
        useVariantSelection(product);

    const variantKey = selectedVariant?.id ?? "none";
    const inStock =
        selectedVariant !== null && selectedVariant.stockQuantity > 0;

    return (
        <article className="product-details">
            <div className="product-details__layout">
                <ProductGallery
                    key={variantKey}
                    images={selectedVariant?.productImgs ?? []}
                    alt={product.name}
                />

                <div className="product-info">
                    <p className="product-info__category">
                        {product.categoryName}
                    </p>

                    <h1 className="product-info__name">{product.name}</h1>

                    {selectedVariant ? (
                        <>
                            <div className="product-info__pricing">
                                {selectedVariant.discountPercentage !== null && (
                                    <span className="product-info__original-price">
                                        {formatPrice(selectedVariant.originalPrice)}
                                    </span>
                                )}

                                <div className="product-info__current-price">
                                    <span className="product-info__price">
                                        {formatPrice(selectedVariant.finalPrice)}
                                    </span>

                                    {selectedVariant.discountPercentage !== null && (
                                        <span className="product-info__discount">
                                            -{selectedVariant.discountPercentage}%
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="product-info__meta">
                                <span>SKU: {selectedVariant.sku}</span>

                                <span
                                    className={
                                        "product-info__stock" +
                                        (inStock
                                            ? " product-info__stock--in"
                                            : "")
                                    }
                                >
                                    {inStock
                                        ? `${selectedVariant.stockQuantity} em estoque`
                                        : "Sem estoque"}
                                </span>

                                <span className="product-info__stock product-info__stock--in">{product.totalSales} vendido(s)</span>
                            </div>
                        </>
                    ) : (
                        <p className="product-info__unavailable">
                            Produto indisponível no momento.
                        </p>
                    )}

                    <VariantSelector
                        attributes={product.productAttributes}
                        selection={selection}
                        getOptionStatus={getOptionStatus}
                        onSelect={select}
                    />

                    <AddToCart
                        key={variantKey}
                        variant={selectedVariant} productId={product.id} isInWishlist={product.isInWishlist}/>
                </div>
            </div>

            {product.description && (
                <section
                    className="product-description"
                    aria-labelledby="product-description-title"
                >
                    <h2
                        id="product-description-title"
                        className="product-description__title"
                    >
                        Descrição
                    </h2>

                    <p className="product-description__text">
                        {product.description}
                    </p>
                </section>
            )}
        </article>
    );
}

export default ProductDetailsContent;
