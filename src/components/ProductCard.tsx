import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { formatCurrency, type Product } from '../data/catalog';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onSelect: (product: Product, finishId?: string) => void;
  onQuickAdd: (product: Product, finishId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSaved,
  onToggleSave,
  onSelect,
  onQuickAdd,
}) => {
  const [selectedFinishId, setSelectedFinishId] = useState(product.finishes[0].id);
  const activeFinish =
    product.finishes.find((f) => f.id === selectedFinishId) ?? product.finishes[0];
  const displayPrice = product.basePrice + activeFinish.priceDelta;

  return (
    <article className="product-card" id={`product-${product.id}`}>
      <div className="product-card__media">
        <button
          type="button"
          style={{ width: '100%', height: '100%', display: 'block' }}
          onClick={() => onSelect(product, activeFinish.id)}
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image}
            alt={`${product.name} — ${product.subtitle}`}
            className="product-card__img"
            loading="lazy"
          />
        </button>

        {product.badge && <span className="product-card__tag">{product.badge}</span>}

        <button
          type="button"
          className={`product-card__wish ${isSaved ? 'saved' : ''}`}
          aria-label={isSaved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
          onClick={() => onToggleSave(product.id)}
        >
          <Heart size={15} strokeWidth={1.5} fill={isSaved ? 'currentColor' : 'none'} />
        </button>

        <div className="product-card__quick-bar">
          <button
            type="button"
            className="quick-bar__btn"
            onClick={() => onQuickAdd(product, activeFinish.id)}
          >
            Add to Bag
          </button>
          <button
            type="button"
            className="quick-bar__btn quick-bar__btn--sep"
            onClick={() => onSelect(product, activeFinish.id)}
          >
            Details
          </button>
        </div>
      </div>

      <div className="product-card__meta">
        <span className="product-card__origin">{product.origin}</span>
        <span className="product-card__price">{formatCurrency(displayPrice)}</span>
      </div>

      <button
        type="button"
        className="product-card__title"
        onClick={() => onSelect(product, activeFinish.id)}
      >
        {product.name}
      </button>

      <p className="product-card__designer">
        {product.designer} · {product.subtitle}
      </p>

      <div className="product-card__swatches" role="group" aria-label={`Finishes for ${product.name}`}>
        {product.finishes.map((finish) => (
          <button
            key={finish.id}
            type="button"
            className={`swatch-dot ${finish.id === activeFinish.id ? 'active' : ''}`}
            style={{ backgroundColor: finish.color }}
            title={finish.name}
            aria-label={finish.name}
            aria-pressed={finish.id === activeFinish.id}
            onClick={() => setSelectedFinishId(finish.id)}
          />
        ))}
        <span className="swatch-count">{activeFinish.name}</span>
      </div>
    </article>
  );
};
