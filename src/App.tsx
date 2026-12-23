import { useMemo, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Search, Upload, X } from 'lucide-react';
import {
  ATELIER_MATERIALS,
  INITIAL_PRODUCTS,
  PROCESS_STEPS,
  STUDIO_SCOPES,
  formatCurrency,
  type Category,
  type Product,
} from './data/catalog';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ConsultationModal } from './components/ConsultationModal';
import { CatalogueUploadModal } from './components/CatalogueUploadModal';
import { useDialogModal } from './hooks/useDialogModal';

const CATEGORIES: Category[] = [
  'All',
  'Sofas',
  'Beds',
  'Dining',
  'Seating',
  'Tables',
  'Lighting',
  'Office',
];

export function App() {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [materialFilter, setMaterialFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [selectedMaterialId, setSelectedMaterialId] = useState(ATELIER_MATERIALS[0].id);
  const [activeScopeId, setActiveScopeId] = useState(STUDIO_SCOPES[0].id);

  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);

  const [activeProduct, setActiveProduct] = useState<{
    product: Product;
    finishId?: string;
  } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [consultationState, setConsultationState] = useState<{
    open: boolean;
    note?: string;
  }>({ open: false });
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const mobileDialogRef = useRef<HTMLDialogElement>(null);
  useDialogModal(mobileDialogRef, isMobileMenuOpen, () => setIsMobileMenuOpen(false));

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3200);
  };

  const navigateToSection = (sectionId: string, category?: string) => {
    if (category) {
      setActiveCategory(category as Category);
      setMaterialFilter(null);
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = activeCategory === 'All' || p.category === activeCategory;
      const matMatch = !materialFilter || p.materials.includes(materialFilter);
      const searchMatch =
        !query ||
        p.name.toLowerCase().includes(query) ||
        p.designer.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        p.origin.toLowerCase().includes(query);
      return catMatch && matMatch && searchMatch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.basePrice - b.basePrice);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.basePrice - a.basePrice);
    }
    return list;
  }, [products, activeCategory, materialFilter, searchQuery, sortBy]);

  const toggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      showToast(exists ? 'Removed from saved pieces' : 'Saved to your private collection');
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const addToCart = (product: Product, finishId: string, sizeId?: string) => {
    const finish = product.finishes.find((f) => f.id === finishId) ?? product.finishes[0];
    const size = (sizeId ? product.sizes.find((s) => s.id === sizeId) : null) ?? product.sizes[0];
    const unitPrice = product.basePrice + finish.priceDelta + size.priceDelta;
    const key = `${product.id}__${finish.id}__${size.id}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          finishName: finish.name,
          sizeLabel: size.label,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    showToast(`Added ${product.name} to bag`);
    setIsCartOpen(true);
  };

  const updateCartQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleImportProducts = (imported: Product[]) => {
    setProducts((prev) => [...imported, ...prev]);
    setActiveCategory('All');
    setMaterialFilter(null);
    showToast(`Imported ${imported.length} piece${imported.length === 1 ? '' : 's'} from catalogue`);
    navigateToSection('catalog');
  };

  const heroSofa = products.find((p) => p.id === 'sovereign-modular-sofa') ?? products[0];
  const activeMaterial =
    ATELIER_MATERIALS.find((m) => m.id === selectedMaterialId) ?? ATELIER_MATERIALS[0];
  const activeScope = STUDIO_SCOPES.find((s) => s.id === activeScopeId) ?? STUDIO_SCOPES[0];
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div id="top">
      <Header
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onNavigateSection={navigateToSection}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConsultation={() => setConsultationState({ open: true })}
        onOpenUpload={() => setIsUploadOpen(true)}
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
      />

      <main>
        {/* ==================== HERO ==================== */}
        <section className="hero" aria-label="Featured Collection">
          <div className="hero__media">
            <img
              src="/images/hero-living.jpg"
              alt="Sovereign architectural modular living room by Mars Atelier"
              className="hero__img"
            />
          </div>
          <div className="hero__scrim" aria-hidden="true" />

          <div className="hero__content">
            <div>
              <span className="eyebrow eyebrow--light">Collection 2026 — Milano & Apulia</span>
              <h1 className="hero__title">
                Architecture of <em>Quiet</em> Living
              </h1>
              <p className="hero__copy">
                Sculptural Italian furniture and turnkey interior architecture for private
                residences, commercial buildings, and executive workspaces.
              </p>
              <div className="hero__actions">
                <button
                  type="button"
                  className="btn btn-primary-light"
                  onClick={() => navigateToSection('catalog', 'All')}
                >
                  <span>Explore Collection</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() => setConsultationState({ open: true })}
                >
                  Commission a Space
                </button>
              </div>
            </div>

            {heroSofa && (
              <button
                type="button"
                className="hero__spotlight"
                onClick={() => setActiveProduct({ product: heroSofa })}
              >
                <div className="hero__spotlight-meta">
                  <span>In This Space</span>
                  <ArrowUpRight size={14} strokeWidth={1.5} />
                </div>
                <span className="hero__spotlight-name">{heroSofa.name}</span>
                <div className="hero__spotlight-foot">
                  <span>{heroSofa.finishes[0].name}</span>
                  <span>{formatCurrency(heroSofa.basePrice)}</span>
                </div>
              </button>
            )}
          </div>
        </section>

        {/* ==================== DISCIPLINE STRIP ==================== */}
        <section className="discipline-strip" aria-label="Core disciplines">
          <div className="discipline-grid">
            {[
              { num: '01', label: 'Living Systems', sub: 'Modular sofas & lounges', cat: 'Sofas', sec: 'catalog' },
              { num: '02', label: 'Night Sanctuaries', sub: 'Architectural platform beds', cat: 'Beds', sec: 'catalog' },
              { num: '03', label: 'Dining Monoliths', sub: 'Travertine & smoked oak', cat: 'Dining', sec: 'catalog' },
              { num: '04', label: 'Executive Suites', sub: 'Commanding contract desks', cat: 'Office', sec: 'catalog' },
              { num: '05', label: 'Interior Studio', sub: 'Full home & building design', cat: undefined, sec: 'studio' },
            ].map((item) => (
              <button
                key={item.num}
                type="button"
                className="discipline-item"
                onClick={() => navigateToSection(item.sec, item.cat)}
              >
                <span className="discipline-num">{item.num}</span>
                <span className="discipline-label">{item.label}</span>
                <span className="discipline-sub">{item.sub}</span>
              </button>
            ))}
          </div>
        </section>

        {/* ==================== MANIFESTO ==================== */}
        <section className="manifesto">
          <div className="container">
            <div className="manifesto-grid">
              <div>
                <span className="eyebrow">The Mars Philosophy</span>
                <h2 className="display-title" style={{ marginTop: '0.85rem' }}>
                  Proportion, stone, leather, and silence.
                </h2>
              </div>
              <div>
                <p className="editorial-lead">
                  Mars Atelier unites two traditions of Italian craftsmanship: the crisp Milanese
                  architectural discipline of low-slung living systems and the sunlit, sculptural
                  warmth of Apulian leather upholstery. Beyond individual pieces, our in-house
                  interior studio designs entire homes, residential towers, boutique hotels, and
                  executive headquarters from concept through final installation.
                </p>
                <div className="manifesto-metrics">
                  <div>
                    <div className="metric-value">10+</div>
                    <div className="metric-label">Signature Italian Lines</div>
                  </div>
                  <div>
                    <div className="metric-value">360°</div>
                    <div className="metric-label">Full-Building Design</div>
                  </div>
                  <div>
                    <div className="metric-value">100%</div>
                    <div className="metric-label">Made-to-Order Craft</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CURATED ROOM GALLERIES ==================== */}
        <section className="rooms-section" aria-label="Curated interior environments">
          <div className="container">
            <div className="rooms-header">
              <div>
                <span className="eyebrow">Spaces in Harmony</span>
                <h2 className="display-subtitle" style={{ marginTop: '0.5rem' }}>
                  Curated Environments
                </h2>
              </div>
              <button
                type="button"
                className="btn-link"
                onClick={() => navigateToSection('catalog', 'All')}
              >
                <span>View All Pieces</span>
                <ArrowRight size={13} strokeWidth={1.6} />
              </button>
            </div>

            <div className="rooms-mosaic">
              <button
                type="button"
                className="room-card room-card--tall"
                onClick={() => navigateToSection('catalog', 'Sofas')}
              >
                <img
                  src="/images/sofa-cognac.jpg"
                  alt="Brera Saddle Leather modular living environment"
                  className="room-card__img"
                />
                <div className="room-card__scrim" />
                <div className="room-card__caption">
                  <div>
                    <span className="eyebrow eyebrow--light">Living Collection</span>
                    <div className="room-card__title">Sculpted Leather & Bouclé</div>
                  </div>
                  <ArrowUpRight size={20} strokeWidth={1.4} />
                </div>
              </button>

              <div className="room-stack">
                <button
                  type="button"
                  className="room-card room-card--side"
                  onClick={() => navigateToSection('catalog', 'Beds')}
                >
                  <img
                    src="/images/bed-sanctuary.jpg"
                    alt="Navigli master bedroom sanctuary"
                    className="room-card__img"
                  />
                  <div className="room-card__scrim" />
                  <div className="room-card__caption">
                    <div>
                      <span className="eyebrow eyebrow--light">Night Architecture</span>
                      <div className="room-card__title">Master Sanctuaries</div>
                    </div>
                    <ArrowUpRight size={18} strokeWidth={1.4} />
                  </div>
                </button>

                <button
                  type="button"
                  className="room-card room-card--side"
                  onClick={() => navigateToSection('catalog', 'Dining')}
                >
                  <img
                    src="/images/dining-monolith.jpg"
                    alt="Tivoli travertine dining monolith"
                    className="room-card__img"
                  />
                  <div className="room-card__scrim" />
                  <div className="room-card__caption">
                    <div>
                      <span className="eyebrow eyebrow--light">Dining & Stone</span>
                      <div className="room-card__title">Travertine Monoliths</div>
                    </div>
                    <ArrowUpRight size={18} strokeWidth={1.4} />
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== CATALOG ==================== */}
        <section className="catalog-section" id="catalog" aria-label="Furniture catalogue">
          <div className="container">
            <div className="catalog-top">
              <div>
                <span className="eyebrow">E-Commerce Collection</span>
                <h2 className="display-title" style={{ marginTop: '0.5rem' }}>
                  The Mars Archive
                </h2>
              </div>
              <p className="editorial-lead" style={{ maxWidth: '42ch' }}>
                Select finishes directly on each piece, inspect full architectural dimensions, or
                import your company catalogue at any time.
              </p>
            </div>

            <div className="catalog-toolbar">
              <div className="filter-tabs" role="tablist" aria-label="Filter by category">
                {CATEGORIES.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="catalog-controls">
                <div className="search-field">
                  <Search size={14} strokeWidth={1.5} style={{ color: 'var(--ink-taupe)' }} />
                  <input
                    type="search"
                    placeholder="Search pieces..."
                    aria-label="Search furniture catalogue"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>

                <select
                  className="sort-select"
                  aria-label="Sort collection"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')
                  }
                >
                  <option value="featured">Featured</option>
                  <option value="price-asc">Price: Low–High</option>
                  <option value="price-desc">Price: High–Low</option>
                </select>
              </div>
            </div>

            {materialFilter && (
              <div
                style={{
                  marginBottom: '2rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontSize: '0.8rem',
                  color: 'var(--ink-umber)',
                }}
              >
                <span>
                  Filtered by material: <strong>{materialFilter}</strong>
                </span>
                <button
                  type="button"
                  className="btn-link"
                  onClick={() => setMaterialFilter(null)}
                >
                  Clear Filter
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', paddingBlock: '4.5rem' }}>
                <p className="font-display" style={{ fontSize: '1.85rem' }}>
                  No pieces match your current filters.
                </p>
                <button
                  type="button"
                  className="btn btn-outline"
                  style={{ marginTop: '1.25rem' }}
                  onClick={() => {
                    setActiveCategory('All');
                    setMaterialFilter(null);
                    setSearchQuery('');
                  }}
                >
                  Reset Collection Filters
                </button>
              </div>
            ) : (
              <div className="product-grid">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isSaved={wishlist.includes(product.id)}
                    onToggleSave={toggleWishlist}
                    onSelect={(p, finishId) => setActiveProduct({ product: p, finishId })}
                    onQuickAdd={(p, finishId) => addToCart(p, finishId)}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ==================== MATERIALS ATELIER ==================== */}
        <section className="materials-section" id="materials" aria-label="Material palette atelier">
          <div className="container">
            <div className="materials-grid">
              <div className="materials-media">
                <img
                  src="/images/materials-atelier.jpg"
                  alt="Mars Atelier material library featuring Roman travertine, cognac aniline leather, wool bouclé, smoked oak, and antique bronze"
                  loading="lazy"
                />
              </div>

              <div>
                <span className="eyebrow">Tactile Provenance</span>
                <h2 className="display-subtitle" style={{ marginTop: '0.5rem' }}>
                  Honest Materials, Enduring Patina
                </h2>
                <p className="editorial-lead" style={{ marginTop: '0.85rem' }}>
                  Every commission is anchored by an architectural material library sourced from
                  family-owned quarries, tanneries, and mills across Italy.
                </p>

                <div className="materials-list" role="tablist" aria-label="Explore materials">
                  {ATELIER_MATERIALS.map((mat) => (
                    <button
                      key={mat.id}
                      type="button"
                      role="tab"
                      aria-selected={selectedMaterialId === mat.id}
                      className={`material-row ${selectedMaterialId === mat.id ? 'active' : ''}`}
                      onClick={() => setSelectedMaterialId(mat.id)}
                    >
                      <span className="material-chip" style={{ backgroundColor: mat.color }} />
                      <span className="material-row__name">{mat.name}</span>
                      <span className="material-row__origin">{mat.origin}</span>
                    </button>
                  ))}
                </div>

                <div className="material-detail-box">
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-espresso)', lineHeight: 1.65 }}>
                    {activeMaterial.description}
                  </p>
                  <p style={{ fontSize: '0.78rem', color: 'var(--ink-taupe)', marginTop: '0.5rem' }}>
                    {activeMaterial.patina}
                  </p>
                  <button
                    type="button"
                    className="btn-link"
                    style={{ marginTop: '1rem' }}
                    onClick={() => {
                      setActiveCategory('All');
                      setMaterialFilter(activeMaterial.filterKey);
                      navigateToSection('catalog');
                    }}
                  >
                    <span>Explore {activeMaterial.filterKey} Pieces</span>
                    <ArrowRight size={13} strokeWidth={1.6} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================== INTERIOR DESIGN STUDIO ==================== */}
        <section className="studio-section" id="studio" aria-label="Interior design studio">
          <div className="container">
            <div className="studio-hero-grid">
              <div>
                <span className="eyebrow eyebrow--light">Mars Contract & Interiors</span>
                <h2 className="display-title" style={{ marginTop: '0.75rem', color: 'var(--ink-light)' }}>
                  Full-Scale Interior Architecture
                </h2>
              </div>
              <div>
                <p className="editorial-lead editorial-lead--light">
                  Whether transforming a single private residence, curating an entire apartment
                  building, or designing a flagship corporate headquarters, our architects orchestrate
                  every stone surface, bespoke joinery line, lighting scene, and furniture piece.
                </p>
              </div>
            </div>

            <div className="studio-feature-media">
              <img
                src="/images/interior-lobby.jpg"
                alt="Commercial double-height travertine lobby atrium designed by Mars Interior Studio"
                loading="lazy"
              />
              <div className="studio-feature-overlay">
                <div>
                  <span className="eyebrow eyebrow--light">Featured Commission</span>
                  <h3 className="font-display" style={{ fontSize: 'clamp(1.6rem, 2.6vw, 2.4rem)', marginTop: '0.3rem' }}>
                    Palazzo Brera Corporate Atrium
                  </h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--ink-light-muted)', marginTop: '0.25rem' }}>
                    Double-height travertine colonnade, custom bouclé lounge islands & bronze monolith reception.
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn-primary-light"
                  onClick={() =>
                    setConsultationState({
                      open: true,
                      note: 'Commercial Building / Atrium interior commission',
                    })
                  }
                >
                  Book Architectural Briefing
                </button>
              </div>
            </div>

            <div className="scope-tabs" role="tablist" aria-label="Interior design scopes">
              {STUDIO_SCOPES.map((scope) => (
                <button
                  key={scope.id}
                  type="button"
                  role="tab"
                  aria-selected={activeScopeId === scope.id}
                  className={`scope-tab ${activeScopeId === scope.id ? 'active' : ''}`}
                  onClick={() => setActiveScopeId(scope.id)}
                >
                  {scope.label}
                </button>
              ))}
            </div>

            <div className="scope-panel">
              <div className="scope-panel__media">
                <img src={activeScope.image} alt={activeScope.label} />
              </div>

              <div>
                <span className="eyebrow eyebrow--light">{activeScope.label}</span>
                <h3 className="display-subtitle" style={{ marginTop: '0.5rem', color: 'var(--ink-light)' }}>
                  {activeScope.headline}
                </h3>
                <p className="editorial-lead editorial-lead--light" style={{ marginTop: '0.85rem' }}>
                  {activeScope.summary}
                </p>

                <ul className="deliverables-list">
                  {activeScope.deliverables.map((d) => (
                    <li key={d.item}>
                      <span>{d.item}</span>
                      <span style={{ color: 'var(--accent-bronze-light)', fontSize: '0.72rem', letterSpacing: '0.1em' }}>
                        {d.phase}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="scope-stats">
                  <div>
                    <div className="scope-stat-label">Typical Timeline</div>
                    <div className="scope-stat-value">{activeScope.timeline}</div>
                  </div>
                  <div>
                    <div className="scope-stat-label">Studio Engagement</div>
                    <div className="scope-stat-value">{activeScope.investment}</div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-outline-light"
                  onClick={() =>
                    setConsultationState({
                      open: true,
                      note: `${activeScope.label} — full architectural interior scope`,
                    })
                  }
                >
                  <span>Start {activeScope.label} Project</span>
                  <ArrowRight size={14} strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div className="process-grid">
              {PROCESS_STEPS.map((step) => (
                <div key={step.num}>
                  <div className="process-step__num">{step.num}</div>
                  <h4 className="process-step__title">{step.title}</h4>
                  <p className="process-step__desc">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================== COMPANY CATALOGUE READY BAND ==================== */}
        <section className="catalogue-ready-band" aria-label="Company catalogue integration">
          <div className="container catalogue-ready-inner">
            <div style={{ maxWidth: '58ch' }}>
              <span className="eyebrow">Presentation Ready · Live Schema</span>
              <h2 className="display-subtitle" style={{ marginTop: '0.45rem' }}>
                Upload Your Company Catalogue Anytime
              </h2>
              <p className="editorial-lead" style={{ marginTop: '0.55rem' }}>
                Current pieces showcase the Milanese editorial benchmark. Drop in a CSV or JSON
                catalogue file to preview your company’s live inventory, finishes, and pricing
                directly inside this storefront.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => setIsUploadOpen(true)}
            >
              <Upload size={14} strokeWidth={1.6} />
              <span>Import CSV / JSON</span>
            </button>
          </div>
        </section>
      </main>

      {/* ==================== FOOTER ==================== */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-top">
            <div>
              <div className="brand-mark" style={{ alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span className="brand-mark__word" style={{ textIndent: 0 }}>MARS</span>
                <span className="brand-mark__sub" style={{ textIndent: 0 }}>ATELIER</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--ink-light-muted)', maxWidth: '34ch', lineHeight: 1.7 }}>
                Italian luxury furniture e-commerce and full-scale architectural interior design for
                private residences, commercial buildings, and executive spaces.
              </p>
              {newsletterSubscribed ? (
                <p style={{ marginTop: '1.25rem', fontSize: '0.82rem', color: 'var(--accent-bronze-light)' }}>
                  Thank you — you are on the private collection dispatch list.
                </p>
              ) : (
                <form
                  className="newsletter-form"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (newsletterEmail.trim()) {
                      setNewsletterSubscribed(true);
                      setNewsletterEmail('');
                    }
                  }}
                >
                  <input
                    type="email"
                    required
                    placeholder="Private monograph email"
                    aria-label="Email for private collection dispatch"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                  />
                  <button type="submit">Join</button>
                </form>
              )}
            </div>

            <div>
              <h3 className="footer-heading">Collection</h3>
              <ul className="footer-links">
                <li><button type="button" onClick={() => navigateToSection('catalog', 'Sofas')}>Modular Sofas</button></li>
                <li><button type="button" onClick={() => navigateToSection('catalog', 'Beds')}>Master Beds</button></li>
                <li><button type="button" onClick={() => navigateToSection('catalog', 'Dining')}>Dining Monoliths</button></li>
                <li><button type="button" onClick={() => navigateToSection('catalog', 'Seating')}>Sculptural Seating</button></li>
                <li><button type="button" onClick={() => navigateToSection('catalog', 'Lighting')}>Alabaster Lighting</button></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Interior Studio</h3>
              <ul className="footer-links">
                <li><button type="button" onClick={() => { setActiveScopeId('residence'); navigateToSection('studio'); }}>Private Residences</button></li>
                <li><button type="button" onClick={() => { setActiveScopeId('commercial'); navigateToSection('studio'); }}>Commercial Buildings</button></li>
                <li><button type="button" onClick={() => { setActiveScopeId('office'); navigateToSection('studio'); }}>Executive Offices</button></li>
                <li><button type="button" onClick={() => setConsultationState({ open: true })}>Book Briefing</button></li>
                <li><button type="button" onClick={() => setIsUploadOpen(true)}>Import Catalogue</button></li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">Flagship Galleries</h3>
              <ul className="footer-links">
                <li><span style={{ fontSize: '0.82rem', color: 'var(--ink-light-muted)' }}>Milano — Via Durini 24</span></li>
                <li><span style={{ fontSize: '0.82rem', color: 'var(--ink-light-muted)' }}>Apulia — Santeramo Atelier</span></li>
                <li><span style={{ fontSize: '0.82rem', color: 'var(--ink-light-muted)' }}>London — Mayfair Gallery</span></li>
                <li><span style={{ fontSize: '0.82rem', color: 'var(--ink-light-muted)' }}>Dubai — Design District d3</span></li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Mars Atelier — Project Mars. Concept & Presentation Edition.</span>
            <span>Architettura dell’Abitare</span>
          </div>
        </div>
      </footer>

      {/* ==================== MOBILE NAV DRAWER ==================== */}
      <dialog
        ref={mobileDialogRef}
        className="drawer-dialog"
        aria-label="Mobile navigation"
        {...({ closedby: 'any' } as Record<string, string>)}
      >
        <div className="drawer-header">
          <span className="font-display" style={{ fontSize: '1.5rem', letterSpacing: '0.26em' }}>
            MARS
          </span>
          <button
            type="button"
            className="icon-btn"
            aria-label="Close navigation menu"
            onClick={() => mobileDialogRef.current?.close()}
          >
            <X size={20} strokeWidth={1.35} />
          </button>
        </div>
        <div className="drawer-body">
          <nav className="mobile-nav-links">
            <button type="button" onClick={() => { mobileDialogRef.current?.close(); navigateToSection('catalog', 'All'); }}>
              Collection
            </button>
            <button type="button" onClick={() => { mobileDialogRef.current?.close(); navigateToSection('catalog', 'Sofas'); }}>
              Living Systems
            </button>
            <button type="button" onClick={() => { mobileDialogRef.current?.close(); navigateToSection('catalog', 'Beds'); }}>
              Night Sanctuaries
            </button>
            <button type="button" onClick={() => { mobileDialogRef.current?.close(); navigateToSection('catalog', 'Dining'); }}>
              Dining Monoliths
            </button>
            <button type="button" onClick={() => { mobileDialogRef.current?.close(); navigateToSection('studio'); }}>
              Interior Studio
            </button>
          </nav>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '2rem' }}>
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={() => {
                mobileDialogRef.current?.close();
                setConsultationState({ open: true });
              }}
            >
              Book Studio Briefing
            </button>
            <button
              type="button"
              className="btn btn-outline btn-full"
              onClick={() => {
                mobileDialogRef.current?.close();
                setIsUploadOpen(true);
              }}
            >
              Import Catalogue
            </button>
          </div>
        </div>
      </dialog>

      {/* ==================== MODALS & DRAWERS ==================== */}
      <ProductModal
        product={activeProduct?.product ?? null}
        initialFinishId={activeProduct?.finishId}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(product, finishId, sizeId) => addToCart(product, finishId, sizeId)}
        onRequestQuote={(productName) =>
          setConsultationState({ open: true, note: productName })
        }
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemove={(key) => setCart((prev) => prev.filter((item) => item.key !== key))}
        onClear={() => setCart([])}
      />

      <ConsultationModal
        isOpen={consultationState.open}
        preselectedNote={consultationState.note}
        onClose={() => setConsultationState({ open: false })}
      />

      <CatalogueUploadModal
        isOpen={isUploadOpen}
        onClose={() => setIsUploadOpen(false)}
        onImportProducts={handleImportProducts}
      />

      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <Check size={14} strokeWidth={1.75} style={{ color: 'var(--accent-bronze-light)' }} />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}

export default App;
