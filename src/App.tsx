import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CartDrawer } from './components/CartDrawer';
import { CatalogView } from './components/CatalogView';
import { CollaboratorsSection } from './components/CollaboratorsSection';
import { FaqView } from './components/FaqView';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { MerchShowcaseSection } from './components/MerchShowcaseSection';
import { Navbar } from './components/Navbar';
import { PoliciesView } from './components/PoliciesView';
import { ProductQuickViewModal } from './components/ProductQuickViewModal';
import { SocialsSection } from './components/SocialsSection';
import { TermsModal } from './components/TermsModal';
import { TrackingSection } from './components/TrackingSection';
import { WishlistDrawer } from './components/WishlistDrawer';
import { getInitialLanguage, I18N } from './data/i18n';
import { CartItem, Language, PageView, Product, ProductCategory } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>(() => getInitialLanguage());
  const [currentView, setCurrentView] = useState<PageView>('home');
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isSticky, setIsSticky] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const [activeMerchFilter, setActiveMerchFilter] = useState<ProductCategory>('all');
  const [cart, setCart] = useState<CartItem[]>([
    { id: 'ak-01', qty: 1 },
    { id: 'tb-03', qty: 1 },
  ]);
  const [wishlist, setWishlist] = useState<string[]>(['ak-01', 'nb-10']);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] = useState<Product | null>(null);

  const transitionTimerRef = useRef<number | null>(null);
  const t = I18N[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-Hans';
    document.title = t.page_title;
  }, [lang, t.page_title]);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsSticky(y > 80);
      setShowBackToTop(y > window.innerHeight);

      if (currentView === 'home') {
        const sectionIds = ['hero', 'about', 'collaborators', 'merch', 'socials', 'tracking'];
        let current = 'hero';
        for (const id of sectionIds) {
          const el = document.getElementById(id);
          if (el && el.getBoundingClientRect().top <= 120) {
            current = id;
          }
        }
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView]);

  useEffect(() => {
    return () => {
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
    };
  }, []);

  const handleToggleLang = () => {
    const next: Language = lang === 'zh' ? 'en' : 'zh';
    try {
      localStorage.setItem('lumaa_lang', next);
    } catch {
      // ignore storage failure
    }
    setLang(next);
  };

  const navigateView = useCallback(
    (targetView: PageView, afterSwitch?: () => void) => {
      if (targetView === currentView) {
        afterSwitch?.();
        return;
      }
      if (transitionTimerRef.current) window.clearTimeout(transitionTimerRef.current);
      setIsTransitioning(true);
      transitionTimerRef.current = window.setTimeout(() => {
        setCurrentView(targetView);
        window.scrollTo({ top: 0, behavior: 'auto' });
        transitionTimerRef.current = window.setTimeout(() => {
          setIsTransitioning(false);
          afterSwitch?.();
        }, 160);
      }, 180);
    },
    [currentView]
  );

  const scrollToSection = useCallback(
    (sectionId: string) => {
      const doScroll = () => {
        const target = document.getElementById(sectionId);
        if (target) {
          const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 64);
          window.scrollTo({ top, behavior: 'smooth' });
        }
      };

      if (currentView !== 'home') {
        navigateView('home', () => {
          window.requestAnimationFrame(doScroll);
        });
      } else {
        doScroll();
      }
    },
    [currentView, navigateView]
  );

  const handleJumpToCategory = useCallback(
    (category: ProductCategory) => {
      setActiveMerchFilter(category);
      scrollToSection('merch');
    },
    [scrollToSection]
  );

  const handleAddToCart = useCallback((id: string) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        return prev.map((item) => (item.id === id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { id, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const handleUpdateQty = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const handleToggleWish = useCallback((id: string) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  const handleMoveWishToCart = useCallback(
    (id: string) => {
      setWishlistOpen(false);
      handleAddToCart(id);
    },
    [handleAddToCart]
  );

  const handleAcceptTerms = useCallback(() => {
    try {
      localStorage.setItem('lumaa_terms_accepted', '1');
    } catch {
      // ignore
    }
    setTermsOpen(false);
  }, []);

  const totalCartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen flex flex-col bg-light-background text-light-on-background">
      <Navbar
        lang={lang}
        onToggleLang={handleToggleLang}
        currentView={currentView}
        activeSection={activeSection}
        onNavigateView={(view) => navigateView(view)}
        onScrollToSection={scrollToSection}
        onJumpToCategory={handleJumpToCategory}
        cartCount={totalCartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        isSticky={isSticky}
      />

      <main className="flex-1">
        {currentView === 'home' && (
          <div className={`transition-opacity duration-300 ${isTransitioning ? 'opacity-30' : 'opacity-100'}`}>
            <HeroSection lang={lang} onScrollToSection={scrollToSection} />
            <AboutSection lang={lang} />
            <CollaboratorsSection lang={lang} />
            <MerchShowcaseSection
              lang={lang}
              activeFilter={activeMerchFilter}
              onChangeFilter={setActiveMerchFilter}
              wishlist={wishlist}
              onToggleWish={handleToggleWish}
              onAddToCart={handleAddToCart}
              onOpenCatalog={() => navigateView('catalog')}
              onInspectProduct={(p) => setInspectedProduct(p)}
            />
            <SocialsSection lang={lang} />
            <TrackingSection
              lang={lang}
              onNavigateView={(view) => navigateView(view)}
              onOpenAgreement={() => setTermsOpen(true)}
            />
          </div>
        )}

        {currentView === 'catalog' && (
          <CatalogView
            lang={lang}
            wishlist={wishlist}
            onToggleWish={handleToggleWish}
            onAddToCart={handleAddToCart}
            onBackHome={() => navigateView('home')}
            onInspectProduct={(p) => setInspectedProduct(p)}
          />
        )}

        {currentView === 'policies' && (
          <PoliciesView
            lang={lang}
            onBackHome={() => navigateView('home')}
            onOpenAgreement={() => setTermsOpen(true)}
          />
        )}

        {currentView === 'faq' && (
          <FaqView lang={lang} onBackHome={() => navigateView('home')} />
        )}
      </main>

      <Footer
        lang={lang}
        onNavigateView={(view) => navigateView(view)}
        onOpenAgreement={() => setTermsOpen(true)}
      />

      <CartDrawer
        isOpen={cartOpen}
        lang={lang}
        cart={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onBrowseMerch={() => {
          setCartOpen(false);
          scrollToSection('merch');
        }}
      />

      <WishlistDrawer
        isOpen={wishlistOpen}
        lang={lang}
        wishlist={wishlist}
        onClose={() => setWishlistOpen(false)}
        onMoveToCart={handleMoveWishToCart}
        onRemoveWish={handleToggleWish}
        onBrowseMerch={() => {
          setWishlistOpen(false);
          scrollToSection('merch');
        }}
      />

      <ProductQuickViewModal
        product={inspectedProduct}
        lang={lang}
        isWished={inspectedProduct ? wishlist.includes(inspectedProduct.id) : false}
        onClose={() => setInspectedProduct(null)}
        onToggleWish={handleToggleWish}
        onAddToCart={handleAddToCart}
      />

      <TermsModal
        isOpen={termsOpen}
        lang={lang}
        onAccept={handleAcceptTerms}
        onViewFull={() => {
          handleAcceptTerms();
          navigateView('policies');
        }}
      />

      {/* Back to Top Button */}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed right-6 bottom-6 z-40 w-12 h-12 rounded-full lumaa-ribbon-gradient text-light-on-primary shadow-lg inline-flex items-center justify-center cursor-pointer transition-all duration-200 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto hover:-translate-y-1'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
          arrow_upward
        </span>
      </button>

      {/* Frosted Glass Page Transition Overlay */}
      <div
        aria-hidden={!isTransitioning}
        className={`lumaa-glass-loader fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-200 ${
          isTransitioning ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="rounded-full bg-light-surface-container-lowest/95 border border-light-outline-variant/60 px-6 py-3 shadow-lg flex items-center gap-3">
          <span className="font-label text-label-sm text-light-on-surface">{t.loader_text}</span>
        </div>
      </div>
    </div>
  );
}
