import React, { useRef, useState } from 'react';
import { Check, Minus, Plus, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../data/catalog';
import { useDialogModal } from '../hooks/useDialogModal';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  finishName: string;
  sizeLabel: string;
  unitPrice: number;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemove: (key: string) => void;
  onClear: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClear,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [orderRef, setOrderRef] = useState<string | null>(null);

  useDialogModal(dialogRef, isOpen, () => {
    setOrderRef(null);
    onClose();
  });

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  const handleCheckout = () => {
    const code = `MARS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(code);
    onClear();
  };

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      id="cart-drawer-dialog"
      aria-labelledby="cart-drawer-title"
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="drawer-header">
        <div>
          <span className="eyebrow" style={{ display: 'block', marginBottom: '0.15rem' }}>
            Private Selection
          </span>
          <h1
            id="cart-drawer-title"
            className="font-display"
            style={{ fontSize: '1.65rem', fontWeight: 400 }}
          >
            Your Bag ({items.reduce((sum, i) => sum + i.quantity, 0)})
          </h1>
        </div>
        <button
          type="button"
          className="icon-btn"
          aria-label="Close shopping bag"
          onClick={() => dialogRef.current?.close()}
        >
          <X size={20} strokeWidth={1.35} />
        </button>
      </div>

      <div className="drawer-body">
        {orderRef ? (
          <div style={{ textAlign: 'center', paddingBlock: '3rem' }}>
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--ink-espresso)',
                color: 'var(--ink-light)',
                display: 'grid',
                placeItems: 'center',
                marginInline: 'auto',
                marginBottom: '1.5rem',
              }}
            >
              <Check size={22} strokeWidth={1.5} />
            </div>
            <h2 className="font-display" style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>
              Dossier Reserved
            </h2>
            <p style={{ fontSize: '0.9rem', color: 'var(--ink-umber)', lineHeight: 1.65 }}>
              Reference <strong>{orderRef}</strong> has been prepared. A senior Mars Atelier
              concierge will confirm quarry lead times, finish swatches, and white-glove delivery.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              style={{ marginTop: '2rem' }}
              onClick={() => dialogRef.current?.close()}
            >
              Continue Exploring
            </button>
          </div>
        ) : items.length === 0 ? (
          <div style={{ paddingBlock: '4rem', textAlign: 'center', color: 'var(--ink-taupe)' }}>
            <p className="font-display" style={{ fontSize: '1.6rem', color: 'var(--ink-espresso)' }}>
              Your selection is empty
            </p>
            <p style={{ fontSize: '0.85rem', marginTop: '0.5rem' }}>
              Explore our Milanese living, bedroom, dining, and executive collections.
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div key={item.key} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item__img" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <h2 className="font-display" style={{ fontSize: '1.2rem', lineHeight: 1.15 }}>
                    {item.name}
                  </h2>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => onRemove(item.key)}
                    style={{ color: 'var(--ink-taupe)' }}
                  >
                    <Trash2 size={14} strokeWidth={1.4} />
                  </button>
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--ink-taupe)' }}>
                  {item.finishName} · {item.sizeLabel}
                </p>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginTop: '0.5rem',
                  }}
                >
                  <div className="qty-control">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => onUpdateQty(item.key, -1)}
                    >
                      <Minus size={12} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => onUpdateQty(item.key, 1)}
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                  <span style={{ fontSize: '0.875rem', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {items.length > 0 && !orderRef && (
        <div className="drawer-footer">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--ink-taupe)', marginBottom: '0.45rem' }}>
            <span>White-Glove Delivery</span>
            <span>Complimentary</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              marginBottom: '1.25rem',
              paddingTop: '0.65rem',
              borderTop: '1px solid var(--border-light)',
            }}
          >
            <span style={{ fontSize: '0.75rem', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              Estimated Total
            </span>
            <span className="font-display" style={{ fontSize: '1.75rem' }}>
              {formatCurrency(subtotal)}
            </span>
          </div>
          <button type="button" className="btn btn-primary btn-full" onClick={handleCheckout}>
            Request Proforma & Reserve
          </button>
        </div>
      )}
    </dialog>
  );
};
