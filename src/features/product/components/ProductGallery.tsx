import { useState } from "react";
import { FiImage } from "react-icons/fi";
import type { ProductImg } from "../services/ProductService";

type ProductGalleryProps = {
    images: ProductImg[];
    alt: string;
};

function ProductGallery({ images, alt }: ProductGalleryProps) {
    // Imagem principal primeiro
    const sortedImages = [...images].sort((a, b) => Number(b.primary) - Number(a.primary));

    const [activeIndex, setActiveIndex] = useState(0);
    const [failedUrls, setFailedUrls] = useState<string[]>([]);

    const active = sortedImages[activeIndex];
    const showImage = active !== undefined && !failedUrls.includes(active.imageUrl);

    return (
        <div className="gallery">
            <div className="gallery__main">
                {showImage ? (
                    <img
                        className="gallery__image"
                        src={active.imageUrl}
                        alt={alt}
                        onError={() => setFailedUrls((prev) => [...prev, active.imageUrl])}
                    />
                ) : (
                    <span className="gallery__placeholder" role="img" aria-label="Imagem indisponível">
                        <FiImage size={48} aria-hidden="true" />
                    </span>
                )}
            </div>

            {sortedImages.length > 1 && (
                <ul className="gallery__thumbs">
                    {sortedImages.map((img, index) => (
                        <li key={img.id}>
                            <button
                                type="button"
                                className={`gallery__thumb${index === activeIndex ? " gallery__thumb--active" : ""}`}
                                onClick={() => setActiveIndex(index)}
                                aria-label={`Ver imagem ${index + 1}`}
                                aria-current={index === activeIndex}
                            >
                                <img src={img.imageUrl} alt="" loading="lazy" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ProductGallery;