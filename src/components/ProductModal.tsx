import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { formatCurrency, type Product } from '../data/catalog';
import { useDialogModal } from '../hooks/useDialogModal';

interface ProductModalProps {
  product: Product | null;
  initialFinishId?: string;
  onClose: () => void;
  onAddToCart: (product: Product, finishId: string, sizeId: string) => void;
  onRequestQuote: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  initialFinishId,
  onClose,
  onAddToCart,
  onRequestQuote,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [finishId, setFinishId] = useState('');
  const [sizeId, setSizeId] = useState('');

  useEffect(() => {
    if (product) {
      setFinishId(initialFinishId ?? product.finishes[0].id);
      setSizeId(product.sizes[0].id);
    }
  }, [product, initialFinishId]);

  useDialogModal(dialogRef, Boolean(product), onClose);

  if (!product) {
    return <dialog ref={dialogRef} className="modal-dialog" />;
  }

  const activeFinish = product.finishes.find((f) => f.id === finishId) ?? product.finishes[0];
  const activeSize = product.sizes.find((s) => s.id === sizeId) ?? product.sizes[0];
  const totalPrice = product.basePrice + activeFinish.priceDelta + activeSize.priceDelta;

  return (
    <dialog
      ref={dialogRef}
      className="modal-dialog"
      id="product-detail-dialog"
      aria-labelledby="product-modal-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="product-modal-inner">
        <button
          type="button"
          className="modal-close"
          aria-label="Close product details"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={18} strokeWidth={1.4} />
        </button>

        <div className="product-modal-media">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-modal-body">
          <span className="eyebrow">
            {product.category} · {product.sku}
          </span>
          <h1
            id="product-modal-title"
            className="font-display"
            style={{ fontSize: '2.25rem', lineHeight: 1.08, marginTop: '0.5rem' }}
          >
            {product.name}
          </h1>
          <p style={{ color: 'var(--ink-taupe)', fontSize: '0.85rem', marginTop: '0.35rem' }}>
            Designed by {product.designer} — {product.origin}
          </p>

          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.85rem',
              marginTop: '1.1rem',
              color: 'var(--ink-espresso)',
            }}
          >
            {formatCurrency(totalPrice)}
          </p>

          <p
            style={{
              marginTop: '1rem',
              fontSize: '0.9rem',
              lineHeight: 1.7,
              color: 'var(--ink-umber)',
            }}
          >
            {product.description}
          </p>

          <div className="option-group">
            <div className="option-label">
              <span>Upholstery & Finish</span>
              <strong>{activeFinish.name}</strong>
            </div>
            <div className="swatch-row">
              {product.finishes.map((finish) => (
                <button
                  key={finish.id}
                  type="button"
                  className={`swatch-pill ${finish.id === activeFinish.id ? 'active' : ''}`}
                  onClick={() => setFinishId(finish.id)}
                >
                  <span
                    className="swatch-pill__color"
                    style={{ backgroundColor: finish.color }}
                  />
                  <span>{finish.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="option-group">
            <div className="option-label">
              <span>Configuration</span>
              <strong>{activeSize.dimensions}</strong>
            </div>
            <div className="size-row">
              {product.sizes.map((size) => (
                <button
                  key={size.id}
                  type="button"
                  className={`size-btn ${size.id === activeSize.id ? 'active' : ''}`}
                  onClick={() => setSizeId(size.id)}
                >
                  <div style={{ fontWeight: 500 }}>{size.label}</div>
                  <div style={{ fontSize: '0.7rem', opacity: 0.75, marginTop: '0.15rem' }}>
                    {size.dimensions}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '1.85rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                onAddToCart(product, activeFinish.id, activeSize.id);
                dialogRef.current?.close();
              }}
            >
              Add to Bag — {formatCurrency(totalPrice)}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-full"
              onClick={() => {
                const name = product.name;
                dialogRef.current?.close();
                onRequestQuote(name);
              }}
            >
              <span>Specify in Interior Project</span>
              <ArrowRight size={14} strokeWidth={1.5} />
            </button>
          </div>

          <div className="specs-table">
            <div className="specs-row">
              <span>Structure</span>
              <span style={{ textAlign: 'right', maxWidth: '62%' }}>{product.frameDetails}</span>
            </div>
            <div className="specs-row">
              <span>Lead Time</span>
              <span>{product.leadTime}</span>
            </div>
            <div className="specs-row">
              <span>Delivery</span>
              <span>White-glove placement included</span>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
};
