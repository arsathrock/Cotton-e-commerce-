import {ReactNode, useCallback, useEffect, useState} from 'react';
import {APIProvider} from '@vis.gl/react-google-maps';
import {
  Check,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import {
  ABOUT_HIGHLIGHTS,
  buildWhatsAppUrl,
  COMPANY_INFO,
  FEATURED_CATEGORIES,
  formatINR,
  getLandedPerKg,
  Product,
  PRODUCT_CATEGORIES,
  ProductCategory,
  PRODUCTS,
} from './data/catalog';
import {Navbar} from './components/Navbar';
import {SafeImage} from './components/SafeImage';
import {ProductDetailView} from './components/ProductDetailView';
import {GalleryPage} from './components/GallerySection';
import {ContactMap} from './components/ContactMap';
import {QuoteDrawer, QuoteItem} from './components/QuoteDrawer';
import {WhatsAppIcon} from './components/WhatsAppIcon';
import {SplashScreen} from './components/SplashScreen';
import {Reveal} from './components/Reveal';

const TRUST_HIGHLIGHTS = ['Bulk Supply', 'GST Billing', 'Pan India Delivery'];

const MAPS_DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY_INFO.fullAddress
)}`;

function isGalleryHash(): boolean {
  return window.location.hash === '#gallery';
}

function getProductFromHash(): Product | null {
  const hash = window.location.hash;
  if (!hash.startsWith('#product/')) return null;
  const slug = hash.replace('#product/', '').trim();
  return PRODUCTS.find((p) => p.id === slug) ?? null;
}

function MapsWrapper({children}: {children: ReactNode}) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  if (!apiKey) {
    return <>{children}</>;
  }
  return (
    <APIProvider
      apiKey={apiKey}
      libraries={['marker']}
      language="en"
      region="IN"
    >
      {children}
    </APIProvider>
  );
}

export default function App() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(() =>
    typeof window !== 'undefined' ? getProductFromHash() : null
  );
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isGalleryHash() : false
  );
  const [activeCategory, setActiveCategory] = useState<'All' | ProductCategory>('All');
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteDrawerOpen, setIsQuoteDrawerOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [showSplash, setShowSplash] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const next = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(next);
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [selectedProduct, isGalleryOpen]);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const matched = getProductFromHash();
      const gallery = isGalleryHash();
      setSelectedProduct(matched);
      setIsGalleryOpen(gallery && !matched);
      if (matched || gallery) {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleSelectProduct = useCallback((product: Product) => {
    setIsGalleryOpen(false);
    setSelectedProduct(product);
    window.history.pushState(null, '', `#product/${product.id}`);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  const handleBackToProducts = useCallback(() => {
    setSelectedProduct(null);
    setIsGalleryOpen(false);
    window.history.pushState(null, '', '#products');
    requestAnimationFrame(() => {
      document.getElementById('products')?.scrollIntoView({behavior: 'smooth'});
    });
  }, []);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (sectionId === 'gallery') {
        setSelectedProduct(null);
        setIsGalleryOpen(true);
        window.history.pushState(null, '', '#gallery');
        window.scrollTo({top: 0, behavior: 'smooth'});
        return;
      }

      const scrollToTarget = () => {
        if (sectionId === 'home') {
          window.scrollTo({top: 0, behavior: 'smooth'});
        } else {
          document.getElementById(sectionId)?.scrollIntoView({behavior: 'smooth'});
        }
      };

      if (selectedProduct || isGalleryOpen) {
        setSelectedProduct(null);
        setIsGalleryOpen(false);
        window.history.pushState(null, '', sectionId === 'home' ? '#' : `#${sectionId}`);
        requestAnimationFrame(() => {
          setTimeout(scrollToTarget, 40);
        });
      } else {
        window.history.pushState(null, '', sectionId === 'home' ? '#' : `#${sectionId}`);
        scrollToTarget();
      }
    },
    [selectedProduct, isGalleryOpen]
  );

  const handleAddToQuote = useCallback((product: Product, quantityKg = product.moqKg) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? {...item, quantityKg: item.quantityKg + quantityKg}
            : item
        );
      }
      return [...prev, {product, quantityKg}];
    });
  }, []);

  const handleUpdateQuoteQty = useCallback((productId: string, nextQty: number) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? {...item, quantityKg: nextQty} : item
      )
    );
  }, []);

  const handleRemoveQuoteItem = useCallback((productId: string) => {
    setQuoteItems((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const handleClearQuote = useCallback(() => {
    setQuoteItems([]);
  }, []);

  const filteredProducts =
    activeCategory === 'All'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    `Hello ${COMPANY_INFO.name}, I would like to request a quote for bulk cotton waste, yarn waste, or industrial wiping rags.`
  );

  return (
    <MapsWrapper>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}

      <div className="min-h-screen flex flex-col bg-white text-[#111111]">
        {/* Hairline scroll progress indicator */}
        <div
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 h-[2px] z-50 pointer-events-none origin-left bg-[#15803d]"
          style={{transform: `scaleX(${scrollProgress})`}}
        />

        {/* Google Maps Demo Key Quota Banner */}
        {quotaExceeded && (
          <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
            <span>
              Google Maps Platform quota reached. If you are the app owner, visit{' '}
              <a
                href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold text-amber-950 hover:text-amber-800"
              >
                maps developer site
              </a>{' '}
              for instructions to update your account.
            </span>
          </div>
        )}

        <Navbar
          onNavigateSection={handleNavigateSection}
          quoteCount={quoteItems.length}
          onOpenQuoteDrawer={() => setIsQuoteDrawerOpen(true)}
          isGalleryOpen={isGalleryOpen}
        />

        <main className="flex-1">
          {selectedProduct ? (
            <ProductDetailView
              product={selectedProduct}
              onBack={handleBackToProducts}
              onSelectProduct={handleSelectProduct}
              onAddToQuote={(product, qty) => {
                handleAddToQuote(product, qty);
                setIsQuoteDrawerOpen(true);
              }}
            />
          ) : isGalleryOpen ? (
            <GalleryPage
              onBackHome={() => handleNavigateSection('home')}
              onViewProducts={() => handleNavigateSection('products')}
            />
          ) : (
            <>
              {/* 1. Compact Hero Section with Extracted Company Details (banner image removed) */}
              <section
                id="home"
                className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-10 sm:pt-14 sm:pb-16"
              >
                <div className="text-center max-w-3xl mx-auto">
                  <div
                    className={showSplash ? 'opacity-0' : 'ag-fade-up'}
                    style={{animationDelay: '40ms'}}
                  >
                    <p className="text-xs sm:text-sm font-medium text-[#15803d]">
                      {COMPANY_INFO.motto}
                    </p>
                  </div>
                  <div
                    className={showSplash ? 'opacity-0' : 'ag-fade-up'}
                    style={{animationDelay: '110ms'}}
                  >
                    <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-[#111111] text-balance">
                      {COMPANY_INFO.name}
                    </h1>
                  </div>

                  <div
                    className={showSplash ? 'opacity-0' : 'ag-fade-up'}
                    style={{animationDelay: '180ms'}}
                  >
                    <p className="mt-3 text-sm sm:text-lg font-medium text-[#111111] text-balance">
                      {COMPANY_INFO.tagline}
                    </p>
                    <p className="mt-1.5 text-xs sm:text-base text-[#525252] max-w-xl mx-auto leading-relaxed">
                      {COMPANY_INFO.subtitle}
                    </p>
                  </div>

                  <div
                    className={`mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 ${
                      showSplash ? 'opacity-0' : 'ag-fade-up'
                    }`}
                    style={{animationDelay: '260ms'}}
                  >
                    <a
                      href={generalWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium text-white bg-[#15803d] hover:bg-[#166534] rounded-[12px] ag-press shadow-[0_2px_12px_rgba(21,128,61,0.18)] whitespace-nowrap"
                    >
                      <WhatsAppIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                      <span>Get Quote on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleNavigateSection('products')}
                      className="inline-flex items-center justify-center px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[12px] ag-press cursor-pointer whitespace-nowrap"
                    >
                      Explore Products
                    </button>
                  </div>

                  {/* Trust indicators */}
                  <ul
                    className={`mt-5 sm:mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-[#111111] ${
                      showSplash ? 'opacity-0' : 'ag-fade-up'
                    }`}
                    style={{animationDelay: '340ms'}}
                  >
                    {TRUST_HIGHLIGHTS.map((item) => (
                      <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#15803d] stroke-[2.5] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 2. Products & Rates (Compact 2-col mobile, 3-col desktop) */}
              <section
                id="products"
                className="scroll-mt-16 max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16 border-t border-[#e5e5e5]"
              >
                <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6 sm:mb-8">
                  <div>
                    <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                      Products &amp; Rates
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm text-[#525252]">
                      Per KG rate (+ ₹3 packing + 5% GST extra). MOQ: 50 KG.
                    </p>
                  </div>

                  {/* Compact scrollable filter tabs on mobile */}
                  <div
                    role="tablist"
                    aria-label="Filter products by category"
                    className="flex items-center gap-1 p-1 bg-[#f5f5f7] border border-[#e5e5e5] rounded-[12px] overflow-x-auto max-w-full"
                  >
                    {PRODUCT_CATEGORIES.map((category) => {
                      const active = activeCategory === category;
                      return (
                        <button
                          key={category}
                          role="tab"
                          type="button"
                          aria-selected={active}
                          onClick={() => setActiveCategory(category)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-[8px] ag-press cursor-pointer whitespace-nowrap shrink-0 ${
                            active
                              ? 'bg-white text-[#111111] shadow-sm'
                              : 'text-[#525252] hover:text-[#111111]'
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </Reveal>

                <div
                  key={activeCategory}
                  className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6"
                >
                  {filteredProducts.map((product, idx) => {
                    const landed = getLandedPerKg(
                      product.pricePerKg,
                      product.packingPerKg,
                      product.gstPercent
                    );
                    const inQuote = quoteItems.some((q) => q.product.id === product.id);

                    return (
                      <Reveal
                        key={product.id}
                        delay={Math.min(idx * 55, 330)}
                        className="flex"
                      >
                        <article className="group flex flex-col w-full bg-white border border-[#e5e5e5] rounded-[12px] overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.04)] hover:border-[#111111]/25 ag-card-hover">
                          <button
                            type="button"
                            onClick={() => handleSelectProduct(product)}
                            className="block w-full bg-[#f5f5f7] overflow-hidden cursor-pointer border-b border-[#e5e5e5]"
                            aria-label={`View details for ${product.name}`}
                          >
                            <SafeImage
                              src={product.image}
                              alt={product.imageAlt}
                              className="w-full aspect-[4/3] object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                            />
                          </button>

                          <div className="flex-1 flex flex-col p-3 sm:p-5">
                            <div className="flex items-center justify-between gap-1 text-[11px] sm:text-xs text-[#525252]">
                              <span className="truncate">{product.category}</span>
                              <span className="font-medium text-[#15803d] shrink-0 hidden sm:inline">
                                {product.availability}
                              </span>
                            </div>

                            <h3 className="mt-1 sm:mt-1.5 text-sm sm:text-base font-semibold text-[#111111] leading-snug line-clamp-2">
                              {product.name}
                            </h3>

                            <div className="mt-2 flex items-baseline gap-1">
                              <span className="text-base sm:text-xl font-semibold text-[#111111] tabular-nums">
                                ₹{product.pricePerKg}
                              </span>
                              <span className="text-[11px] sm:text-xs text-[#525252]">/ KG</span>
                            </div>

                            <p className="mt-0.5 text-[11px] sm:text-xs text-[#525252] tabular-nums leading-tight">
                              ≈ {formatINR(landed, 2)} landed
                            </p>

                            <p className="mt-1 text-[11px] sm:text-xs font-medium text-[#111111] tabular-nums">
                              MOQ : {product.moqKg} KG
                            </p>

                            <div className="mt-3 sm:mt-5 pt-3 border-t border-[#e5e5e5] flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2.5 mt-auto">
                              <button
                                type="button"
                                onClick={() => handleSelectProduct(product)}
                                className="flex-1 py-2 px-2.5 text-xs sm:text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[10px] sm:rounded-[12px] ag-press cursor-pointer whitespace-nowrap"
                              >
                                View Details
                              </button>

                              <button
                                type="button"
                                onClick={() => {
                                  handleAddToQuote(product, product.moqKg);
                                  setIsQuoteDrawerOpen(true);
                                }}
                                aria-label={`Add ${product.name} to quote list`}
                                className={`inline-flex items-center justify-center gap-1 py-2 px-2.5 sm:px-3.5 text-xs sm:text-sm font-medium rounded-[10px] sm:rounded-[12px] ag-press cursor-pointer whitespace-nowrap ${
                                  inQuote
                                    ? 'bg-[#15803d]/10 text-[#15803d] border border-[#15803d]/30'
                                    : 'bg-[#15803d] text-white hover:bg-[#166534]'
                                }`}
                              >
                                {inQuote ? (
                                  <>
                                    <Check className="w-3.5 h-3.5 shrink-0" />
                                    <span>In Quote</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3.5 h-3.5 shrink-0" />
                                    <span>Quote</span>
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </article>
                      </Reveal>
                    );
                  })}
                </div>
              </section>

              {/* Featured Categories */}
              <section className="border-y border-[#e5e5e5] bg-[#f5f5f7]">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
                  <Reveal className="mb-5 sm:mb-8">
                    <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                      Featured Categories
                    </h2>
                    <p className="mt-1 text-xs sm:text-base text-[#525252]">
                      Explore our primary industrial material offerings.
                    </p>
                  </Reveal>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {FEATURED_CATEGORIES.map((cat, index) => (
                      <Reveal key={cat.id} delay={index * 65} className="flex">
                        <div className="flex flex-col justify-between w-full bg-white border border-[#e5e5e5] rounded-[12px] p-3.5 sm:p-5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-[#15803d]/40 ag-card-hover">
                          <div>
                            <div className="text-[11px] sm:text-xs font-medium text-[#15803d]">
                              {cat.availability}
                            </div>
                            <h3 className="mt-1 text-sm sm:text-base font-semibold text-[#111111] leading-snug">
                              {cat.title}
                            </h3>
                            {index === 0 && (
                              <p className="mt-1.5 text-xs sm:text-sm text-[#525252] leading-relaxed line-clamp-3">
                                {cat.description}
                              </p>
                            )}
                          </div>

                          <a
                            href={buildWhatsAppUrl(
                              `Hello ${COMPANY_INFO.name}, I would like to request a quote for ${cat.title}.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 sm:mt-4 inline-flex items-center justify-center w-full py-2 px-3 text-xs sm:text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#15803d] hover:text-[#15803d] rounded-[10px] sm:rounded-[12px] ag-press whitespace-nowrap"
                          >
                            Request Quote
                          </a>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>

              {/* 4. About / Trusted Dealers in Chennai */}
              <section id="about" className="scroll-mt-16 bg-white">
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
                  <Reveal className="max-w-3xl mb-6 sm:mb-10">
                    <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                      Trusted Dealers in Chennai
                    </h2>
                  </Reveal>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
                    {ABOUT_HIGHLIGHTS.map((feature, index) => (
                      <Reveal key={feature.title} delay={index * 70} className="flex">
                        <div className="group w-full bg-[#f5f5f7] border border-[#e5e5e5] rounded-[12px] p-4 sm:p-5 hover:border-[#15803d]/40 ag-card-hover">
                          <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#15803d]/10 text-[#15803d] transition-transform duration-300 group-hover:scale-110">
                            <Check className="w-4 h-4 stroke-[2.25]" />
                          </div>
                          <h3 className="mt-3 text-sm sm:text-base font-semibold text-[#111111] leading-snug">
                            {feature.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#525252]">
                            {feature.description}
                          </p>
                        </div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </section>

              {/* 6. Contact Section */}
              <section
                id="contact"
                className="scroll-mt-16 border-t border-[#e5e5e5] bg-[#f5f5f7]"
              >
                <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-16">
                  <Reveal className="mb-6 sm:mb-8">
                    <h2 className="text-xl sm:text-3xl font-semibold tracking-tight text-[#111111]">
                      Contact Us
                    </h2>
                    <p className="mt-1 text-xs sm:text-base text-[#525252]">
                      Visit or call our Royapuram, Chennai godown for bulk supply and current rates.
                    </p>
                  </Reveal>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
                    {/* Contact Details Card */}
                    <Reveal
                      variant="left"
                      delay={60}
                      className="lg:col-span-5 flex"
                    >
                      <div className="w-full bg-white border border-[#e5e5e5] rounded-[12px] p-5 sm:p-7 shadow-[0_2px_12px_rgba(0,0,0,0.04)] flex flex-col justify-between">
                        <div className="space-y-4 sm:space-y-5">
                          <div className="flex items-start gap-3">
                            <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#15803d] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-medium text-[#525252]">Address</div>
                              <p className="mt-0.5 text-sm text-[#111111] leading-relaxed">
                                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressLine2}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Phone className="w-4 h-4 sm:w-5 sm:h-5 text-[#15803d] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-medium text-[#525252]">Phone / Cell</div>
                              <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5">
                                <a
                                  href={COMPANY_INFO.phonePrimaryHref}
                                  className="text-sm font-medium text-[#111111] hover:text-[#15803d] transition-colors tabular-nums"
                                >
                                  {COMPANY_INFO.phonePrimaryDisplay}
                                </a>
                                <a
                                  href={COMPANY_INFO.phoneSecondaryHref}
                                  className="text-sm font-medium text-[#111111] hover:text-[#15803d] transition-colors tabular-nums"
                                >
                                  {COMPANY_INFO.phoneSecondaryDisplay}
                                </a>
                              </div>
                              <div className="text-xs text-[#525252] mt-0.5">
                                {COMPANY_INFO.hours}
                              </div>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-[#15803d] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-medium text-[#525252]">Email</div>
                              <a
                                href={`mailto:${COMPANY_INFO.email}`}
                                className="mt-0.5 inline-block text-sm font-medium text-[#111111] hover:text-[#15803d] transition-colors"
                              >
                                {COMPANY_INFO.email}
                              </a>
                            </div>
                          </div>

                          <div className="flex items-start gap-3">
                            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#15803d] shrink-0 mt-0.5" />
                            <div>
                              <div className="text-xs font-medium text-[#525252]">GST Number</div>
                              <p className="mt-0.5 text-sm font-medium text-[#111111] tabular-nums">
                                {COMPANY_INFO.gst}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-6 pt-5 border-t border-[#e5e5e5] flex flex-row gap-2.5">
                          <a
                            href={generalWhatsAppUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#15803d] hover:bg-[#166534] rounded-[12px] ag-press whitespace-nowrap"
                          >
                            <WhatsAppIcon className="w-4 h-4 shrink-0" />
                            <span>WhatsApp</span>
                          </a>
                          <a
                            href={MAPS_DIRECTIONS_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-sm font-medium text-[#111111] bg-white border border-[#e5e5e5] hover:border-[#111111] rounded-[12px] ag-press whitespace-nowrap"
                          >
                            <span>Directions</span>
                            <ExternalLink className="w-4 h-4 shrink-0" />
                          </a>
                        </div>
                      </div>
                    </Reveal>

                    {/* Google Map Column */}
                    <Reveal
                      variant="right"
                      delay={140}
                      className="lg:col-span-7 min-h-[280px] sm:min-h-[380px] flex"
                    >
                      <div className="w-full h-full">
                        <ContactMap />
                      </div>
                    </Reveal>
                  </div>
                </div>
              </section>
            </>
          )}
        </main>

        {/* Compact Footer */}
        <footer className="bg-white border-t border-[#e5e5e5]">
          <Reveal variant="fade" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-5 sm:py-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#525252] text-center sm:text-left">
              <p>
                © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. {COMPANY_INFO.tagline}
              </p>
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#15803d] hover:underline"
              >
                Get Quote on WhatsApp
              </a>
            </div>
          </Reveal>
        </footer>

        {/* Quote List Slide-over Drawer */}
        <QuoteDrawer
          isOpen={isQuoteDrawerOpen}
          items={quoteItems}
          onClose={() => setIsQuoteDrawerOpen(false)}
          onUpdateQty={handleUpdateQuoteQty}
          onRemove={handleRemoveQuoteItem}
          onClear={handleClearQuote}
        />

        {/* Compact Floating WhatsApp Button */}
        {!showSplash && (
          <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 ag-float-enter">
            <span
              aria-hidden="true"
              className="absolute inset-0 rounded-full bg-[#15803d] ag-wa-ring pointer-events-none"
            />
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Quote on WhatsApp"
              title="Get Quote on WhatsApp"
              className="relative inline-flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#15803d] hover:bg-[#166534] text-white shadow-[0_6px_20px_rgba(21,128,61,0.32)] transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <WhatsAppIcon className="w-6 h-6 sm:w-7 sm:h-7" />
            </a>
          </div>
        )}
      </div>
    </MapsWrapper>
  );
}
