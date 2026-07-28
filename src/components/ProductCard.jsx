import { useState } from 'react';

function StarRating({ rating, size = 14 }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.3;
  const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);

  return (
    <div className="star-rating" aria-label={`${rating} out of 5 stars`}>
      {[...Array(fullStars)].map((_, i) => (
        <svg key={`full-${i}`} width={size} height={size} viewBox="0 0 24 24" fill="var(--star-color)" stroke="var(--star-color)" strokeWidth="1">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
      {hasHalfStar && (
        <svg width={size} height={size} viewBox="0 0 24 24" strokeWidth="1">
          <defs>
            <linearGradient id={`half-star-${rating}`}>
              <stop offset="50%" stopColor="var(--star-color)" />
              <stop offset="50%" stopColor="transparent" />
            </linearGradient>
          </defs>
          <polygon
            points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
            fill={`url(#half-star-${rating})`}
            stroke="var(--star-color)"
          />
        </svg>
      )}
      {[...Array(emptyStars)].map((_, i) => (
        <svg key={`empty-${i}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--star-color-muted)" strokeWidth="1">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      ))}
    </div>
  );
}

function ProductCard({ product, index }) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null;

  const badgeClass = product.badge
    ? `product-card__badge--${product.badge.toLowerCase().replace(/[^a-z]/g, '-')}`
    : '';

  return (
    <article
      className={`product-card ${isHovered ? 'product-card--hovered' : ''}`}
      id={`product-card-${product.id}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <div className="product-card__image-wrapper">
        <div className={`product-card__image-skeleton ${imageLoaded ? 'product-card__image-skeleton--hidden' : ''}`} />
        <img
          src={product.image}
          alt={product.name}
          className={`product-card__image ${imageLoaded ? 'product-card__image--loaded' : ''}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
        {product.badge && (
          <span className={`product-card__badge ${badgeClass}`}>
            {product.badge}
          </span>
        )}
        {discount && (
          <span className="product-card__discount">-{discount}%</span>
        )}
        {!product.inStock && (
          <div className="product-card__out-of-stock">
            <span>Out of Stock</span>
          </div>
        )}
        <div className="product-card__actions">
          <button className="product-card__action-btn" aria-label="Add to wishlist">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
          </button>
          <button className="product-card__action-btn" aria-label="Quick view">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>

      <div className="product-card__content">
        <div className="product-card__category">{product.category}</div>
        <h3 className="product-card__name">{product.name}</h3>
        <p className="product-card__description">{product.description}</p>

        <div className="product-card__rating">
          <StarRating rating={product.rating} />
          <span className="product-card__rating-value">{product.rating}</span>
          <span className="product-card__reviews">({product.reviews.toLocaleString()})</span>
        </div>

        <div className="product-card__footer">
          <div className="product-card__pricing">
            <span className="product-card__price">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="product-card__original-price">
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>
          <button
            className={`product-card__cart-btn ${!product.inStock ? 'product-card__cart-btn--disabled' : ''}`}
            disabled={!product.inStock}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            {product.inStock ? 'Add to Cart' : 'Notify Me'}
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
