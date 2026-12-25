import React from 'react';
import { Button } from '../Button/Button';
import './ProductCard.css';

export const ProductCard = ({
  title = 'Wireless Headphones',
  category = 'Audio',
  price = 79.99,
  originalPrice = null,
  rating = 4.8,
  badge = '',
  imageUrl = '/images/headphones.svg',
  inStock = true,
  featured = false,
  onAddToCart,
}) => {
  const cardClasses = [
    'ui-product-card',
    featured ? 'ui-product-card--featured' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={cardClasses}>
      <div className="ui-product-card__media">
        <img
          src={imageUrl}
          alt={title}
          className="ui-product-card__image"
        />
        {badge && <span className="ui-product-card__badge">{badge}</span>}
      </div>

      <div className="ui-product-card__body">
        <span className="ui-product-card__category">{category}</span>
        <h3 className="ui-product-card__title">{title}</h3>
        <div className="ui-product-card__rating">
          ★ {Number(rating).toFixed(1)} / 5.0
        </div>

        <div className="ui-product-card__pricing">
          <span className="ui-product-card__price">
            ${Number(price).toFixed(2)}
          </span>
          {originalPrice && (
            <span className="ui-product-card__original-price">
              ${Number(originalPrice).toFixed(2)}
            </span>
          )}
        </div>

        <Button
          label={inStock ? 'Add to Cart' : 'Out of Stock'}
          variant={inStock ? 'primary' : 'secondary'}
          disabled={!inStock}
          fullWidth
          onClick={onAddToCart}
        />
      </div>
    </div>
  );
};
