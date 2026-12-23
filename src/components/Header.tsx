import React, { useEffect, useState } from 'react';
import { Heart, Menu, ShoppingBag, Upload } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  wishlistCount: number;
  onNavigateSection: (sectionId: string, category?: string) => void;
  onOpenCart: () => void;
  onOpenConsultation: () => void;
  onOpenUpload: () => void;
  onOpenMobileMenu: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  wishlistCount,
  onNavigateSection,
  onOpenCart,
  onOpenConsultation,
  onOpenUpload,
  onOpenMobileMenu,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`} id="site-header">
      <div className="header-inner">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            aria-label="Open navigation menu"
            onClick={onOpenMobileMenu}
          >
            <Menu size={20} strokeWidth={1.35} />
          </button>

          <nav className="header-nav" aria-label="Primary navigation">
            <button
              type="button"
              className="nav-item"
              onClick={() => onNavigateSection('catalog', 'All')}
            >
              Collection
            </button>
            <button
              type="button"
              className="nav-item"
              onClick={() => onNavigateSection('catalog', 'Sofas')}
            >
              Living
            </button>
            <button
              type="button"
              className="nav-item"
              onClick={() => onNavigateSection('catalog', 'Beds')}
            >
              Bedroom
            </button>
            <button
              type="button"
              className="nav-item"
              onClick={() => onNavigateSection('catalog', 'Dining')}
            >
              Dining
            </button>
            <button
              type="button"
              className="nav-item"
              onClick={() => onNavigateSection('studio')}
            >
              Studio
            </button>
          </nav>
        </div>

        <a
          href="#top"
          className="brand-mark"
          aria-label="Mars Atelier Home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-mark__word">MARS</span>
          <span className="brand-mark__sub">ATELIER</span>
        </a>

        <div className="header-actions">
          <button
            type="button"
            className="icon-btn"
            title="Import Company Catalogue"
            aria-label="Import company catalogue"
            onClick={onOpenUpload}
          >
            <Upload size={16} strokeWidth={1.35} />
          </button>

          <button
            type="button"
            className="icon-btn"
            title="Saved Pieces"
            aria-label={`Saved pieces: ${wishlistCount}`}
            onClick={() => onNavigateSection('catalog', 'All')}
          >
            <Heart size={16} strokeWidth={1.35} fill={wishlistCount > 0 ? 'currentColor' : 'none'} />
            {wishlistCount > 0 && <span className="icon-count">{wishlistCount}</span>}
          </button>

          <button
            type="button"
            className="icon-btn"
            aria-label={`Open shopping bag with ${cartCount} items`}
            onClick={onOpenCart}
          >
            <ShoppingBag size={16} strokeWidth={1.35} />
            <span className="icon-count">{cartCount}</span>
          </button>

          <button
            type="button"
            className="header-cta"
            onClick={onOpenConsultation}
          >
            Book Studio
          </button>
        </div>
      </div>
    </header>
  );
};
