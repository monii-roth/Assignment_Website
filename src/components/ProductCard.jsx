import { useEffect, useState } from "react";

function Stars({ rating }) {
  if (!rating) return null;
  const full = Math.round(rating);
  return (
    <div className="shop-stars" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(full)}
      {"☆".repeat(Math.max(0, 5 - full))}
    </div>
  );
}

function ProductCard({ product, onAddToCart, onQuickView }) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [product.image]);

  const hasDiscount =
    typeof product.originalPrice === "number" &&
    product.originalPrice > product.price;

  return (
    <article className="shop-card">
      <div className="shop-card-media">
        {product.onSale && <span className="shop-sale-badge">Sale</span>}
        {product.image && !imgFailed ? (
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <span className="shop-ratio-label">450 × 300</span>
        )}
      </div>

      <div className="shop-card-body">
        <h3 className="shop-card-title">{product.name}</h3>
        <Stars rating={product.rating} />

        <div className="shop-card-price">
          {product.priceRange ? (
            <span>{product.priceRange}</span>
          ) : (
            <>
              {hasDiscount && (
                <span className="shop-price-old">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              <span>${product.price.toFixed(2)}</span>
            </>
          )}
        </div>

        <div className="shop-card-actions">
          {product.viewOptionsOnly ? (
            <button
              type="button"
              className="shop-btn-outline"
              onClick={() => onQuickView?.(product)}
            >
              View options
            </button>
          ) : (
            <button
              type="button"
              className="shop-btn-outline"
              onClick={() => onAddToCart?.(product)}
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProductCard;